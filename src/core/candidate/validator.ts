import { cliLiteral } from '../../utils/cli-text.js';
import { artifactRepair, invalidUtf8Line, sourceLocation } from '../artifact-repair.js';
import { modelRepairTemplate } from '../model/repair.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { readFileYaml } from '../model/frontmatter.js';
import { parseDecisionRecord, RecordDocumentError } from '../record/document.js';
import { recordTargetIssues } from '../record/structure.js';
import { assertContainedPath, assertRegularDirectories, RECORDS_DIRECTORY, validateRecordFilename } from '../record/paths.js';
import { XIRANG_DIR_NAME } from '../config.js';
import { MODEL_DIR_NAME, PARTITION_KEEP_FILE } from '../model/paths.js';
import {
  canonicalJson,
  createSemanticDiff,
  semanticModelFingerprint,
  type ChangeDiagnostic,
  type ChangeDiff,
} from '../semantic-diff.js';
import { decodeSemanticFiles, parseSemanticModelFiles, type ParsedModel } from '../model/parser.js';
import { currentBaselineDiagnostics, parsedModelDiagnostics, readCurrentBaseline, workspaceSetupIssue } from '../model/current-model.js';
import { sourceModuleOf } from '../model/index-map.js';
import { emptySectionIssues } from '../validation/validator.js';
import { PARTITIONS, type Partition, type SemanticModel } from '../model/types.js';
import { computeCandidateDigest } from './digest.js';
import { compareUtf8Bytes, inspectCanonicalText, type CanonicalTextIssue } from './canonical.js';

const ROOT_FILES = new Set(['candidate.yaml', 'build.md']);
function isRecordSource(relative: string): boolean {
  return path.posix.dirname(relative) === RECORDS_DIRECTORY;
}

function isPartitionFile(relativePath: string): boolean {
  return PARTITIONS.some(partition => relativePath.startsWith(`${partition}/`));
}

export interface CandidateInventory {
  files: string[];
  partitions: Record<Partition, string[]>;
  bytes: number;
}

export type CandidateComparison =
  | {
      baseline: 'invalid';
      diff: 'unavailable';
      reason: 'current-model-invalid';
    }
  | {
      baseline: 'current';
      diff: 'available';
      semanticModelFingerprint: string;
    };

export interface CandidateValidationResult {
  valid: boolean;
  diagnostics: ChangeDiagnostic[];
  inventory: CandidateInventory;
  comparison: CandidateComparison;
  diff?: ChangeDiff;
  reviewDigest?: string;
}

export interface CandidateSnapshotFile {
  path: string;
  bytes: Buffer;
}

export interface CandidateSnapshot {
  root: string;
  files: CandidateSnapshotFile[];
  record?: { filename: string; bytes: Buffer };
  reviewDigest: string;
}

export interface CandidateSnapshotValidation {
  result: CandidateValidationResult;
  snapshot: CandidateSnapshot;
  parsed: ReturnType<typeof parseCandidateSemanticModel> | null;
  candidateValid: boolean;
}

function diagnostic(code: string, file: string, message: string, location?: ChangeDiagnostic['location']): ChangeDiagnostic {
  return { level: 'error', code, path: file, message, ...(location && { location }) };
}

function canonicalIssueLocation(bytes: Buffer, issue: CanonicalTextIssue): ChangeDiagnostic['location'] {
  const text = bytes.toString('utf8');
  if (issue === 'utf8-bom') return sourceLocation(text, 0);
  if (issue === 'line-ending-lf') {
    const offset = text.indexOf('\r');
    if (offset >= 0) return sourceLocation(text, offset);
  }
  if (issue === 'trailing-whitespace') {
    const offset = text.search(/[ \t]+(?=\r?\n|$)/);
    if (offset >= 0) return sourceLocation(text, offset);
  }
  if (issue === 'unicode-nfc') {
    const normalized = text.normalize('NFC');
    let offset = 0;
    while (offset < text.length && text[offset] === normalized[offset]) offset += 1;
    return sourceLocation(text, offset);
  }
  if (issue === 'final-newline') return sourceLocation(text, text.length);
}

function canonicalDiagnostic(issue: CanonicalTextIssue, file: string, bytes: Buffer): ChangeDiagnostic {
  const details: Record<CanonicalTextIssue, [string, string]> = {
    utf8: ['UNIT_ENCODING_INVALID', 'Expected valid UTF-8 text without replacement bytes.'],
    'utf8-bom': ['UNIT_BOM_UNSUPPORTED', 'Expected UTF-8 without BOM.'],
    'unicode-nfc': ['UNIT_NORMALIZATION_INVALID', 'Expected Unicode NFC normalization.'],
    'line-ending-lf': ['UNIT_LINE_ENDING_INVALID', 'Expected LF line endings only.'],
    'final-newline': ['UNIT_FINAL_NEWLINE_INVALID', 'Expected exactly one final newline.'],
    'trailing-whitespace': ['UNIT_TRAILING_WHITESPACE_INVALID', 'Expected no trailing spaces or tabs.'],
  };
  const [code, message] = details[issue];
  if (issue === 'utf8') {
    const invalid = invalidUtf8Line(bytes)!;
    return {
      ...diagnostic(code, file, message), line: invalid.line,
      ...(file === 'build.md' && { repair: artifactRepair(file) }),
    };
  }
  const position = canonicalIssueLocation(bytes, issue);
  const result = diagnostic(code, file, message, position);
  if (file === 'build.md' || isPartitionFile(file)) {
    result.repair = artifactRepair(file === 'build.md' ? file : modelRepairTemplate({}, bytes.toString('utf8'), false));
  }
  return result;
}

function normalizeDiagnostic(item: ChangeDiagnostic): ChangeDiagnostic {
  let normalizedPath = item.path.split(path.sep).join('/');
  if (normalizedPath.startsWith(`${XIRANG_DIR_NAME}/`)) normalizedPath = normalizedPath.slice(XIRANG_DIR_NAME.length + 1);
  if (normalizedPath.startsWith(`${MODEL_DIR_NAME}/`)) normalizedPath = normalizedPath.slice(MODEL_DIR_NAME.length + 1);
  return { ...item, path: normalizedPath };
}

function dedupeDiagnostics(items: ChangeDiagnostic[]): ChangeDiagnostic[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = canonicalJson(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort((left, right) => compareUtf8Bytes(left.path, right.path) || compareUtf8Bytes(left.code, right.code));
}

async function validateRequiredDirectories(candidateRoot: string, diagnostics: ChangeDiagnostic[]): Promise<void> {
  for (const name of PARTITIONS) {
    const target = path.join(candidateRoot, name);
    const stat = await fs.lstat(target).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!stat) {
      diagnostics.push(diagnostic('CANDIDATE_DIRECTORY_MISSING', name, `The Candidate is missing directory ${cliLiteral(name + '/')}.`));
    } else if (stat.isSymbolicLink() || !stat.isDirectory()) {
      diagnostics.push(diagnostic('CANDIDATE_DIRECTORY_INVALID', name, `Candidate partition ${cliLiteral(name + '/')} is not a directory or is a symbolic link.`));
    }
  }
}

function isPlaceholder(relative: string): boolean {
  return isPartitionFile(relative) && path.posix.basename(relative) === PARTITION_KEEP_FILE;
}

async function readSnapshot(candidateRoot: string, diagnostics: ChangeDiagnostic[]): Promise<CandidateSnapshotFile[]> {
  const files: CandidateSnapshotFile[] = [];

  const visit = async (absolute: string, relative: string): Promise<void> => {
    const stat = await fs.lstat(absolute).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    if (!stat) return;
    if (stat.isSymbolicLink()) {
      diagnostics.push(diagnostic('CANDIDATE_SYMLINK_UNSUPPORTED', relative || '.', 'Candidate sources cannot contain symbolic links.'));
      return;
    }
    // Semantic Model readers ignore hidden paths. Only inert placeholders may be reviewed there.
    if (path.posix.basename(relative).startsWith('.') && !(stat.isFile() && isPlaceholder(relative))) {
      diagnostics.push(diagnostic('CANDIDATE_FILE_UNEXPECTED', relative, 'Hidden Candidate entries cannot represent semantic units.'));
      return;
    }
    if (stat.isDirectory()) {
      if (isRecordSource(relative)) {
        diagnostics.push(diagnostic('CANDIDATE_FILE_INVALID', relative, 'Candidate Record provenance must be a regular file.'));
        return;
      }
      const entries = process.platform === 'win32'
        ? await fs.readdir(absolute)
        : await fs.readdir(absolute, { encoding: 'buffer' });
      if (relative === RECORDS_DIRECTORY && entries.length > 1) {
        diagnostics.push(diagnostic('CANDIDATE_RECORD_SOURCE_INVALID', relative, 'Expected at most one Build Record snapshot.'));
        return;
      }
      for (const raw of entries) {
        const name = raw.toString();
        if (Buffer.isBuffer(raw) && !raw.equals(Buffer.from(name))) {
          diagnostics.push(diagnostic('UNIT_PATH_ENCODING_INVALID', relative || '.', `Invalid UTF-8 filename (bytes: ${raw.toString('hex')}).`));
          continue;
        }
        if (relative === RECORDS_DIRECTORY) {
          try {
            validateRecordFilename(name);
          } catch (error) {
            diagnostics.push(diagnostic('CANDIDATE_RECORD_SOURCE_INVALID', relative, (error as Error).message));
            continue;
          }
        }
        await visit(path.join(absolute, name), relative ? `${relative}/${name}` : name);
      }
      return;
    }
    if (!stat.isFile()) {
      diagnostics.push(diagnostic('CANDIDATE_FILE_INVALID', relative, 'Candidate source entries must be regular files or directories.'));
      return;
    }
    if (!ROOT_FILES.has(relative) && !isPartitionFile(relative) && !isRecordSource(relative)) {
      diagnostics.push(diagnostic('CANDIDATE_FILE_UNEXPECTED', relative, 'Unexpected Candidate file; expected `candidate.yaml`, `build.md`, a Build Decision Record under `records/`, or a Semantic Model partition file.'));
      return;
    }
    files.push({ path: relative, bytes: await fs.readFile(absolute) });
  };

  await visit(candidateRoot, '');
  files.sort((left, right) => compareUtf8Bytes(left.path, right.path));
  return files;
}

function validateLayout(files: CandidateSnapshotFile[], diagnostics: ChangeDiagnostic[]): void {
  const paths = new Set(files.map(file => file.path));
  for (const required of ROOT_FILES) {
    if (!paths.has(required)) diagnostics.push(diagnostic('CANDIDATE_FILE_MISSING', required, `The Candidate is missing required file ${cliLiteral(required)}.`));
  }
}

function validateText(files: CandidateSnapshotFile[], diagnostics: ChangeDiagnostic[]): void {
  for (const file of files) {
    if (isPlaceholder(file.path)) continue;
    for (const issue of inspectCanonicalText(file.bytes)) {
      // The source is the exact Record snapshot, not a Candidate unit to normalize.
      if (isRecordSource(file.path) && issue !== 'utf8') continue;
      if (issue === 'utf8' && (isPartitionFile(file.path) || isRecordSource(file.path))) continue;
      diagnostics.push(canonicalDiagnostic(issue, file.path, file.bytes));
    }
  }
}

function hasExactKeys(value: Record<string, unknown>, expected: string[]): boolean {
  const actual = Object.keys(value).sort(compareUtf8Bytes);
  return actual.length === expected.length && actual.every((key, index) => key === [...expected].sort(compareUtf8Bytes)[index]);
}

function isCanonicalBaselineReference(value: string): boolean {
  const normalized = path.posix.normalize(value);
  return value !== ''
    && !value.includes('\\')
    && !path.posix.isAbsolute(value)
    && !/^[A-Za-z]:/.test(value)
    && normalized === value;
}

function validateMetadata(files: CandidateSnapshotFile[], diagnostics: ChangeDiagnostic[]): void {
  const metadata = files.find(file => file.path === 'candidate.yaml');
  if (!metadata || invalidUtf8Line(metadata.bytes)) return;
  const source = metadata.bytes.toString('utf8');
  try {
    const parsed = readFileYaml(source, path.posix.join(XIRANG_DIR_NAME, 'candidate', metadata.path)) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      diagnostics.push(diagnostic('CANDIDATE_METADATA_INVALID', 'candidate.yaml', 'Expected Candidate metadata mapping.'));
      return;
    }
    const value = parsed as Record<string, unknown>;
    const baseline = value.baseline;
    const timestamp = value.createdAt;
    const validTimestamp = typeof timestamp === 'string'
      && !Number.isNaN(Date.parse(timestamp))
      && new Date(timestamp).toISOString() === timestamp;
    let validBaseline = false;
    if (baseline && typeof baseline === 'object' && !Array.isArray(baseline)) {
      const item = baseline as Record<string, unknown>;
      if (hasExactKeys(item, ['kind', 'reference'])) {
        validBaseline = (item.kind === 'clean' && item.reference === null)
          || (item.kind === 'current' && item.reference === '.xirang')
          || (item.kind === 'path' && typeof item.reference === 'string' && isCanonicalBaselineReference(item.reference));
      }
    }
    if (!hasExactKeys(value, ['schemaVersion', 'createdAt', 'baseline'])
      || value.schemaVersion !== 1
      || !validTimestamp
      || !validBaseline) {
      diagnostics.push(diagnostic(
        'CANDIDATE_METADATA_INVALID',
        'candidate.yaml',
        'Candidate metadata must contain `schemaVersion: 1`, an ISO timestamp in `createdAt`, and a baseline of kind `clean`, `current` or `path`.',
      ));
    }
  } catch (error) {
    const offset = (error as { pos?: number[] }).pos?.[0];
    diagnostics.push(diagnostic('CANDIDATE_METADATA_INVALID', 'candidate.yaml', `Invalid Candidate metadata: ${(error as Error).message}`,
      offset === undefined ? undefined : sourceLocation(source, offset)));
  }
}

function validateRecordProvenance(files: CandidateSnapshotFile[], model: SemanticModel, diagnostics: ChangeDiagnostic[]): CandidateSnapshot['record'] {
  const source = files.find(file => isRecordSource(file.path));
  if (!source) return;
  try {
    const { payload } = parseDecisionRecord(source.bytes, source.path);
    if (payload.context !== 'build') throw new Error('Candidate provenance requires a Build Decision Record.');
    for (const issue of recordTargetIssues(payload.structure, model)) {
      diagnostics.push(diagnostic('CANDIDATE_RECORD_STRUCTURE_INVALID', source.path, issue));
    }
    return { filename: path.posix.basename(source.path), bytes: source.bytes };
  } catch (error) {
    const recordError = error instanceof RecordDocumentError ? error : undefined;
    const issue = diagnostic('CANDIDATE_RECORD_SOURCE_INVALID', source.path, recordError?.reason ?? (error as Error).message);
    if (recordError?.line !== undefined) issue.line = recordError.line;
    if (recordError?.repair) issue.repair = recordError.repair;
    diagnostics.push(issue);
  }
}

function parseCandidateSemanticModel(files: CandidateSnapshotFile[]) {
  const units = files.filter(file => isPartitionFile(file.path) && !isPlaceholder(file.path));
  const issues: ParsedModel['diagnostics'] = [];
  const parsed = parseSemanticModelFiles(decodeSemanticFiles(new Map(units.map(file => [file.path, file.bytes])), issues));
  parsed.diagnostics.unshift(...issues);
  return parsed;
}

/** Model diagnostics plus the Semantic Model Section rule, so a valid Candidate stays valid once promoted. */
function candidateModelDiagnostics(parsed: ParsedModel): ChangeDiagnostic[] {
  const contract = parsed.model.elements.flatMap(element => emptySectionIssues(element,
    sourceModuleOf(parsed.index, 'element-declaration', element.declaration.identity)?.path ?? '')
    .map(({ code, path: unitPath, message, identity }): ChangeDiagnostic => ({ level: 'error', code: code!, path: unitPath, message, identity })));
  return [...parsedModelDiagnostics(parsed), ...contract].map(normalizeDiagnostic);
}

/** Validates the Candidate partitions as an in-memory Semantic Model; no staging to disk. */
export function validateCandidateSemanticModel(files: CandidateSnapshotFile[]): ChangeDiagnostic[] {
  return candidateModelDiagnostics(parseCandidateSemanticModel(files));
}

export async function validateCandidateDirectory(
  projectRootInput: string,
  candidateRootInput: string,
  currentModel?: ParsedModel,
): Promise<CandidateSnapshotValidation> {
  const projectRoot = path.resolve(projectRootInput);
  const candidateRoot = path.resolve(candidateRootInput);
  const diagnostics: ChangeDiagnostic[] = [];
  const xirangRoot = path.join(projectRoot, XIRANG_DIR_NAME);
  assertContainedPath(xirangRoot, candidateRoot);
  const ancestors = [projectRoot, xirangRoot];
  const parent = path.relative(xirangRoot, path.dirname(candidateRoot));
  if (parent) {
    for (const component of parent.split(path.sep)) ancestors.push(path.join(ancestors.at(-1)!, component));
  }
  const unavailable = (issue: ChangeDiagnostic): CandidateSnapshotValidation => ({
    result: {
      valid: false, diagnostics: [issue], inventory: { files: [], partitions: { metamodel: [], elements: [], relationships: [] }, bytes: 0 },
      comparison: { baseline: 'invalid', diff: 'unavailable', reason: 'current-model-invalid' },
    },
    snapshot: { root: candidateRoot, files: [], reviewDigest: computeCandidateDigest([]) },
    candidateValid: false,
    parsed: null,
  });
  const workspaceIssue = await workspaceSetupIssue(projectRoot);
  if (workspaceIssue?.code === 'WORKSPACE_MISSING') return unavailable({ ...workspaceIssue, source: 'current' });
  let readable = false;
  try {
    readable = await assertRegularDirectories(ancestors, 'CANDIDATE_PATH_INVALID', 'Candidate', true);
  } catch (error) {
    const issue = error as NodeJS.ErrnoException;
    if (issue.code !== 'CANDIDATE_PATH_INVALID') throw error;
    return unavailable(diagnostic(issue.code, path.relative(projectRoot, issue.path!).split(path.sep).join('/') || '.', issue.message));
  }
  const rootStat = readable ? await fs.lstat(candidateRoot).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  }) : null;
  if (!rootStat) return unavailable(diagnostic('CANDIDATE_MISSING', '.', 'There is no active Candidate.'));
  if (!rootStat.isDirectory()) return unavailable(diagnostic('CANDIDATE_PATH_INVALID', '.', 'The active Candidate path is not a directory or is a symbolic link.'));

  await validateRequiredDirectories(candidateRoot, diagnostics);
  const files = await readSnapshot(candidateRoot, diagnostics);
  validateLayout(files, diagnostics);
  validateText(files, diagnostics);
  validateMetadata(files, diagnostics);
  const reviewDigest = computeCandidateDigest(files);

  const candidateModel = parseCandidateSemanticModel(files);
  const record = validateRecordProvenance(files, candidateModel.model, diagnostics);
  try {
    diagnostics.push(...candidateModelDiagnostics(candidateModel));
  } catch (error) {
    diagnostics.push(diagnostic('CANDIDATE_MODEL_INVALID', 'elements', (error as Error).message));
  }

  const candidateValid = diagnostics.every(item => item.level !== 'error');
  const baseline = currentModel ?? (await readCurrentBaseline(projectRoot)).parsed;
  const currentDiagnostics = currentBaselineDiagnostics({ parsed: baseline });
  diagnostics.push(...currentDiagnostics.map(issue => ({ ...issue, source: 'current' as const })));
  const normalizedDiagnostics = dedupeDiagnostics(diagnostics.map(normalizeDiagnostic));
  const valid = normalizedDiagnostics.every(item => item.level !== 'error');
  let comparison: CandidateComparison;
  let diff: ChangeDiff | undefined;
  if (currentDiagnostics.some(issue => issue.level === 'error')) {
    comparison = { baseline: 'invalid', diff: 'unavailable', reason: 'current-model-invalid' };
  } else {
    const currentFingerprint = semanticModelFingerprint(baseline.model);
    comparison = { baseline: 'current', diff: 'available', semanticModelFingerprint: currentFingerprint };
    diff = createSemanticDiff(baseline.model, candidateModel.model, {
      change: 'candidate',
      valid,
      semanticModelFingerprint: currentFingerprint,
      changeFingerprint: reviewDigest,
      diagnostics: normalizedDiagnostics,
    });
  }

  const inventory: CandidateInventory = {
    files: files.map(file => file.path),
    partitions: Object.fromEntries(PARTITIONS.map(partition => [
      partition,
      files.filter(file => file.path.startsWith(`${partition}/`)).map(file => file.path),
    ])) as Record<Partition, string[]>,
    bytes: files.reduce((total, file) => total + file.bytes.length, 0),
  };
  const snapshot: CandidateSnapshot = { root: candidateRoot, files, reviewDigest, record };
  return {
    result: {
      valid,
      diagnostics: normalizedDiagnostics,
      inventory,
      comparison,
      ...(diff ? { diff } : {}),
      ...(valid ? { reviewDigest } : {}),
    },
    snapshot,
    candidateValid,
    parsed: candidateModel,
  };
}

export async function validateCandidateSnapshot(projectRootInput: string, currentModel?: ParsedModel): Promise<CandidateSnapshotValidation> {
  const projectRoot = path.resolve(projectRootInput);
  return validateCandidateDirectory(projectRoot, path.join(projectRoot, XIRANG_DIR_NAME, 'candidate'), currentModel);
}

export async function validateCandidate(projectRoot: string): Promise<CandidateValidationResult> {
  return (await validateCandidateSnapshot(projectRoot)).result;
}

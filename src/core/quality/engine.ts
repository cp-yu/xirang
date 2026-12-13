import { isUtf8 } from 'node:buffer';
import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { z } from 'zod';
import {
  QUALITY_SCHEMA_VERSION as schemaVersion, reviewSchema, optSchema, optOpinionSchema, affirmativeSealSchema,
  type ReviewPayload, type ReviewerOpinion, type ReviewContext, type Clarification, type OptPayload, type SealPayload,
} from './command-schema.js';
import {
  clarificationDiagnostics, optSequenceDiagnostic, optReviewRequired, optAlreadyDelivered, sealAssertionRequired,
  reviewContextMismatch, duplicateOptId, sealReviewRequired, sealOptRequired, sealReviewDiagnostics,
  qualityStorageDiagnostics, qualityGitDiagnostics, type qualityStatusDescriptions, type qualityStatusGapDescriptions,
} from './diagnostics.js';
import { parseDesignRecord, RecordDocumentError } from '../record/document.js';
import { validateRecordFilename, projectRelativePosix } from '../record/paths.js';

const execFileAsync = promisify(execFile);
export const QUALITY_FILE = '.quality.json';

export type QualityStatus = keyof typeof qualityStatusDescriptions;
type QualityStatusGap = keyof typeof qualityStatusGapDescriptions;

export interface QualityDiagnostic {
  code: string; path?: string; message: string;
  expected?: string; actual?: string; fix?: string;
}

export class QualityEngineError extends Error {
  readonly code: string;
  readonly diagnostics: QualityDiagnostic[];

  constructor(code: string, message: string, details?: string | QualityDiagnostic[]) {
    super(message);
    this.name = 'QualityEngineError';
    this.code = code;
    this.diagnostics = typeof details === 'object' ? details : [{ code, ...(details ? { path: details } : {}), message }];
  }
}

export interface QualityRecordWriteOptions {
  beforeReplace?: (temporaryFile: string, targetFile: string) => Promise<void>;
}

const commitId = z.string().regex(/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/);
const storedOptOpinion = optOpinionSchema.extend({ opinionId: z.string().trim().min(1), reviewedCommit: commitId, baseCommit: commitId, resultCommit: commitId });
const qualityRecordSchema = z.object({
  baseline: z.object({
    baseCommit: commitId,
    branchName: z.string().min(1),
    checkoutRoot: z.string().refine(value => path.posix.isAbsolute(value) || path.win32.isAbsolute(value)),
  }).strict().optional(),
  schemaVersion: z.literal(schemaVersion), changeId: z.string().min(1),
  reviews: z.array(reviewSchema),
  opt: z.discriminatedUnion('disposition', [
    optSchema.options[0].extend({ reviewedCommit: commitId }),
    z.object({
      disposition: z.literal('delivered'),
      opinions: z.array(storedOptOpinion).min(1).refine(
        items => new Set(items.map(item => item.opinionId)).size === items.length, duplicateOptId.message,
      ),
    }).strict(),
  ]).nullable(),
  seal: affirmativeSealSchema.extend({ commit: commitId }).nullable(),
}).strict().superRefine((record, ctx) => {
  record.reviews.forEach((review, i) => {
    if ('reviewContext' in review) {
      const context = review.reviewContext;
      if (context.change !== record.changeId || context.baseCommit !== record.baseline?.baseCommit || !commitId.safeParse(context.commit).success) {
        ctx.addIssue({ code: 'custom', path: ['reviews', i, 'reviewContext'], message: reviewContextMismatch.message });
      }
    } else if (!commitId.safeParse(review.commit).success || !commitId.safeParse(review.basedOn).success) {
      ctx.addIssue({ code: 'custom', path: ['reviews', i], message: qualityGitDiagnostics.invalid.message });
    }
  });
});

export type QualityRecord = z.infer<typeof qualityRecordSchema>;

function fail(code: string, message: string, pathName?: string): never {
  throw new QualityEngineError(code, message, pathName);
}

function emptyRecord(changeDir: string): QualityRecord {
  return { schemaVersion, changeId: path.basename(path.resolve(changeDir)), reviews: [], opt: null, seal: null };
}

async function assertNoSymlinkPath(base: string, target: string): Promise<void> {
  const resolvedBase = path.resolve(base);
  const resolvedTarget = path.resolve(target);
  const relative = path.relative(resolvedBase, resolvedTarget);
  if (relative.startsWith('..') || path.isAbsolute(relative)) fail(qualityStorageDiagnostics.unsafeDirectory.code, 'Quality path must remain inside the project change directory.', target);
  let current = resolvedBase;
  for (const part of relative.split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    try {
      if ((await fs.lstat(current)).isSymbolicLink()) fail(qualityStorageDiagnostics.symlink.code, qualityStorageDiagnostics.symlink.message, current);
    } catch (cause) {
      if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return;
      throw cause;
    }
  }
}

async function validateChangeDir(changeDir: string): Promise<void> {
  const resolved = path.resolve(changeDir);
  if (path.basename(path.dirname(resolved)) !== 'changes' || path.basename(path.dirname(path.dirname(resolved))) !== '.xirang') {
    fail(qualityStorageDiagnostics.unsafeDirectory.code, qualityStorageDiagnostics.unsafeDirectory.message, resolved);
  }
  const projectRoot = path.dirname(path.dirname(path.dirname(resolved)));
  await assertNoSymlinkPath(projectRoot, resolved);
  const file = path.join(resolved, QUALITY_FILE);
  await assertNoSymlinkPath(resolved, file);
  try {
    if (!(await fs.lstat(file)).isFile()) fail(qualityStorageDiagnostics.unsafeRecord.code, qualityStorageDiagnostics.unsafeRecord.message, file);
  } catch (cause) {
    if ((cause as NodeJS.ErrnoException).code !== 'ENOENT') throw cause;
  }
}

async function loadQualityRecord(changeDir: string): Promise<QualityRecord | undefined> {
  await validateChangeDir(changeDir);
  const file = path.join(changeDir, QUALITY_FILE);
  let bytes: Buffer;
  try { bytes = await fs.readFile(file); }
  catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw cause;
  }
  let parsedJson: unknown;
  if (!isUtf8(bytes)) fail(qualityStorageDiagnostics.malformed.code, `Invalid UTF-8 in ${QUALITY_FILE}.`, file);
  try { parsedJson = JSON.parse(bytes.toString('utf8')); }
  catch { return fail(qualityStorageDiagnostics.malformed.code, `Malformed JSON in ${QUALITY_FILE}.`, file); }
  if (parsedJson && typeof parsedJson === 'object' && 'schemaVersion' in parsedJson && parsedJson.schemaVersion !== schemaVersion) {
    fail(qualityStorageDiagnostics.version.code, `Unsupported Quality record schemaVersion ${String(parsedJson.schemaVersion)}; expected version ${schemaVersion}. The file was left unchanged.`, file);
  }
  const parsed = qualityRecordSchema.safeParse(parsedJson);
  if (!parsed.success) fail(qualityStorageDiagnostics.invalid.code, parsed.error.issues.map(item => `${item.path.join('.')}: ${item.message}`).join('; '), file);
  if (parsed.data.changeId !== path.basename(path.resolve(changeDir))) {
    fail(qualityStorageDiagnostics.mismatch.code, qualityStorageDiagnostics.mismatch.message, file);
  }
  return parsed.data;
}

export async function readQualityRecord(changeDir: string): Promise<QualityRecord> {
  return (await loadQualityRecord(changeDir)) ?? emptyRecord(changeDir);
}

export async function transactQualityRecord(
  changeDir: string,
  update: (current: QualityRecord) => QualityRecord | Promise<QualityRecord>,
  options: QualityRecordWriteOptions = {},
): Promise<QualityRecord> {
  await validateChangeDir(changeDir);
  await fs.mkdir(changeDir, { recursive: true });
  await validateChangeDir(changeDir);
  const lockPath = path.join(changeDir, `${QUALITY_FILE}.lock`);
  let lock;
  try { lock = await fs.open(lockPath, 'wx'); }
  catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === 'EEXIST') fail(qualityStorageDiagnostics.locked.code, qualityStorageDiagnostics.locked.message, lockPath);
    throw cause;
  }
  let temporaryFile: string | undefined;
  try {
    const current = await readQualityRecord(changeDir);
    const candidate = await update(current);
    // A verified existing baseline returns the same record and preserves its original bytes.
    if (candidate === current) return current;
    const parsed = qualityRecordSchema.safeParse({ ...candidate, schemaVersion, changeId: current.changeId });
    if (!parsed.success) fail(qualityStorageDiagnostics.invalid.code, parsed.error.issues.map(item => `${item.path.join('.')}: ${item.message}`).join('; '));
    const target = path.join(changeDir, QUALITY_FILE);
    temporaryFile = path.join(changeDir, `.${QUALITY_FILE}.${randomUUID()}.tmp`);
    const handle = await fs.open(temporaryFile, 'wx');
    try { await handle.writeFile(`${JSON.stringify(parsed.data, null, 2)}\n`, 'utf8'); await handle.sync(); }
    finally { await handle.close(); }
    await options.beforeReplace?.(temporaryFile, target);
    await fs.rename(temporaryFile, target);
    temporaryFile = undefined;
    return parsed.data;
  } finally {
    if (temporaryFile) await fs.unlink(temporaryFile).catch(() => {});
    await lock.close();
    await fs.unlink(lockPath);
  }
}

async function requireExistingCommit(projectRoot: string, commit: string): Promise<string> {
  if (!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/i.test(commit)) fail(qualityGitDiagnostics.invalid.code, qualityGitDiagnostics.invalid.message);
  try {
    const result = await execFileAsync('git', ['rev-parse', '--verify', `${commit}^{commit}`], { cwd: projectRoot });
    if (result.stdout.trim() === commit.toLowerCase()) return commit.toLowerCase();
  } catch {
    fail(qualityGitDiagnostics.missing.code, `Git commit does not exist: ${commit}.`);
  }
  fail(qualityGitDiagnostics.invalid.code, qualityGitDiagnostics.invalid.message);
}

interface QualityLocation { changeDir: string; projectRoot: string }

export async function recordQualityReview(input: QualityLocation & ReviewPayload & {
  checkReview(context: ReviewContext, record: QualityRecord): Promise<void>;
}): Promise<QualityRecord> {
  const { changeDir, projectRoot, checkReview, ...payload } = input;
  return transactQualityRecord(changeDir, async current => {
    const opinion = reviewSchema.safeParse(payload);
    if (!opinion.success) fail('INVALID_INPUT', opinion.error.message);
    const data = opinion.data;
    if ('reviewContext' in data) {
      const context = data.reviewContext;
      if (!current.baseline) fail(reviewContextMismatch.code, 'Missing Change baseline. Run xirang quality baseline first.');
      const expected = { change: current.changeId, baseCommit: current.baseline.baseCommit };
      for (const field of ['change', 'baseCommit'] as const) {
        if (context[field] !== expected[field]) {
          throw new QualityEngineError(reviewContextMismatch.code, reviewContextMismatch.message, [{
            ...reviewContextMismatch, path: `reviewContext.${field}`, expected: expected[field], actual: context[field],
            fix: 'Use the Review Context from workspace review-check for this Change and baseline.',
          }]);
        }
      }
      await requireExistingCommit(projectRoot, context.commit);
      await checkReview(context, current);
    } else {
      data.commit = await requireExistingCommit(projectRoot, data.commit);
      data.basedOn = data.basedOn.toLowerCase();
      await validateClarification(input, current, data);
    }
    return { ...current, reviews: [...current.reviews, data], seal: null };
  });
}

function independentPass(review: ReviewPayload): review is ReviewerOpinion {
  return 'reviewContext' in review && !review.reviewContext.earlyPartial && review.result === 'PASS';
}

function fullChangePass(review: ReviewPayload, commit?: string): review is ReviewerOpinion {
  return independentPass(review) && review.reviewContext.reviewKind === 'full-change' &&
    (commit === undefined || review.reviewContext.commit === commit);
}

async function validateClarification(input: QualityLocation, current: QualityRecord, clarification: Clarification): Promise<void> {
  const { review, sequence, diff: diffError, paths, opt } = clarificationDiagnostics;
  const base = clarification.basedOn;
  if (!current.reviews.some(item => fullChangePass(item, base) && item.findings.some(finding => finding.startsWith('QUESTION [')))) {
    fail(review.code, review.message);
  }
  if (base === clarification.commit || !await isAncestor(input.projectRoot, base, clarification.commit)) {
    fail(sequence.code, sequence.message);
  }
  const { projectRoot, changeDir } = input;
  let prefix: Buffer;
  let diff: Buffer;
  const gitOptions = { cwd: projectRoot, encoding: 'buffer', maxBuffer: Infinity } as const;
  try {
    // Read both from the project repository, not from the Change directory.
    const { stdout } = await execFileAsync('git', ['rev-parse', '--show-prefix'], gitOptions);
    prefix = stdout.subarray(0, stdout.at(-2) === 13 ? -2 : -1);
    ({ stdout: diff } = await execFileAsync('git', [
      'diff-tree', '-r', '--no-commit-id', '--raw', '--no-abbrev', '--no-renames', '--no-relative',
      '--ignore-submodules=none', '-z', base, clarification.commit,
    ], gitOptions));
  } catch {
    fail(diffError.code, diffError.message);
  }
  const changePrefix = Buffer.concat([prefix, Buffer.from(`${projectRelativePosix(projectRoot, changeDir)}/`)]);
  const recordsPrefix = Buffer.concat([prefix, Buffer.from('.xirang/records/')]);
  for (let start = 0; start < diff.length;) {
    const headerEnd = diff.indexOf(0, start);
    const pathEnd = diff.indexOf(0, headerEnd + 1);
    if (headerEnd < 0 || pathEnd < 0) fail(diffError.code, diffError.message);
    const [oldMode, newMode, oldBlob, newBlob, status] = diff.toString('ascii', start + 1, headerEnd).split(' ');
    const changedPath = diff.subarray(headerEnd + 1, pathEnd);
    start = pathEnd + 1;
    if (changedPath.subarray(0, changePrefix.length).equals(changePrefix)) continue;
    if (changedPath.subarray(0, recordsPrefix.length).equals(recordsPrefix) && (status === 'A' || status === 'M')) {
      const revisions = [{ mode: newMode, blob: newBlob, commit: clarification.commit }];
      if (status === 'M') revisions.unshift({ mode: oldMode, blob: oldBlob, commit: base });
      if (await isBoundRecordDiff(projectRoot, current.changeId, changedPath, recordsPrefix.length, revisions)) continue;
    }
    fail(paths.code, paths.message, changedPath.toString('utf8'));
  }
  if (current.opt !== null) fail(opt.code, opt.message);
}

async function isBoundRecordDiff(projectRoot: string, changeId: string, recordPath: Buffer, prefixLength: number,
  revisions: { mode: string; blob: string; commit: string }[],
): Promise<boolean> {
  if (revisions.some(({ mode }) => mode !== '100644' && mode !== '100755')) return false;
  try {
    validateRecordFilename(recordPath.toString('utf8', prefixLength));
    for (const { blob, commit } of revisions) {
      const { stdout } = await execFileAsync('git', ['cat-file', 'blob', blob], { cwd: projectRoot, encoding: 'buffer', maxBuffer: Infinity });
      if (parseDesignRecord(stdout, commit + ':' + recordPath.toString('utf8')).metadata.change !== changeId) return false;
    }
    return true;
  } catch (cause) {
    if (cause instanceof RecordDocumentError) throw cause;
    return false;
  }
}

function clarifications(reviews: readonly ReviewPayload[], basedOn: string): Clarification[] {
  const matches = reviews.filter((r): r is Clarification => 'basedOn' in r && r.basedOn === basedOn);
  return [...new Map(matches.map(r => [r.commit, r])).values()];
}

async function isChainEnd(projectRoot: string, choices: Clarification[], commit: string): Promise<boolean> {
  if (!choices.some(item => item.commit === commit)) return false;
  for (const other of choices) {
    if (other.commit !== commit && await isAncestor(projectRoot, commit, other.commit)) return false;
  }
  return true;
}

/** List can only project a single unambiguous basis and clarification chain. */
export async function latestEffectiveClarification(reviews: readonly ReviewPayload[], projectRoot: string, opt?: QualityRecord['opt']): Promise<Clarification | undefined> {
  const first = opt?.disposition === 'delivered' ? opt.opinions[0] : undefined;
  const selected = opt?.disposition === 'not_performed' ? opt.reviewedCommit : first?.reviewedCommit;
  const bases = new Set(reviews.filter((r): r is ReviewerOpinion => fullChangePass(r, selected)).map(r => r.reviewContext.commit));
  const choices = bases.size === 1 ? clarifications(reviews, [...bases][0]) : [];
  if (first) return choices.find(item => item.commit === first.baseCommit);
  return uniqueChainEnd(projectRoot, choices);
}

async function uniqueChainEnd(projectRoot: string, choices: Clarification[]): Promise<Clarification | undefined> {
  let end: Clarification | undefined;
  for (const choice of choices) {
    if (!await isChainEnd(projectRoot, choices, choice.commit)) continue;
    if (end) return undefined;
    end = choice;
  }
  return end;
}

async function assertReviewedCommit(record: QualityRecord, projectRoot: string, reviewedCommit: string): Promise<void> {
  if (!record.reviews.some(r => fullChangePass(r, reviewedCommit))) fail(optReviewRequired.code, optReviewRequired.message);
  await requireExistingCommit(projectRoot, reviewedCommit);
}

export async function assertOptStart(record: QualityRecord, projectRoot: string, reviewedCommit: string, commit: string): Promise<void> {
  await assertReviewedCommit(record, projectRoot, reviewedCommit);
  await requireExistingCommit(projectRoot, commit);
  const last = record.opt?.disposition === 'delivered' ? record.opt.opinions.at(-1) : undefined;
  if (last) {
    if (last.resultCommit === commit) return;
    if (record.reviews.some(r => independentPass(r) && r.reviewContext.commit === commit) &&
        await isAncestor(projectRoot, last.resultCommit, commit)) return;
  } else {
    const choices = clarifications(record.reviews, reviewedCommit);
    if (choices.length ? await isChainEnd(projectRoot, choices, commit) : reviewedCommit === commit) return;
  }
  fail(optSequenceDiagnostic.code, optSequenceDiagnostic.message);
}

export async function recordQualityOpt(input: QualityLocation & OptPayload): Promise<QualityRecord> {
  const { changeDir, projectRoot, ...payload } = input;
  return transactQualityRecord(changeDir, async current => {
    const parsed = optSchema.safeParse(payload);
    if (!parsed.success) fail('INVALID_INPUT', parsed.error.message);
    const opt = parsed.data;
    const reviewedCommit = opt.reviewedCommit.toLowerCase();
    if (opt.disposition === 'not_performed') {
      await assertReviewedCommit(current, projectRoot, reviewedCommit);
      if (current.opt?.disposition === 'delivered') fail(optAlreadyDelivered.code, optAlreadyDelivered.message);
      return { ...current, opt: { ...opt, reviewedCommit }, seal: null };
    }
    const prior = current.opt?.disposition === 'delivered' ? current.opt.opinions : [];
    const opinions = [...prior];
    let expectedBase = opt.opinions[0].baseCommit.toLowerCase();
    await assertOptStart(current, projectRoot, reviewedCommit, expectedBase);
    for (const opinion of opt.opinions) {
      if (opinion.baseCommit.toLowerCase() !== expectedBase) fail(optSequenceDiagnostic.code, optSequenceDiagnostic.message);
      const resultCommit = await requireExistingCommit(projectRoot, opinion.resultCommit);
      opinions.push({ ...opinion, opinionId: randomUUID(), reviewedCommit, baseCommit: expectedBase, resultCommit });
      expectedBase = resultCommit;
    }
    return { ...current, opt: { disposition: 'delivered', opinions }, seal: null };
  });
}

async function isAncestor(projectRoot: string, ancestor: string, descendant: string): Promise<boolean> {
  await requireExistingCommit(projectRoot, ancestor);
  if (ancestor === descendant) return true;
  await requireExistingCommit(projectRoot, descendant);
  try {
    await execFileAsync('git', ['merge-base', '--is-ancestor', ancestor, descendant], { cwd: projectRoot });
    return true;
  } catch (cause) {
    if ((cause as { code?: number }).code === 1) return false;
    fail(qualityGitDiagnostics.ancestry.code, qualityGitDiagnostics.ancestry.message);
  }
}

async function postOptReviewGap(record: QualityRecord, projectRoot: string, sealCommit?: string): Promise<keyof typeof sealReviewDiagnostics | undefined> {
  const changed = record.opt?.disposition === 'delivered'
    ? record.opt.opinions.filter(opinion => opinion.baseCommit !== opinion.resultCommit).at(-1) : undefined;
  if (!changed) return;
  const candidates = new Set(record.reviews.filter(independentPass).map(r => r.reviewContext.commit));
  await requireExistingCommit(projectRoot, changed.resultCommit);
  if (sealCommit && candidates.has(sealCommit) &&
      (changed.resultCommit === sealCommit || await isAncestor(projectRoot, changed.resultCommit, sealCommit))) return;
  if (candidates.has(changed.resultCommit)) return sealCommit ? 'SEAL_REVIEW_COMMIT_MISMATCH' : undefined;
  // Missing historical commits cannot hide a valid association merely by appearing first.
  let missing: QualityEngineError | undefined;
  for (const commit of candidates) {
    if (commit === sealCommit) continue;
    try {
      if (await isAncestor(projectRoot, changed.resultCommit, commit)) {
        return sealCommit ? 'SEAL_REVIEW_COMMIT_MISMATCH' : undefined;
      }
    } catch (cause) {
      if (!(cause instanceof QualityEngineError) || cause.code !== qualityGitDiagnostics.missing.code) throw cause;
      missing = cause;
    }
  }
  if (missing) throw missing;
  return 'POST_OPT_REVIEW_REQUIRED';
}

export async function recordQualitySeal(input: QualityLocation & { seal: SealPayload }): Promise<QualityRecord> {
  return transactQualityRecord(input.changeDir, async current => {
    if (!current.reviews.some(r => fullChangePass(r))) fail(sealReviewRequired.code, sealReviewRequired.message);
    if (!current.opt) fail(sealOptRequired.code, sealOptRequired.message);
    const seal = affirmativeSealSchema.safeParse(input.seal);
    if (!seal.success) fail(sealAssertionRequired, seal.error.message);
    const commit = await requireExistingCommit(input.projectRoot, seal.data.commit);
    const gap = await postOptReviewGap(current, input.projectRoot, commit);
    if (gap) fail(gap, sealReviewDiagnostics[gap]);
    return { ...current, seal: { ...seal.data, commit } };
  });
}

export async function readQualityRecordStatus(changeDir: string, projectRoot: string): Promise<{
  status: QualityStatus; qualityStatus: 'valid' | 'missing'; record: QualityRecord; gaps: QualityStatusGap[];
}> {
  const record = await loadQualityRecord(changeDir);
  if (!record) return { status: 'needs_review', qualityStatus: 'missing', record: emptyRecord(changeDir), gaps: ['FULL_CHANGE_REVIEW_REQUIRED'] };
  const gaps: QualityStatusGap[] = [];
  if (!record.reviews.some(r => fullChangePass(r))) gaps.push('FULL_CHANGE_REVIEW_REQUIRED');
  const postOptGap = await postOptReviewGap(record, projectRoot, record.seal?.commit);
  if (postOptGap) gaps.unshift(postOptGap);
  const status: QualityStatus = gaps.length
    ? 'needs_review'
    : !record.opt || !record.seal ? 'needs_optimize' : 'all_done';
  if (record.seal) await requireExistingCommit(projectRoot, record.seal.commit);
  if (!record.opt) gaps.push('OPT_DISPOSITION_REQUIRED');
  if (!record.seal) gaps.push('SEAL_REQUIRED');
  return { status, qualityStatus: 'valid', record, gaps };
}

/** List reports Seal availability only, not the current Review or Opt gates. */
export async function readListQuality(changeDir: string, projectRoot: string): Promise<{
  qualityStatus: 'MISSING' | 'clean' | 'dirty'; clarification?: Clarification;
}> {
  const record = await loadQualityRecord(changeDir);
  if (!record) return { qualityStatus: 'MISSING' };
  let qualityStatus: 'clean' | 'dirty' = 'dirty';
  if (record.seal) {
    try {
      await requireExistingCommit(projectRoot, record.seal.commit);
      qualityStatus = 'clean';
    } catch (cause) {
      if (!(cause instanceof QualityEngineError) || cause.code !== qualityGitDiagnostics.missing.code) throw cause;
    }
  }
  try {
    return { qualityStatus, clarification: await latestEffectiveClarification(record.reviews, projectRoot, record.opt) };
  } catch (cause) {
    if (!(cause instanceof QualityEngineError)) throw cause;
    return { qualityStatus }; // History may be incomplete in a shallow clone.
  }
}

export async function readQualitySeal(changeDir: string, projectRoot: string): Promise<{ valid: boolean }> {
  const { seal } = await readQualityRecord(changeDir);
  if (!seal) return { valid: false };
  await requireExistingCommit(projectRoot, seal.commit);
  return { valid: true };
}

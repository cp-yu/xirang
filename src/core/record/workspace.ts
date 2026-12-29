import { cliLiteral } from '../../utils/cli-text.js';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { isUtf8 } from 'node:buffer';
import { createHash, randomBytes } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { describeError, diagnostic } from '../../utils/output.js';
import type { ArtifactRepair } from '../artifact-repair.js';
import { canonicalJson } from '../semantic-diff.js';
import { assertRecordPreserved, RecordDocumentError, insertRecordBinding, normalizeRecordPayload, parseDecisionRecord, parseRecordForListing, parseRecordRouting, renderDecisionRecord } from './document.js';
import {
  assertChangeDirectory,
  assertContainedPath,
  projectRelativePosix,
  RECORDS_DIRECTORY,
  validateRecordFilename,
} from './paths.js';
import { applyRecordPatch, assertRecordStructure, compareStructure, diffStructure, summarizeRecord } from './structure.js';
import { readRecordSemanticContext } from './validator.js';
import type { DerivedStructureObject, DecisionRecordDocument, DecisionRecordInput, DecisionRecordPayload, RecordPayloadDiff, RecordSummary } from './types.js';
import { DECISION_RECORD_ENTITY } from './types.js';
import type { SemanticModel } from '../model/types.js';

export type RecordWorkspaceErrorCode =
  | 'RECORD_WRITE_BUSY'
  | 'RECORD_NOT_DAMAGED'
  | 'RECORD_SOURCE_CHANGED'
  | 'RECORD_UNKNOWN'
  | 'WORKSPACE_MISSING'
  | 'RECORD_ENCODING_INVALID'
  | 'RECORD_ALREADY_BOUND'
  | 'RECORD_CONTEXT_MISMATCH'
  | 'RECORD_PAYLOAD_EMPTY'
  | 'MANAGED_PATH_UNSAFE'
  | 'RECORD_ALREADY_EXISTS'
  ;

export class RecordWorkspaceError extends Error {
  constructor(public readonly code: RecordWorkspaceErrorCode, message: string, public readonly details?: Record<string, unknown>) {
    super(message);
    this.name = 'RecordWorkspaceError';
  }
}

export interface RecordSemanticContext {
  model: SemanticModel | null;
  semanticModelFingerprint: string;
}

export interface RecordWorkspaceRecord {
  path: string;
  absolutePath: string;
  bytes: Buffer;
  document: DecisionRecordDocument;
}

export interface RecordUpdateResult {
  record: RecordWorkspaceRecord;
  diff: RecordPayloadDiff;
  derived: DerivedStructureObject[];
  summary: RecordSummary;
}

function workspaceError(code: RecordWorkspaceErrorCode, message: string, details?: Record<string, unknown>): never {
  throw new RecordWorkspaceError(code, message, details);
}

function recordAlreadyExists(filename: string, existing: string): never {
  const as = existing === filename ? '' : ` as ${cliLiteral(existing)}`;
  workspaceError('RECORD_ALREADY_EXISTS', `Decision Record ${cliLiteral(filename)} already exists${as}.`, { filename });
}

/** A new name must not differ only in case from another entry, whatever the filesystem does. */
async function assertNameFree(root: string, filename: string, except?: string): Promise<void> {
  const wanted = filename.toLowerCase();
  const existing = (await fs.readdir(root)).find(name => name !== except && name.toLowerCase() === wanted);
  if (existing !== undefined) recordAlreadyExists(filename, existing);
}

async function lstat(target: string): Promise<Awaited<ReturnType<typeof fs.lstat>> | undefined> {
  return fs.lstat(target).catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  });
}

async function ensureDirectory(target: string): Promise<void> {
  const stat = await lstat(target);
  if (stat) {
    if (stat.isSymbolicLink() || !stat.isDirectory()) {
      workspaceError('MANAGED_PATH_UNSAFE', `Managed path ${cliLiteral(target)} is not a directory or is a symbolic link.`);
    }
    return;
  }
  await fs.mkdir(target).catch(async (error: NodeJS.ErrnoException) => {
    if (error.code !== 'EEXIST' || !await inspectDirectory(target)) throw error;
  });
}

async function assertProjectRoot(projectRoot: string): Promise<string> {
  const root = path.resolve(projectRoot);
  const rootStat = await lstat(root);
  if (!rootStat?.isDirectory() || rootStat.isSymbolicLink()) {
    workspaceError('MANAGED_PATH_UNSAFE', `Project root directory ${cliLiteral(root)} is not a directory or is a symbolic link.`);
  }
  return root;
}

async function inspectDirectory(target: string): Promise<string | undefined> {
  const stat = await lstat(target);
  if (!stat) return undefined;
  if (stat.isSymbolicLink() || !stat.isDirectory()) {
    workspaceError('MANAGED_PATH_UNSAFE', `Managed path ${cliLiteral(target)} is not a directory or is a symbolic link.`);
  }
  return target;
}

async function inspectRecordRoot(projectRoot: string): Promise<string | undefined> {
  const root = await assertProjectRoot(projectRoot);
  const xirang = await inspectDirectory(path.join(root, '.xirang'));
  if (!xirang) return undefined;
  return inspectDirectory(path.join(xirang, RECORDS_DIRECTORY));
}

async function ensureRecordRoot(projectRoot: string): Promise<string> {
  const root = await assertProjectRoot(projectRoot);
  const xirang = path.join(root, '.xirang');
  await ensureDirectory(xirang);
  const records = path.join(xirang, RECORDS_DIRECTORY);
  await ensureDirectory(records);
  return records;
}

/** CLI Record mutations share a workspace lock. A competing operation fails without writing. */
export async function withRecordWriteLock<T>(projectRoot: string, action: () => Promise<T>, json?: boolean): Promise<T> {
  const root = path.join(await assertProjectRoot(projectRoot), '.xirang');
  if (!await inspectDirectory(root)) workspaceError('WORKSPACE_MISSING', 'Xirang workspace does not exist');
  const lock = path.join(root, '.record-write-lock');
  try {
    await fs.mkdir(lock);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    throw Object.assign(new RecordWorkspaceError('RECORD_WRITE_BUSY', 'Cannot write Decision Records because another write may still be running.'), { path: lock });
  }
  try { return await action(); }
  finally {
    try { await fs.rmdir(lock); }
    catch (error) {
      diagnostic(`Cannot release Decision Record write lock ${cliLiteral(lock)} (${cliLiteral(describeError(error))}).`, 'RECORD_LOCK_CLEANUP', json);
    }
  }
}

export function diffRecordPayloads(
  previous: DecisionRecordPayload,
  next: DecisionRecordPayload,
): RecordPayloadDiff {
  const before = new Map(previous.entries.map(item => [item.identity, item]));
  const after = new Map(next.entries.map(item => [item.identity, item]));
  return {
    entries: {
      added: next.entries.filter(item => !before.has(item.identity)),
      modified: previous.entries.flatMap(item => {
        const updated = after.get(item.identity);
        return updated && canonicalJson(item) !== canonicalJson(updated)
          ? [{ identity: item.identity, before: item, after: updated }] : [];
      }),
      removed: previous.entries.filter(item => !after.has(item.identity)),
    },
    structure: diffStructure(previous.structure, next.structure),
  };
}

async function assertRegularFile(target: string): Promise<void> {
  const stat = await lstat(target);
  if (!stat || stat.isSymbolicLink() || !stat.isFile()) {
    workspaceError('MANAGED_PATH_UNSAFE', `Managed path ${cliLiteral(target)} is not a regular file.`);
  }
}

async function readRecordFile(root: string, filename: string) {
  const absolutePath = path.join(root, validateRecordFilename(filename));
  await assertRegularFile(absolutePath);
  return { filename, absolutePath, bytes: await fs.readFile(absolutePath) };
}

async function readRecord(projectRoot: string, recordsRoot: string, filename: string): Promise<RecordWorkspaceRecord> {
  const { absolutePath, bytes } = await readRecordFile(recordsRoot, filename);
  const file = projectRelativePosix(projectRoot, absolutePath);
  return { path: file, absolutePath, bytes, document: parseDecisionRecord(bytes, file) };
}

async function atomicWrite(target: string, content: string, beforeReplace?: () => Promise<void>): Promise<void> {
  const temporary = path.join(path.dirname(target), `.record-${process.pid}-${randomBytes(4).toString('hex')}.tmp`);
  assertContainedPath(path.dirname(target), temporary);
  try {
    await fs.writeFile(temporary, content, { encoding: 'utf8', flag: 'wx' });
    if (beforeReplace) await beforeReplace();
    await fs.rename(temporary, target);
  } finally {
    await fs.rm(temporary, { force: true });
  }
}

export async function listRecords(projectRoot: string) {
  const records = await activeRecordNames(projectRoot);
  if (!records) return [];
  return Promise.all(records.names.map(async filename => {
    const { absolutePath, bytes } = await readRecordFile(records.root, filename);
    const file = projectRelativePosix(projectRoot, absolutePath);
    const document = parseRecordForListing(bytes, file);
    return { path: file, absolutePath, bytes, document };
  }));
}

async function activeRecordNames(projectRoot: string) {
  const root = await inspectRecordRoot(projectRoot);
  if (!root) return undefined;
  const names = (await fs.readdir(root)).filter(name => name.endsWith('.md')).sort((a, b) => a.localeCompare(b));
  return { root, names };
}

/** Binding is routing metadata. Status and Archive do not validate the Record payload. */
export async function listBoundRecords(
  projectRoot: string,
  change: string,
  onInvalidRouting?: (issue: {
    code: string; message: string; repair?: ArtifactRepair;
    scope: { kind: 'record'; ref: string; file: string; line?: number };
  }) => void,
  onUnreadable?: (message: string, filename: string) => void,
) {
  const records = await activeRecordNames(projectRoot);
  if (!records) return [];
  const bound: Array<Awaited<ReturnType<typeof readRecordFile>>> = [];
  for (const filename of records.names) {
    let record;
    try {
      record = await readRecordFile(records.root, filename);
    } catch (error) {
      if (!onUnreadable) throw error;
      onUnreadable(describeError(error), filename);
      continue;
    }
    const file = projectRelativePosix(projectRoot, record.absolutePath);
    try {
      if (parseRecordRouting(record.bytes, file).change === change) bound.push(record);
    } catch (error) {
      if (!(error instanceof RecordDocumentError)) throw error;
      const { code, message, repair, line } = error;
      const scope = { kind: 'record' as const, ref: filename, file, line };
      if (!onInvalidRouting) throw Object.assign(error, { scope });
      onInvalidRouting({ code, message, repair, scope });
    }
  }
  return bound;
}

async function exactRecordRoot(projectRoot: string, filename: string) {
  validateRecordFilename(filename);
  const root = await inspectRecordRoot(projectRoot);
  if (!root || !(await fs.readdir(root)).includes(filename)) workspaceError('RECORD_UNKNOWN', `Unknown Decision Record ${cliLiteral(filename)}.`);
  return root;
}

export async function showRecord(projectRoot: string, filename: string): Promise<RecordWorkspaceRecord> {
  return readRecord(path.resolve(projectRoot), await exactRecordRoot(projectRoot, filename), filename);
}

async function repairSource(projectRoot: string, filename: string, expectedDigest?: string) {
  const root = await exactRecordRoot(projectRoot, filename);
  const { bytes, absolutePath } = await readRecordFile(root, filename);
  const digest = createHash('sha256').update(bytes).digest('hex');
  if (expectedDigest !== undefined && digest !== expectedDigest) {
    workspaceError('RECORD_SOURCE_CHANGED', `The supplied \`--digest\` does not match the current bytes of ${cliLiteral(filename)}.`, {
      suggestion: `Read the current source and digest with ${cliLiteral(`xirang record repair ${filename}`)} before retrying.`,
    });
  }
  if (!isUtf8(bytes)) return { absolutePath, source: undefined, digest, bytes };
  const source = bytes.toString('utf8');
  try { parseDecisionRecord(source, filename); }
  catch (error) {
    if (!(error instanceof RecordDocumentError)) throw error;
    return { absolutePath, source, digest, bytes };
  }
  workspaceError('RECORD_NOT_DAMAGED', `Decision Record ${cliLiteral(filename)} already has a valid format.`, {
    suggestion: `Use ${cliLiteral(`xirang record update ${filename}`)} for design changes.`,
  });
}

export async function readRecordForRepair(projectRoot: string, filename: string) {
  const { source, digest, bytes } = await repairSource(projectRoot, filename);
  if (source === undefined) return { filename, source: bytes.toString('base64'), encoding: 'base64', digest };
  return { filename, source, digest };
}

export async function repairRecord(projectRoot: string, filename: string, digest: string, candidate: string, origin: string): Promise<void> {
  return withRecordWriteLock(projectRoot, async () => {
    const original = await repairSource(projectRoot, filename, digest);
    if (original.source === undefined) {
      throw new RecordDocumentError('RECORD_SOURCE_UNVERIFIABLE', 'Cannot verify the design and history of a Decision Record that is not valid UTF-8.');
    }
    const document = parseDecisionRecord(candidate, origin);
    const context = await readRecordSemanticContext(projectRoot);
    assertRecordStructure(document.payload.structure, context.model);
    assertRecordPreserved(original.source, document);
    await atomicWrite(original.absolutePath, candidate, async () => {
      const root = await exactRecordRoot(projectRoot, filename);
      const { bytes } = await readRecordFile(root, filename);
      if (!bytes.equals(original.bytes)) workspaceError('RECORD_SOURCE_CHANGED', `Decision Record ${cliLiteral(filename)} changed during repair.`);
    });
  });
}

async function captureMetadata(root: string, context: RecordSemanticContext, change?: string) {
  // A Git hook can export the invoking repository even when cwd is another checkout.
  const env = { ...process.env, GIT_DIR: undefined, GIT_WORK_TREE: undefined, GIT_COMMON_DIR: undefined, GIT_OBJECT_DIRECTORY: undefined };
  const head = await promisify(execFile)('git', ['rev-parse', '--verify', 'HEAD^{commit}'], { cwd: root, env })
    .then(({ stdout }) => stdout.trim(), () => undefined);
  return {
    entity: DECISION_RECORD_ENTITY, semanticModelFingerprint: context.semanticModelFingerprint,
    ...(change ? { change } : {}), ...(head ? { baseCommit: head } : {}),
  };
}

export async function createRecord(
  projectRoot: string,
  filename: string,
  input: DecisionRecordInput,
  context: RecordSemanticContext,
): Promise<RecordWorkspaceRecord> {
  validateRecordFilename(filename);
  const recordsRoot = await ensureRecordRoot(projectRoot);
  return withRecordWriteLock(projectRoot, async () => {
    const payload = normalizeRecordPayload(input);
    assertRecordStructure(payload.structure, context.model);
    const absolutePath = assertContainedPath(recordsRoot, path.join(recordsRoot, filename));
    await assertNameFree(recordsRoot, filename);
    const document: DecisionRecordDocument = {
      metadata: await captureMetadata(projectRoot, context), payload,
    };
    await atomicWrite(absolutePath, renderDecisionRecord(document));
    return readRecord(path.resolve(projectRoot), recordsRoot, filename);
  });
}

export async function updateRecord(
  projectRoot: string,
  filename: string,
  patch: unknown,
  context: RecordSemanticContext,
  refreshBaseline = false,
): Promise<RecordUpdateResult> {
  return withRecordWriteLock(projectRoot, async () => {
    const current = await showRecord(projectRoot, filename);
    const payload = refreshBaseline && patch === undefined ? current.document.payload : applyRecordPatch(current.document.payload, patch);
    assertRecordStructure(payload.structure, context.model);
    const document: DecisionRecordDocument = {
      metadata: refreshBaseline ? await captureMetadata(projectRoot, context, current.document.metadata.change) : current.document.metadata,
      payload,
    };
    const diff = diffRecordPayloads(current.document.payload, payload);
    const write = refreshBaseline || [...Object.values(diff.entries), ...Object.values(diff.structure)].some(items => items.length);
    if (write) await atomicWrite(current.absolutePath, renderDecisionRecord(document));
    return {
      record: write ? await showRecord(projectRoot, filename) : current,
      diff,
      derived: compareStructure(payload.structure, context.model),
      summary: summarizeRecord(payload),
    };
  });
}

export async function renameRecord(
  projectRoot: string,
  currentFilename: string,
  filename: string,
): Promise<RecordWorkspaceRecord> {
  validateRecordFilename(filename, 'new');
  return withRecordWriteLock(projectRoot, async () => {
    const current = await showRecord(projectRoot, currentFilename);
    if (filename === currentFilename) return current;
    const root = path.dirname(current.absolutePath);
    await assertNameFree(root, filename, currentFilename);
    await fs.rename(current.absolutePath, path.join(root, filename));
    return showRecord(projectRoot, filename);
  });
}

export async function discardRecord(projectRoot: string, filename: string): Promise<void> {
  await withRecordWriteLock(projectRoot, async () => {
    const current = await showRecord(projectRoot, filename);
    await fs.unlink(current.absolutePath);
  });
}

export async function bindRecord(projectRoot: string, filename: string, change: string): Promise<void> {
  return withRecordWriteLock(projectRoot, async () => {
    await assertChangeDirectory(projectRoot, change);
    const record = await showRecord(projectRoot, filename);
    if (record.document.payload.context !== 'change') workspaceError('RECORD_CONTEXT_MISMATCH', `Decision Record ${cliLiteral(filename)} must have context \`change\` to bind to a Change.`);
    const bound = record.document.metadata.change;
    if (bound === change) return;
    if (bound) workspaceError('RECORD_ALREADY_BOUND', `Decision Record ${cliLiteral(filename)} is already bound to Change ${cliLiteral(bound)}.`);
    const content = insertRecordBinding(record.bytes.toString('utf8'), change);
    if (parseDecisionRecord(content).metadata.change !== change) workspaceError('RECORD_ENCODING_INVALID', `Cannot bind Decision Record ${cliLiteral(filename)} to Change ${cliLiteral(change)}.`);
    await atomicWrite(record.absolutePath, content);
  });
}

export async function removeRecordIfIdentical(projectRoot: string, filename: string, snapshot: Buffer): Promise<'removed' | 'changed' | 'missing'> {
  validateRecordFilename(filename);
  return withRecordWriteLock(projectRoot, async () => {
    const root = await inspectRecordRoot(projectRoot);
    if (!root || !(await fs.readdir(root)).includes(filename)) return 'missing';
    const { absolutePath, bytes } = await readRecordFile(root, filename);
    if (!bytes.equals(snapshot)) return 'changed';
    await fs.unlink(absolutePath);
    return 'removed';
  });
}

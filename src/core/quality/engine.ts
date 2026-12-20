import { cliLiteral } from '../../utils/cli-text.js';
import { isUtf8 } from 'node:buffer';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import { isDeepStrictEqual } from 'node:util';
import {
  baselineSchema, commitId, optContextSchema, optDelivery, optOpinionSchema,
  QUALITY_SCHEMA_VERSION as schemaVersion, reviewContextSchema, reviewDelivery, reviewerOpinionSchema,
} from './command-schema.js';
import type { ArtifactRepair } from '../artifact-repair.js';
import { qualityStorageDiagnostics } from './diagnostics.js';
import { describeSchemaIssues } from './input.js';

export const QUALITY_FILE = '.quality.json';

export interface QualityDiagnostic {
  code: string; path?: string; line?: number; message: string;
  scope?: { kind: string; ref: string; file?: string; line?: number }; repair?: ArtifactRepair;
  expected?: string; actual?: string; suggestion?: string;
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

const review = z.strictObject({ context: reviewContextSchema, opinion: reviewerOpinionSchema });
const opt = z.strictObject({ context: optContextSchema, opinion: optOpinionSchema, resultCommit: commitId });
const qualityRecordSchema = z.strictObject({
  baseline: baselineSchema.optional(), schemaVersion: z.literal(schemaVersion), changeId: z.string().min(1),
  reviews: z.array(review),
  opt: z.discriminatedUnion('disposition', [
    z.strictObject({ disposition: z.literal('not-performed'), reason: z.string().regex(/\S/) }),
    z.strictObject({ disposition: z.literal('delivered'), opinions: z.array(opt).min(1) }),
  ]).nullable(),
}).superRefine((record, ctx) => {
  const ids = new Set<number>();
  for (const { context, opinion } of deliveries(record)) {
    const schema = context.role === 'review' ? reviewDelivery(context.assignment) : optDelivery(context.assignment);
    if (context.change !== record.changeId || !isDeepStrictEqual(context.baseline, record.baseline)
      || ids.has(context.assignmentId) || !schema.safeParse(opinion).success) {
      ctx.addIssue({ code: 'custom', message: `Invalid or duplicate delivery for assignment ${cliLiteral(String(context.assignmentId))}.` });
    }
    ids.add(context.assignmentId);
  }
});

export type QualityRecord = z.infer<typeof qualityRecordSchema>;

export function deliveries(record: QualityRecord) {
  return [...record.reviews, ...(record.opt?.disposition === 'delivered' ? record.opt.opinions : [])];
}

export function fail(code: string, message: string, pathName?: string): never {
  throw new QualityEngineError(code, message, pathName);
}

function emptyRecord(changeDir: string): QualityRecord {
  return { schemaVersion, changeId: path.basename(path.resolve(changeDir)), reviews: [], opt: null };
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

export async function loadQualityRecord(changeDir: string): Promise<QualityRecord | undefined> {
  await validateChangeDir(changeDir);
  const file = path.join(changeDir, QUALITY_FILE);
  let bytes: Buffer;
  try { bytes = await fs.readFile(file); }
  catch (cause) {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw cause;
  }
  let parsedJson: unknown;
  if (!isUtf8(bytes)) fail(qualityStorageDiagnostics.malformed.code, `File ${cliLiteral(QUALITY_FILE)} is not valid UTF-8.`, file);
  try { parsedJson = JSON.parse(bytes.toString('utf8')); }
  catch { return fail(qualityStorageDiagnostics.malformed.code, `Cannot parse JSON in ${cliLiteral(QUALITY_FILE)}.`, file); }
  if (parsedJson && typeof parsedJson === 'object' && 'schemaVersion' in parsedJson && parsedJson.schemaVersion !== schemaVersion) {
    fail(qualityStorageDiagnostics.version.code, `Unsupported Quality record \`schemaVersion\` ${cliLiteral(String(parsedJson.schemaVersion))}; expected ${cliLiteral(String(schemaVersion))}.`, file);
  }
  const parsed = qualityRecordSchema.safeParse(parsedJson);
  if (!parsed.success) fail(qualityStorageDiagnostics.invalid.code, describeSchemaIssues(parsed.error, parsedJson, { 'opt.disposition': ['not-performed', 'delivered'] }), file);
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

import { RecordDocumentError } from '../core/record/document.js';
import { RecordWorkspaceError } from '../core/record/workspace.js';
import { isUtf8 } from 'node:buffer';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Command } from 'commander';
import type { z } from 'zod';
import { XIRANG_DIR_NAME } from '../core/config.js';
import {
  QualityEngineError,
  type QualityDiagnostic,
  readQualityRecordStatus,
  recordQualityOpt,
  recordQualityReview,
  recordQualitySeal,
} from '../core/quality/engine.js';
import { conflictingInputSources, invalidQualityChange, reviewContextMismatch, missingQualityPayload, qualityDiagnosticExitCode, qualityOperationFailed } from '../core/quality/diagnostics.js';
import { commandSchemas, qualityOptionMetadata, clarificationSchema, reviewerOpinionSchema } from '../core/quality/command-schema.js';
import { renderQualityCommandHelp, renderQualityStatusHelp } from '../core/quality/protocol.js';
import { validateChangeExists } from './workflow/shared.js';
import { recordBaseline } from '../core/quality/baseline.js';
import { checkReviewWrite } from './workspace.js';
import { readOutputHook } from '../core/hooks/load.js';

type QualityOptions = { input?: string; from?: string; json?: boolean };

export function registerQualityCommand(program: Command): void {
  const quality = program.command('quality').description('Record commit-bound Review, Opt disposition and Seal opinions')
    .option('--no-color', 'Disable color output');

  quality.command('baseline <change-name>').description('Record or verify the Change checkout baseline')
    .option('--include-dirty', 'Include existing uncommitted paths')
    .option('--json', 'Print baseline as JSON')
    .action((name, options) => run(async () => {
      const { projectRoot, changeDir } = await resolveContext(name, { activeOnly: true });
      console.log(JSON.stringify(await recordBaseline(projectRoot, changeDir, options.includeDirty)));
      return 0;
    }));

  quality.command('review <change-name>').addHelpText('after', () => `\n${renderQualityCommandHelp('review')}`)
    .option(qualityOptionMetadata.input.flags, qualityOptionMetadata.input.label)
    .option(qualityOptionMetadata.from.flags, qualityOptionMetadata.from.label)
    .option(qualityOptionMetadata.json.flags, qualityOptionMetadata.json.label)
    .action(async (name: string, options: QualityOptions) => run(() => review(name, options)));

  quality.command('opt <change-name>').addHelpText('after', () => `\n${renderQualityCommandHelp('opt')}`)
    .option(qualityOptionMetadata.input.flags, qualityOptionMetadata.input.label)
    .option(qualityOptionMetadata.from.flags, qualityOptionMetadata.from.label)
    .option(qualityOptionMetadata.json.flags, qualityOptionMetadata.json.label)
    .action(async (name: string, options: QualityOptions) => run(() => opt(name, options)));

  quality.command('seal <change-name>').addHelpText('after', () => `\n${renderQualityCommandHelp('seal')}`)
    .option(qualityOptionMetadata.input.flags, qualityOptionMetadata.input.label)
    .option(qualityOptionMetadata.from.flags, qualityOptionMetadata.from.label)
    .option(qualityOptionMetadata.json.flags, qualityOptionMetadata.json.label)
    .action(async (name: string, options: QualityOptions) => run(() => seal(name, options)));

  quality.command('status').argument('<change-name>', invalidQualityChange.message).option(qualityOptionMetadata.json.flags, qualityOptionMetadata.json.label)
    .option('--history', 'Include full opinion history')
    .addHelpText('after', () => `\n${renderQualityStatusHelp()}`)
    .action(async (name: string, options: QualityOptions & { history?: boolean }) => run(() => status(name, options)));
  for (const command of quality.commands) command.option('--no-color', 'Disable color output');
}

async function review(name: string, options: QualityOptions): Promise<number> {
  const context = await resolveContext(name);
  const raw = await readPayload(options);
  const payload = raw && typeof raw === 'object' && 'reviewKind' in raw && raw.reviewKind === 'clarification'
    ? parse(clarificationSchema, raw) : parse(reviewerOpinionSchema, raw);
  await recordQualityReview({
    ...context, ...payload,
    async checkReview(reviewContext, record) {
      try {
        await checkReviewWrite(context.projectRoot, record, reviewContext);
      } catch (cause) {
        throw new QualityEngineError(reviewContextMismatch.code, cause instanceof Error ? cause.message : String(cause));
      }
    },
  });
  return 0;
}

async function opt(name: string, options: QualityOptions): Promise<number> {
  const context = await resolveContext(name);
  const payload = parse(commandSchemas.opt, await readPayload(options));
  await recordQualityOpt({ ...context, ...payload });
  return 0;
}

async function seal(name: string, options: QualityOptions): Promise<number> {
  const context = await resolveContext(name);
  const payload = parse(commandSchemas.seal, await readPayload(options));
  const hooks = await readOutputHook(context.projectRoot, 'apply.after');
  await recordQualitySeal({ ...context, seal: payload });
  if (hooks) console.log(JSON.stringify({ hooks }));
  return 0;
}

async function status(name: string, options: { history?: boolean }): Promise<number> {
  const context = await resolveContext(name);
  const result = await readQualityRecordStatus(context.changeDir, context.projectRoot);
  const { record, ...summary } = result;
  const reviews = record.reviews.map(({ summary: _summary, findings: _findings, ...opinion }) => opinion);
  const last = record.opt?.disposition === 'delivered' ? record.opt.opinions.at(-1) : undefined;
  const opt = last ? { disposition: 'delivered', reviewedCommit: last.reviewedCommit, baseCommit: last.baseCommit, resultCommit: last.resultCommit }
    : record.opt;
  console.log(JSON.stringify({
    ...summary, baseline: record.baseline, reviews, opt, seal: record.seal ? { commit: record.seal.commit } : null,
    ...(options.history && result.qualityStatus === 'valid' ? { record } : {}),
  }));
  return 0;
}

async function resolveContext(name: string, options?: { activeOnly: boolean }): Promise<{ projectRoot: string; changeDir: string }> {
  const projectRoot = process.cwd();
  let validated: string;
  try { validated = await validateChangeExists(name, projectRoot, options); }
  catch (cause) { throw new QualityEngineError(invalidQualityChange.code, cause instanceof Error ? cause.message : String(cause)); }
  return { projectRoot, changeDir: path.join(projectRoot, XIRANG_DIR_NAME, 'changes', validated) };
}

async function readPayload(options: QualityOptions): Promise<unknown> {
  if (options.input && options.from) throw new QualityEngineError(conflictingInputSources.code, conflictingInputSources.message);
  let raw = options.input;
  let bytes: Buffer | undefined;
  if (options.from) {
    try { bytes = await fs.readFile(path.resolve(process.cwd(), options.from)); }
    catch (cause) { throw new QualityEngineError(conflictingInputSources.code, cause instanceof Error ? cause.message : String(cause)); }
  } else if (raw === undefined && !process.stdin.isTTY) {
    const chunks: Buffer[] = [];
    for await (const chunk of process.stdin) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
    bytes = Buffer.concat(chunks);
  }
  if (bytes) {
    if (!isUtf8(bytes)) throw new QualityEngineError('INVALID_INPUT', 'Quality input must be valid UTF-8.');
    raw = bytes.toString('utf8');
  }
  if (!raw?.trim()) throw new QualityEngineError(missingQualityPayload.code, missingQualityPayload.message);
  try { return JSON.parse(raw); } catch { throw new QualityEngineError('INVALID_INPUT', 'Input is not valid JSON.'); }
}

function parse<T>(schema: z.ZodType<T>, value: unknown): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const diagnostics = result.error.issues.flatMap(issue => payloadDiagnostics(issue, value));
  throw new QualityEngineError('INVALID_INPUT', diagnostics.map(d => `${d.path}: ${d.message}`).join('; '), diagnostics);
}

function payloadDiagnostics(issue: z.core.$ZodIssue, payload: unknown): QualityDiagnostic[] {
  const location = issue.path.join('.');
  const source = issue.path.reduce<unknown>((value, key) =>
    value !== null && typeof value === 'object' && Object.hasOwn(value, key) ? Reflect.get(value, key) : undefined, payload);
  const type = source === undefined ? 'missing' : source === null ? 'null' : Array.isArray(source) ? 'array' : typeof source;
  const details = { code: 'INVALID_INPUT', path: location || '$', message: issue.message };
  if (issue.code === 'unrecognized_keys') return issue.keys.map(key => ({
    ...details, path: location ? `${location}.${key}` : key, expected: 'no unknown field', actual: 'present', fix: `Remove the ${key} field.`,
  }));
  const expected = issue.code === 'invalid_type' ? issue.expected
    : issue.code === 'invalid_value' ? issue.values.map(value => JSON.stringify(value)).join(' or ')
    : issue.code === 'too_small' ? `${issue.origin} with at least ${issue.minimum} ${issue.origin === 'array' ? 'entries' : 'characters'}`
    : 'a value matching the command payload schema';
  const actual = issue.code === 'invalid_value' && typeof source === 'string' ? JSON.stringify(source.slice(0, 100))
    : issue.code === 'too_small' && (typeof source === 'string' || Array.isArray(source)) ? `${type} of length ${typeof source === 'string' ? source.trim().length : source.length}`
    : type;
  const target = location ? `the ${location} field` : 'the payload';
  return [{ ...details, expected, actual, fix: `Provide ${expected} for ${target}.` }];
}

async function run(handler: () => Promise<number>): Promise<void> {
  try { const code = await handler(); if (code !== 0) process.exitCode = code; }
  catch (cause) {
    const repair = cause instanceof RecordWorkspaceError || cause instanceof RecordDocumentError ? cause.repair : undefined;
    const error = cause instanceof QualityEngineError ? cause : new QualityEngineError(qualityOperationFailed.code, cause instanceof Error ? cause.message : String(cause));
    const code = qualityDiagnosticExitCode(error.code);
    process.exitCode = code;
    console.error(JSON.stringify({ code: error.code, message: error.message, diagnostics: error.diagnostics, repair }));
  }
}

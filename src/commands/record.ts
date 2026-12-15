import { reportDiagnostic, resultData, isJsonOutput, setExitCode } from '../utils/output.js';
import { yamlValue } from '../core/yaml-diagnostic.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Command } from 'commander';
import { stringify as stringifyYaml } from 'yaml';
import type { ArtifactRepair } from '../core/artifact-repair.js';
import { normalizeLineEndings, readYamlDocument } from '../core/model/frontmatter.js';
import { recordFormatError } from '../core/record/diagnostics.js';
import { classifyBaselineDrift } from '../core/record/baseline.js';
import { decodeRecord, normalizeRecordPayload, RecordDocumentError } from '../core/record/document.js';
import { compareStructure, RecordStructureError, validateRecordStructure } from '../core/record/structure.js';
import { readRecordSemanticContext } from '../core/record/validator.js';
import { bindRecord, createRecord, discardRecord, listRecords, readRecordForRepair, repairRecord, renameRecord, showRecord, updateRecord } from '../core/record/workspace.js';

type Options = { json?: boolean; from?: string; entry?: string[]; diff?: boolean; details?: boolean; change?: string; digest?: string };

async function readInput(from?: string): Promise<Buffer> {
  if (from !== undefined) {
    const stat = await fs.lstat(path.resolve(from));
    if (!stat.isFile() || stat.isSymbolicLink()) throw Object.assign(new Error('Input must be a non-symlink regular file'), { code: 'INVALID_INPUT_PATH' });
    return fs.readFile(from);
  }
  if (isJsonOutput() && process.stdin.isTTY) throw Object.assign(new Error('Supply the Record using --from <path> or a pipe.'), { code: 'INVALID_INPUT' });
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks);
}

async function withInput<T>(kind: 'create' | 'update', from: string | undefined, action: (value: unknown) => Promise<T>) {
  const location = from ?? 'stdin';
  const source = decodeRecord(await readInput(from), location, kind);
  const malformed = (error: unknown) => recordFormatError(error, source, location, 'record-' + kind + '.yaml', `Use xirang record ${kind} <filename> --from <path>.`);
  let input: unknown;
  try { input = yamlValue(readYamlDocument(normalizeLineEndings(source), location)); }
  catch (error) { throw malformed(error); }
  try { return await action(input); }
  catch (error) {
    if (!(error instanceof RecordDocumentError) || error.repair) throw error;
    if (kind === 'update' && ['PATCH_TARGET_NOT_FOUND', 'PATCH_CONFLICT', 'EMPTY_PAYLOAD'].includes(error.code)) throw error;
    throw malformed(error);
  }
}

async function currentState(root: string, filename: string) {
  const record = await showRecord(root, filename);
  const context = await readRecordSemanticContext(root);
  const drift = classifyBaselineDrift(record.document.metadata.semanticModelFingerprint, context.semanticModelFingerprint, record.document.baseline, context.model, record.document.payload);
  return { record, context, drift };
}

async function execute(options: Options, action: () => Promise<unknown>): Promise<void> {
  try {
    const result = await action();
    if (result !== undefined) {
      if (options.json) resultData(result);
      else console.log(stringifyYaml(result, { lineWidth: 0 }).trimEnd());
    }
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error ? String(error.code) : 'RECORD_COMMAND_FAILED';
    const message = error instanceof Error ? error.message : String(error);
    const diagnostics = error instanceof RecordStructureError ? error.diagnostics : undefined;
    const repair = (error as { repair?: ArtifactRepair })?.repair;
    reportDiagnostic({ code, message, repair });
    for (const issue of diagnostics ?? []) reportDiagnostic(issue);
    setExitCode(1);
  }
}

export function registerRecordCommand(program: Command): void {
  const record = program.command('record').description('Manage confirmed design records by filename');
  record.command('create <filename>').option('--from <path>', 'Read complete payload; defaults to stdin').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      await withInput('create', options.from, async input => {
        const payload = normalizeRecordPayload(input);
        const context = await readRecordSemanticContext(process.cwd());
        await createRecord(process.cwd(), filename, payload, context);
      });
    }));
  record.command('list').option('--json', 'Output as JSON')
    .action((options: Options) => execute(options, async () => ({ records: (await listRecords(process.cwd())).map(r => ({ filename: path.basename(r.path), context: r.document.payload.context, ...(r.document.metadata.change ? { change: r.document.metadata.change } : {}) })) })));
  record.command('show <filename>').option('--entry <identity>', 'Select complete entries (repeatable)', (value: string, previous: string[]) => [...previous, value], []).option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      const r = await showRecord(process.cwd(), filename);
      if (!options.entry?.length) return { filename, ...r.document.payload };
      const entries = [...new Set(options.entry)].map(identity => {
        const entry = r.document.payload.entries.find(e => e.identity === identity);
        if (!entry) throw Object.assign(new Error(`Record entry not found: ${identity}`), { code: 'RECORD_ENTRY_NOT_FOUND' });
        return entry;
      });
      return { filename, entries };
    }));
  record.command('status <filename>').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      const current = await currentState(process.cwd(), filename);
      return { filename, drift: current.drift.status, ...(current.drift.changed.length ? { changed: current.drift.changed } : {}) };
    }));
  record.command('validate <filename>').option('--details', 'Include structure comparison').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      const { record: r, context, drift } = await currentState(process.cwd(), filename);
      const diagnostics = validateRecordStructure(r.document.payload.structure, context.model);
      if (drift.status === 'relevant-drift') diagnostics.push({ severity: 'ERROR', code: 'RELEVANT_DRIFT', message: 'Relevant Semantic Model context changed', identity: filename, field: 'baseline' });
      if (diagnostics.length) throw new RecordStructureError(diagnostics, 'INVALID_RECORD');
      if (options.details) return { filename, derived: compareStructure(r.document.payload.structure, context.model) };
    }));
  record.command('update <filename>').option('--from <path>', 'Read patch; defaults to stdin').option('--diff', 'Return this update’s differences').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      const root = process.cwd();
      await showRecord(root, filename);
      const context = await readRecordSemanticContext(root);
      const updated = await withInput('update', options.from, patch => updateRecord(root, filename, patch, context));
      if (options.diff) return { diff: updated.diff, derived: updated.derived };
    }));
  record.command('repair <filename>')
    .description('Read an unreadable Record and its digest, or replace it with a complete format-only repair')
    .option('--digest <sha256>', 'Replace only if the original bytes still match this digest')
    .option('--from <path>', 'Read complete Markdown with --digest, otherwise stdin is used for replacement')
    .option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, async () => {
      if (options.digest === undefined) {
        if (options.from !== undefined) throw new Error('--from requires --digest');
        return readRecordForRepair(process.cwd(), filename);
      }
      if (!/^[a-f0-9]{64}$/.test(options.digest)) throw new Error('--digest must be a SHA-256 digest');
      const origin = options.from ?? 'stdin';
      const candidate = decodeRecord(await readInput(options.from), origin);
      await repairRecord(process.cwd(), filename, options.digest, candidate, origin);
    }));
  record.command('rename <filename> <new-filename>').option('--json', 'Output as JSON')
    .action((filename: string, next: string, options: Options) => execute(options, async () => { await renameRecord(process.cwd(), filename, next); }));
  record.command('discard <filename>').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, () => discardRecord(process.cwd(), filename)));
  record.command('bind <filename>').requiredOption('--change <name>', 'Explicit active Change').option('--json', 'Output as JSON')
    .action((filename: string, options: Options) => execute(options, () => bindRecord(process.cwd(), filename, options.change!)));
}

import { cliLiteral } from '../utils/cli-text.js';
import { describeError, reportDiagnostic, resultData, isJsonOutput, setExitCode } from '../utils/output.js';
import { yamlValue } from '../core/yaml-diagnostic.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Command } from 'commander';
import { stringify as stringifyYaml } from 'yaml';
import type { ArtifactRepair } from '../core/artifact-repair.js';
import { normalizeLineEndings, readYamlDocument } from '../core/model/frontmatter.js';
import { recordFormatError } from '../core/record/diagnostics.js';
import { decodeRecord, normalizeRecordPayload, RecordDocumentError } from '../core/record/document.js';
import { compareStructure, relationshipLabel, RecordStructureError, validateRecordStructure } from '../core/record/structure.js';
import { readRecordSemanticContext } from '../core/record/validator.js';
import { bindRecord, createRecord, discardRecord, listRecords, readRecordForRepair, repairRecord, renameRecord, showRecord, updateRecord, type RecordSemanticContext } from '../core/record/workspace.js';
import type { DecisionRecordDocument, DecisionRecordPayload, RecordEntry, RecordStructureDiagnostic } from '../core/record/types.js';

type Options = { json?: boolean; from?: string; entry?: string[]; diff?: boolean; refreshBaseline?: boolean; structure?: boolean; change?: string; digest?: string };

/** Decision Records are formed and revised in Explore, so their blockers belong to that stage. */
const BLOCKER_OWNER = 'explore';

interface Blocker { code: string; message: string; ids?: string[]; owner: typeof BLOCKER_OWNER }

function invalidArgument(message: string): Error {
  return Object.assign(new Error(message), { code: 'ARGUMENT_INVALID' });
}

async function readInput(from?: string): Promise<Buffer> {
  if (from !== undefined) {
    const resolved = path.resolve(from);
    try {
      const stat = await fs.lstat(resolved);
      if (stat.isFile() && !stat.isSymbolicLink()) return await fs.readFile(resolved);
    } catch (error) {
      throw Object.assign(new Error(`Cannot read Decision Record input ${cliLiteral(resolved)} (${cliLiteral(describeError(error))}).`), { code: 'INPUT_PATH_INVALID', path: resolved });
    }
    throw Object.assign(new Error(`Input path ${cliLiteral(resolved)} is not a regular file or is a symbolic link.`), { code: 'INPUT_PATH_INVALID', path: resolved });
  }
  if (isJsonOutput() && process.stdin.isTTY) throw Object.assign(new Error('Decision Record input requires a file or piped standard input.'), {
    code: 'INPUT_INVALID', suggestion: 'Pass `--from <path>` or pipe the input to the command.',
  });
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks);
}

async function withInput<T>(kind: 'create' | 'update', { from, refreshBaseline }: Options, action: (value: unknown) => Promise<T>) {
  if (refreshBaseline && from === undefined && process.stdin.isTTY) return action(undefined);
  const bytes = await readInput(from);
  if (refreshBaseline && from === undefined && bytes.length === 0) return action(undefined);
  const location = from ?? 'stdin';
  const source = decodeRecord(bytes, location, kind);
  const malformed = (error: unknown) => recordFormatError(error, source, location, 'record-' + kind + '.yaml', `Use xirang record ${kind} <filename> --from <path>.`);
  let input: unknown;
  try { input = yamlValue(readYamlDocument(normalizeLineEndings(source), location)); }
  catch (error) { throw malformed(error); }
  try { return await action(input); }
  catch (error) {
    if (!(error instanceof RecordDocumentError) || error.repair) throw error;
    if (kind === 'update' && ['RECORD_PATCH_TARGET_UNKNOWN', 'RECORD_PATCH_CONFLICT', 'RECORD_PAYLOAD_EMPTY'].includes(error.code)) throw error;
    throw malformed(error);
  }
}

function modelChanged(document: DecisionRecordDocument, context: RecordSemanticContext): boolean {
  return document.metadata.semanticModelFingerprint !== context.semanticModelFingerprint;
}

function entryCounts(entries: RecordEntry[]): Record<RecordEntry['decision'], number> {
  const counts = { accepted: 0, excluded: 0, pending: 0 };
  for (const entry of entries) counts[entry.decision]++;
  return counts;
}

function listData(records: Awaited<ReturnType<typeof listRecords>>) {
  return { records: records.map(({ path: file, document }) => {
    const filename = path.posix.basename(file);
    const { change } = document.metadata;
    const binding = change ? { state: 'bound' as const, change } : { state: 'unbound' as const };
    if ('unsupportedVersion' in document) return { filename, binding, unsupportedVersion: document.unsupportedVersion };
    return { filename, binding, context: document.payload.context, entries: entryCounts(document.payload.entries) };
  }) };
}

function listText(data: ReturnType<typeof listData>): string {
  if (!data.records.length) return 'no records';
  return data.records.map(({ filename, context, binding, entries, unsupportedVersion }) => {
    const bound = binding.state === 'bound' ? `bound:${binding.change}` : 'unbound';
    if (!entries) return [filename, `unsupported version (${unsupportedVersion})`, bound].join('  ');
    return [filename, context, bound,
      `accepted ${entries.accepted}, excluded ${entries.excluded}, pending ${entries.pending}`,
    ].join('  ');
  }).join('\n');
}

type ValidateData = {
  filename: string; valid: boolean;
  checks: { format: 'passed' | 'failed'; structure: 'passed' | 'failed' | 'not-run'; modelChanged?: boolean };
  blockers?: Blocker[]; derived?: ReturnType<typeof compareStructure>;
};

function validateText(data: ValidateData): string {
  const lines = [`${data.filename}: ${data.valid ? 'valid' : 'invalid'}`, 'checks:', ...Object.entries(data.checks).map(([name, result]) => `  ${name}: ${result}`)];
  if (data.blockers) lines.push(yamlText({ blockers: data.blockers }));
  if (data.derived) lines.push(yamlText({ derived: data.derived }));
  return lines.join('\n');
}

function structureBlockers(issues: RecordStructureDiagnostic[]): Blocker[] {
  return issues.map(item => ({
    code: item.code, message: `Field ${cliLiteral(item.field)}: ${item.message}`,
    ids: ['identity' in item ? item.identity : relationshipLabel(item.relationship)], owner: BLOCKER_OWNER,
  }));
}

function reportFailure(error: unknown, filename?: string): void {
  const issue = error as (NodeJS.ErrnoException & { details?: { filename?: string; suggestion?: string }; file?: string; line?: number; repair?: ArtifactRepair; suggestion?: string }) | undefined;
  const code = issue?.syscall ? 'RECORD_IO_ERROR' : issue?.code ?? 'INTERNAL_ERROR';
  const message = describeError(error);
  const file = issue?.file ?? issue?.path;
  const ref = issue?.details?.filename ?? filename ?? (file && path.basename(file));
  const scope = ref === undefined ? undefined : { kind: 'record', ref, file, line: issue?.line };
  if (error instanceof RecordStructureError) {
    reportDiagnostic({ code, message: `Decision Record structure has ${error.diagnostics.length} invalid reference${error.diagnostics.length === 1 ? '' : 's'}.`, scope });
    for (const item of error.diagnostics) {
      const label = 'identity' in item ? item.identity : relationshipLabel(item.relationship);
      reportDiagnostic({ ...item, message: `Field ${cliLiteral(item.field)} on ${cliLiteral(label)}: ${item.message}`, scope, cause: code });
    }
    return;
  }
  reportDiagnostic({ code, message, scope, level: 'error', suggestion: issue?.suggestion ?? issue?.details?.suggestion, repair: issue?.repair });
}

function yamlText(value: unknown): string {
  return stringifyYaml(value, { aliasDuplicateObjects: false, lineWidth: 0 }).trimEnd();
}

async function execute<T>(options: Options, filename: string | undefined, action: () => Promise<T>, text?: (result: NonNullable<T>) => string | undefined): Promise<void> {
  try {
    const result = await action();
    if (result === undefined || result === null) return;
    if (options.json) resultData(result);
    else {
      const rendered = text ? text(result) : yamlText(result);
      if (rendered) console.log(rendered);
    }
  } catch (error) {
    reportFailure(error, filename);
    setExitCode(1);
  }
}

async function validateRecord(filename: string, details: boolean): Promise<ValidateData> {
  const root = process.cwd();
  let record, context;
  try {
    record = await showRecord(root, filename);
    context = await readRecordSemanticContext(root);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code ?? 'RECORD_IO_ERROR';
    reportFailure(error, filename);
    setExitCode(1);
    return {
      filename, valid: false, checks: { format: record ? 'passed' : 'failed', structure: 'not-run' },
      blockers: [{ code, message: record ? 'Cannot read the Semantic Model.' : describeError(error), owner: BLOCKER_OWNER }],
    };
  }
  const issues = validateRecordStructure(record.document.payload.structure, context.model);
  const blockers = structureBlockers(issues);
  const valid = blockers.length === 0;
  if (!valid) setExitCode(1);
  return {
    filename, valid,
    checks: { format: 'passed', structure: issues.length ? 'failed' : 'passed', modelChanged: modelChanged(record.document, context) },
    ...(valid ? {} : { blockers }),
    ...(details ? { derived: compareStructure(record.document.payload.structure, context.model) } : {}),
  };
}

function selectedEntries(filename: string, payload: DecisionRecordPayload, requested: string[]) {
  const selected = [...new Set(requested)];
  const entries = selected.map(identity => {
    const entry = payload.entries.find(item => item.identity === identity);
    if (!entry) throw Object.assign(new Error(`Unknown Decision Record entry ${cliLiteral(identity)}.`), { code: 'RECORD_ENTRY_UNKNOWN' });
    return entry;
  });
  return { filename, partial: true, selected, totalEntries: payload.entries.length, entries };
}

export function registerRecordCommand(program: Command): void {
  const record = program.command('record').description('Manage Decision Records by filename.');
  const named = (command: string) => record.command(command)
    .argument('<filename>', 'Decision Record filename ending in `.md` (e.g. `design.md`).');
  const from = 'Read from a file of any extension instead of standard input.';
  named('create')
    .description('Create a Decision Record from complete YAML input (JSON also accepted).')
    .option('--from <path>', from)
    .option('--json', 'Output as JSON.')
    .addHelpText('after', '\nExample: `xirang record create design.md --from payload.yaml`')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      await withInput('create', options, async input => {
        const payload = normalizeRecordPayload(input);
        const context = await readRecordSemanticContext(process.cwd());
        await createRecord(process.cwd(), filename, payload, context);
      });
    }));
  record.command('list').description('List Decision Records, including identified older versions without reading their content as current.').option('--json', 'Output as JSON.')
    .action((options: Options) => execute(options, undefined, async () => listData(await listRecords(process.cwd())), listText));
  named('show').description('Read a Decision Record or its selected entries.').option('--entry <identity>', 'Select complete entries (repeatable).', (value: string, previous: string[]) => [...previous, value], []).option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const r = await showRecord(process.cwd(), filename);
      const { payload } = r.document;
      if (options.entry?.length) return selectedEntries(filename, payload, options.entry);
      return { filename, ...payload };
    }));
  named('status').description('Compare the Semantic Model with the Decision Record baseline.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const root = process.cwd();
      const record = await showRecord(root, filename);
      const { baseCommit } = record.document.metadata;
      return { filename, modelChanged: modelChanged(record.document, await readRecordSemanticContext(root)), ...(baseCommit ? { baseCommit } : {}) };
    }));
  named('check').description('Check a Decision Record.').option('--structure', 'Include structure comparison.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => validateRecord(filename, options.structure === true),
      data => data.valid && !data.checks.modelChanged && !options.structure ? undefined : validateText(data)));
  named('update')
    .description('Update a Decision Record with a YAML patch (JSON also accepted).')
    .option('--refresh-baseline', 'Capture the reviewed Semantic Model baseline with or without a patch.')
    .option('--from <path>', from)
    .option('--diff', 'Include the differences from this update.')
    .option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const root = process.cwd();
      await showRecord(root, filename);
      const updated = await withInput('update', options, async patch =>
        updateRecord(root, filename, patch, await readRecordSemanticContext(root), options.refreshBaseline));
      if (options.diff) return { diff: updated.diff, derived: updated.derived };
    }));
  named('repair')
    .description('Read the original and digest of an older or malformed Decision Record. With `--digest`, submit the complete replacement Markdown.')
    .option('--digest <sha256>', 'Replace only if the original bytes match this digest (64 lowercase hex digits).')
    .option('--from <path>', 'With `--digest`, read from a file instead of standard input.')
    .option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      if (options.digest === undefined) {
        if (options.from !== undefined) throw invalidArgument('Option `--from` requires `--digest`.');
        return readRecordForRepair(process.cwd(), filename);
      }
      if (!/^[a-f0-9]{64}$/.test(options.digest)) throw invalidArgument('Option `--digest` requires a SHA-256 digest (64 lowercase hex digits).');
      const origin = options.from ?? 'stdin';
      const candidate = decodeRecord(await readInput(options.from), origin);
      await repairRecord(process.cwd(), filename, options.digest, candidate, origin);
    }));
  record.command('rename')
    .description('Rename a Decision Record.')
    .argument('<filename>', 'Current filename ending in `.md` (e.g. `design.md`).')
    .argument('<new-filename>', 'New filename ending in `.md` (e.g. `scope.md`).')
    .option('--json', 'Output as JSON.')
    .action((filename: string, next: string, options: Options) => execute(options, filename, async () => { await renameRecord(process.cwd(), filename, next); }));
  named('discard').description('Discard a Decision Record.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => discardRecord(process.cwd(), filename)));
  named('bind')
    .description('Bind a Change-context Decision Record to an active Change.')
    .requiredOption('--change <name>', 'Name of the active Change.')
    .option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => bindRecord(process.cwd(), filename, options.change!)));
}

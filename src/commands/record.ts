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
import { classifyBaselineDrift, type BaselineDriftResult, type RecordObjectChange } from '../core/record/baseline.js';
import { decodeRecord, normalizeRecordPayload, RecordDocumentError } from '../core/record/document.js';
import { compareStructure, confirmedStructure, relationshipLabel, RecordStructureError, validateRecordStructure } from '../core/record/structure.js';
import { readRecordSemanticContext } from '../core/record/validator.js';
import { bindRecord, createRecord, discardRecord, listRecords, readRecordForRepair, repairRecord, renameRecord, showRecord, updateRecord, type RecordSemanticContext } from '../core/record/workspace.js';
import type { DecisionRecordDocument, DecisionRecordPayload, RecordEntry, RecordStructureDiagnostic } from '../core/record/types.js';

type Options = { json?: boolean; from?: string; entry?: string[]; diff?: boolean; reached?: boolean; structure?: boolean; change?: string; digest?: string };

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
    if (kind === 'update' && ['RECORD_PATCH_TARGET_UNKNOWN', 'RECORD_PATCH_CONFLICT', 'RECORD_PAYLOAD_EMPTY'].includes(error.code)) throw error;
    throw malformed(error);
  }
}

function classifyRecord(document: DecisionRecordDocument, context: RecordSemanticContext): BaselineDriftResult {
  return classifyBaselineDrift(document.metadata.semanticModelFingerprint, context.semanticModelFingerprint, document.baseline, context.model, document.payload);
}

function objectLabel(change: RecordObjectChange): string | undefined {
  if ('identity' in change) return change.identity;
  return 'source' in change ? relationshipLabel(change) : undefined;
}

function objectText(change: RecordObjectChange): string {
  const label = objectLabel(change);
  const fields = change.fields?.length ? ` (${change.fields.join(', ')})` : '';
  return `${change.how} ${change.entity}${label ? ' ' + label : ''}${fields}`;
}

function statusData(filename: string, drift: BaselineDriftResult, details: boolean) {
  return {
    filename, drift: drift.status, blocking: drift.status === 'relevant',
    changed: {
      related: drift.related,
      reached: {
        count: drift.reached.changes.length,
        ...(!drift.reached.complete ? { complete: false as const } : {}),
        ...(details ? { objects: drift.reached.changes } : {}),
      },
    },
  };
}

function statusText(data: ReturnType<typeof statusData>): string {
  const lines = [`${data.filename}: drift: ${data.drift}, blocking: ${data.blocking}`, 'changed:'];
  lines.push(data.changed.related.length ? '  related:' : '  related: []');
  lines.push(...data.changed.related.map(change => `    ${objectText(change)}`));
  const { reached } = data.changed;
  lines.push(`  reached: count: ${reached.count}${reached.complete === false ? ' (complete: false; legacy baseline)' : ''}`);
  if (reached.objects) {
    lines.push(reached.objects.length ? '    objects:' : '    objects: []');
    lines.push(...reached.objects.map(change => `      ${objectText(change)}`));
  }
  return lines.join('\n');
}

function entryCounts(entries: RecordEntry[]): Record<RecordEntry['decision'], number> {
  const counts = { accepted: 0, excluded: 0, pending: 0 };
  for (const entry of entries) counts[entry.decision]++;
  return counts;
}

function listData(records: Awaited<ReturnType<typeof listRecords>>) {
  return { records: records.map(({ path: file, document }) => ({
    filename: path.posix.basename(file),
    context: document.payload.context,
    binding: document.metadata.change ? { state: 'bound', change: document.metadata.change } : { state: 'unbound' },
    entries: entryCounts(document.payload.entries),
  })) };
}

function listText(data: ReturnType<typeof listData>): string {
  if (!data.records.length) return 'no records';
  return data.records.map(({ filename, context, binding, entries }) => [
    filename, context, binding.state === 'bound' ? `bound:${binding.change}` : 'unbound',
    `accepted ${entries.accepted}, excluded ${entries.excluded}, pending ${entries.pending}`,
  ].join('  ')).join('\n');
}

type ValidateData = {
  filename: string; valid: boolean;
  checks: { format: 'passed' | 'failed'; structure: 'passed' | 'failed' | 'not-run'; drift: BaselineDriftResult['status'] | 'not-run' };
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

function driftBlocker(drift: BaselineDriftResult): Blocker {
  const ids = drift.related.map(objectLabel).filter((id): id is string => id !== undefined);
  return { code: 'RECORD_SCOPE_CHANGED', message: 'Objects in the Decision Record’s related scope changed since it was saved.', ...(ids.length ? { ids } : {}), owner: BLOCKER_OWNER };
}

function reportFailure(error: unknown, filename?: string): void {
  const issue = error as (NodeJS.ErrnoException & { file?: string; line?: number; repair?: ArtifactRepair; suggestion?: string }) | undefined;
  const code = issue?.syscall ? 'RECORD_IO_ERROR' : issue?.code ?? 'INTERNAL_ERROR';
  const message = describeError(error);
  const file = issue?.file ?? issue?.path;
  const ref = filename ?? (file && path.basename(file));
  const scope = ref === undefined ? undefined : { kind: 'record', ref, file, line: issue?.line };
  if (error instanceof RecordStructureError) {
    reportDiagnostic({ code, message: `Decision Record structure has ${error.diagnostics.length} invalid reference${error.diagnostics.length === 1 ? '' : 's'}.`, scope });
    for (const item of error.diagnostics) {
      const label = 'identity' in item ? item.identity : relationshipLabel(item.relationship);
      reportDiagnostic({ ...item, message: `Field ${cliLiteral(item.field)} on ${cliLiteral(label)}: ${item.message}`, scope, cause: code });
    }
    return;
  }
  reportDiagnostic({ code, message, scope, level: 'error', suggestion: issue?.suggestion, repair: issue?.repair });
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
  let record;
  try { record = await showRecord(root, filename); }
  catch (error) {
    if (!(error instanceof RecordDocumentError)) throw error;
    // The call reports the located format problem with its repair guidance; the check result states what could not be run.
    reportFailure(error, filename);
    setExitCode(1);
    return {
      filename, valid: false, checks: { format: 'failed', structure: 'not-run', drift: 'not-run' },
      blockers: [{ code: error.code, message: 'Cannot read the Decision Record format.', owner: BLOCKER_OWNER }],
    };
  }
  const context = await readRecordSemanticContext(root);
  const drift = classifyRecord(record.document, context);
  const issues = validateRecordStructure(record.document.payload.structure, context.model);
  const blockers: Blocker[] = [
    ...structureBlockers(issues),
    ...(drift.status === 'relevant' ? [driftBlocker(drift)] : []),
  ];
  const valid = blockers.length === 0;
  if (!valid) setExitCode(1);
  return {
    filename, valid,
    checks: { format: 'passed', structure: issues.length ? 'failed' : 'passed', drift: drift.status },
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
  record.command('create <filename>').description('Create a Decision Record.').option('--from <path>', 'Read the complete Decision Record input from a file instead of standard input.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      await withInput('create', options.from, async input => {
        const payload = normalizeRecordPayload(input);
        const context = await readRecordSemanticContext(process.cwd());
        await createRecord(process.cwd(), filename, payload, context);
      });
    }));
  record.command('list').description('List Decision Records.').option('--json', 'Output as JSON.')
    .action((options: Options) => execute(options, undefined, async () => listData(await listRecords(process.cwd())), listText));
  record.command('show <filename>').description('Read a Decision Record or its selected entries.').option('--entry <identity>', 'Select complete entries (repeatable).', (value: string, previous: string[]) => [...previous, value], []).option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const r = await showRecord(process.cwd(), filename);
      const { payload } = r.document;
      if (options.entry?.length) return selectedEntries(filename, payload, options.entry);
      return { filename, ...payload, structure: confirmedStructure(payload.structure) };
    }));
  record.command('status <filename>').description('Show changes in the Semantic Model since the Decision Record was saved.').option('--reached', 'List the changed objects outside the related scope.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const root = process.cwd();
      const record = await showRecord(root, filename);
      const drift = classifyRecord(record.document, await readRecordSemanticContext(root));
      return statusData(filename, drift, options.reached === true);
    }, statusText));
  record.command('check <filename>').description('Check a Decision Record.').option('--structure', 'Include structure comparison.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => validateRecord(filename, options.structure === true),
      data => data.valid && !options.structure ? undefined : validateText(data)));
  record.command('update <filename>').description('Apply a patch to a Decision Record.').option('--from <path>', 'Read the Decision Record patch from a file instead of standard input.').option('--diff', 'Include the differences from this update.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      const root = process.cwd();
      await showRecord(root, filename);
      const context = await readRecordSemanticContext(root);
      const updated = await withInput('update', options.from, patch => updateRecord(root, filename, patch, context));
      if (options.diff) return { diff: updated.diff, derived: updated.derived };
    }));
  record.command('repair <filename>')
    .description('Read the raw text and digest of a malformed Decision Record or repair its format.')
    .option('--digest <sha256>', 'Replace only if the original bytes still match this digest.')
    .option('--from <path>', 'With `--digest`, read the replacement Markdown from a file instead of standard input.')
    .option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, async () => {
      if (options.digest === undefined) {
        if (options.from !== undefined) throw invalidArgument('Option `--from` requires `--digest`.');
        return readRecordForRepair(process.cwd(), filename);
      }
      if (!/^[a-f0-9]{64}$/.test(options.digest)) throw invalidArgument('Option `--digest` requires a SHA-256 digest.');
      const origin = options.from ?? 'stdin';
      const candidate = decodeRecord(await readInput(options.from), origin);
      await repairRecord(process.cwd(), filename, options.digest, candidate, origin);
    }));
  record.command('rename <filename> <new-filename>').description('Rename a Decision Record.').option('--json', 'Output as JSON.')
    .action((filename: string, next: string, options: Options) => execute(options, filename, async () => { await renameRecord(process.cwd(), filename, next); }));
  record.command('discard <filename>').description('Discard a Decision Record.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => discardRecord(process.cwd(), filename)));
  record.command('bind <filename>').description('Bind a Decision Record to an active Change.').requiredOption('--change <name>', 'Bind the Decision Record to the named active Change.').option('--json', 'Output as JSON.')
    .action((filename: string, options: Options) => execute(options, filename, () => bindRecord(process.cwd(), filename, options.change!)));
}

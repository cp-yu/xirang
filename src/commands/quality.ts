import { realpath, stat } from 'node:fs/promises';
import path from 'node:path';
import { cliLiteral } from '../utils/cli-text.js';
import { isJsonOutput, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import type { Command } from 'commander';
import { RecordDocumentError } from '../core/record/document.js';
import { RecordWorkspaceError } from '../core/record/workspace.js';
import { validateChangeName } from '../utils/change-utils.js';
import { changeRoot } from '../core/model/paths.js';
import { CHANGE_ARCHIVE_DIR_NAME } from '../core/config.js';
import { recordBaseline } from '../core/quality/baseline.js';
import { assign, openAssignment, viaExchange } from '../core/quality/assignments.js';
import { assignmentResult } from '../core/quality/assignment-result.js';
import { QualityEngineError, readQualityRecord } from '../core/quality/engine.js';
import { importOpinion, skipOpt } from '../core/quality/import.js';
import { invalid, parse, parseId, parseJson } from '../core/quality/input.js';
import { optAssignment, reviewAssignment, reviewAssignmentDiscriminators, text } from '../core/quality/command-schema.js';
import { assignmentRoleDescription, assignmentRoles, qualityCommands, qualityHelp, type QualityCommandName } from '../core/quality/protocol.js';
import { renderAssignmentResult, renderChangedFiles, renderQualityStatus, renderValue } from '../core/quality/render.js';
import { changedFiles } from '../core/quality/changed-files.js';
import { qualityStatus } from '../core/quality/state.js';
import { ensureChangeExchangeIdentity } from '../core/exchange.js';
import { validateChangeExists } from './workflow/shared.js';

/** Supply the result as data in JSON mode, or as labelled lines otherwise. */
function emitResult<T>(data: T, render: (data: T) => string[]): void {
  if (isJsonOutput()) resultData(data);
  else console.log(render(data).join('\n'));
}

function reportableCode(cause: unknown): string | undefined {
  if (!(cause instanceof Error) || 'syscall' in cause) return undefined;
  const { code } = cause as Error & { code?: unknown };
  return typeof code === 'string' ? code : undefined;
}

/** Failures with a code of their own (quality, Record and filesystem-path errors) are reported; anything else is unexpected and reaches the top level. */
async function runOperation(handler: () => Promise<void>): Promise<void> {
  try { await handler(); }
  catch (cause) {
    const repair = cause instanceof RecordWorkspaceError || cause instanceof RecordDocumentError ? cause.repair : undefined;
    const code = reportableCode(cause);
    if (!(cause instanceof QualityEngineError) && !code) throw cause;
    const error = cause instanceof QualityEngineError ? cause : new QualityEngineError(code!, (cause as Error).message, (cause as NodeJS.ErrnoException).path);
    setExitCode(error.code === 'INPUT_INVALID' ? 2 : 1);
    if (!error.diagnostics.length) reportDiagnostic({ code: error.code, message: error.message, repair });
    for (const issue of error.diagnostics) reportDiagnostic({ ...issue, repair: issue.repair ?? repair });
  }
}

async function requireActiveChange(change: string, root: string) {
  const validation = validateChangeName(change);
  if (!validation.valid) invalid(`Invalid Change name ${cliLiteral(change)}.`);
  await validateChangeExists(change, root, { activeOnly: true });
}

async function readAssignment() {
  if (process.stdin.isTTY) invalid('Assignment creation requires one JSON object on standard input.');
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(Buffer.from(chunk));
  return parseJson(Buffer.concat(chunks), 'stdin');
}

async function resolveProjectRoot(value: string | undefined): Promise<string> {
  if (!value || !path.isAbsolute(value)) invalid('Option `--project-root` requires an absolute path.');
  const root = await realpath(value).catch((cause: NodeJS.ErrnoException) => {
    if (cause.code === 'ENOENT' || cause.code === 'ENOTDIR') invalid(`Original project root directory ${cliLiteral(value)} does not exist.`);
    throw cause;
  });
  if (!(await stat(root)).isDirectory()) invalid(`Original project root path ${cliLiteral(root)} is not a directory.`);
  return root;
}

function checkName(name: string) {
  if (!validateChangeName(name).valid || name === CHANGE_ARCHIVE_DIR_NAME) invalid(`Invalid Change name ${cliLiteral(name)}.`);
}

export function registerQualityCommand(program: Command): void {
  const quality = program.command('quality').description('Manage the implementation baseline, assignments and imported Quality results.')
    .option('--no-color', 'Disable color output.');

  const command = (name: QualityCommandName) => {
    const { description, options } = qualityCommands[name];
    const subcommand = quality.command(`${name} <change>`)
      .description(description)
      .option('--no-color', 'Disable color output.')
      .option('--json', 'Output as JSON.')
      .addHelpText('after', () => '\n' + qualityHelp(name));
    for (const [flag, description, required] of options) {
      subcommand.option(flag, required ? `${description} Required.` : description);
    }
    return subcommand;
  };

  command('baseline').action((change: string, options: { exchangeRoot?: string; includeDirty?: boolean; base?: string }) => runOperation(async () => {
    const root = process.cwd();
    await requireActiveChange(change, root);
    const dir = changeRoot(root, change);
    await readQualityRecord(dir);
    await viaExchange(() => ensureChangeExchangeIdentity(root, change, dir, options.exchangeRoot));
    const baseline = await recordBaseline(root, dir, options.includeDirty, options.base);
    emitResult(baseline, data => [`Baseline for Change ${cliLiteral(change)}`, ...renderValue(data, '  ')]);
  }));

  command('assign').argument('<role>', assignmentRoleDescription)
    .action((change: string, role: string, options: { projectRoot?: string }) => runOperation(async () => {
      checkName(change);
      if (role !== 'review' && role !== 'opt') {
        invalid(`Invalid assignment role ${cliLiteral(role)}; expected one of ${assignmentRoles.map(cliLiteral).join(', ')}.`);
      }
      const originalRoot = await resolveProjectRoot(options.projectRoot);
      const raw = await readAssignment();
      const request = role === 'review'
        ? { role, assignment: parse(reviewAssignment, raw, reviewAssignmentDiscriminators) } as const
        : { role, assignment: parse(optAssignment, raw) } as const;
      emitResult(assignmentResult('created', await assign(process.cwd(), originalRoot, change, request)), renderAssignmentResult);
    }));

  command('open').action((change: string, options: { projectRoot?: string; assignment?: string; resume?: boolean }) => runOperation(async () => {
    checkName(change);
    const originalRoot = await resolveProjectRoot(options.projectRoot);
    const entry = await openAssignment(originalRoot, change, parseId(options.assignment), !!options.resume);
    emitResult(assignmentResult(options.resume ? 'resumed' : 'opened', entry), renderAssignmentResult);
  }));

  command('import').action((change: string, options: { assignment?: string }) => runOperation(async () => {
    const root = process.cwd();
    await requireActiveChange(change, root);
    await importOpinion(root, changeRoot(root, change), parseId(options.assignment));
  }));

  command('skip-opt').action((change: string, options: { reason?: string }) => runOperation(async () => {
    const root = process.cwd();
    await requireActiveChange(change, root);
    const reason = text.safeParse(options.reason);
    if (!reason.success) invalid('Option `--reason` requires non-blank text.');
    await skipOpt(root, changeRoot(root, change), reason.data);
  }));

  command('changed-files').action((change: string) => runOperation(async () => {
    checkName(change);
    emitResult(await changedFiles(process.cwd(), change), renderChangedFiles);
  }));

  command('status').action((change: string, options: { history?: boolean }) => runOperation(async () => {
    const root = process.cwd();
    await requireActiveChange(change, root);
    emitResult(await qualityStatus(root, changeRoot(root, change), !!options.history), renderQualityStatus);
  }));
}

import { cliLiteral } from '../utils/cli-text.js';
import { isJsonOutput, reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import type { Command } from 'commander';
import { RecordDocumentError } from '../core/record/document.js';
import { RecordWorkspaceError } from '../core/record/workspace.js';
import { validateChangeName } from '../utils/change-utils.js';
import { changeRoot } from '../core/model/paths.js';
import { recordBaseline } from '../core/quality/baseline.js';
import { viaExchange } from '../core/quality/assignments.js';
import { QualityEngineError, readQualityRecord } from '../core/quality/engine.js';
import { importOpinion, skipOpt } from '../core/quality/import.js';
import { invalid, parse, parseId } from '../core/quality/input.js';
import { text } from '../core/quality/command-schema.js';
import { flags, qualityCommands, qualityHelp } from '../core/quality/protocol.js';
import { renderQualityStatus, renderValue } from '../core/quality/render.js';
import { qualityStatus } from '../core/quality/state.js';
import { ensureChangeExchangeIdentity } from '../core/exchange.js';
import { validateChangeExists } from './workflow/shared.js';

/** Supply the result as data in JSON mode, or as labelled lines otherwise. */
export function emitResult<T>(data: T, render: (data: T) => string[]): void {
  if (isJsonOutput()) resultData(data);
  else console.log(render(data).join('\n'));
}

function reportableCode(cause: unknown): string | undefined {
  if (!(cause instanceof Error) || 'syscall' in cause) return undefined;
  const { code } = cause as Error & { code?: unknown };
  return typeof code === 'string' ? code : undefined;
}

/** Failures with a code of their own (quality, Record and filesystem-path errors) are reported; anything else is unexpected and reaches the top level. */
export async function runOperation(handler: () => Promise<void>): Promise<void> {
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

export function registerQualityCommand(program: Command): void {
  const quality = program.command('quality').description('Manage the implementation baseline and imported Review and Optimization results.')
    .option('--no-color', 'Disable color output.');
  for (const name of Object.keys(qualityCommands) as (keyof typeof qualityCommands)[]) {
    const command = quality.command(`${name} <change-name>`).description(qualityCommands[name])
      .option('--no-color', 'Disable color output.').option('--json', 'Output as JSON.')
      .addHelpText('after', () => '\n' + qualityHelp(name));
    if (name === 'baseline') command.option(flags.base, 'Set the implementation baseline to this commit.').option(flags.dirty, 'Include existing uncommitted paths.')
      .option(flags.exchangeRoot, 'Specify the original project root directory when no isolation record exists.');
    if (name === 'status') command.option(flags.history, 'Include the complete Quality record.');
    if (name === 'review' || name === 'opt') command.option(flags.assignment, 'Import the result for this positive assignment number.');
    if (name === 'opt') command.option(flags.skip, 'Record that Optimization did not run.').option(flags.reason, 'Give the reason for `--not-performed`.');
    command.action((change, options) => runOperation(async () => {
      const root = process.cwd();
      await requireActiveChange(change, root);
      const dir = changeRoot(root, change);
      if (name === 'baseline') {
        await readQualityRecord(dir);
        await viaExchange(() => ensureChangeExchangeIdentity(root, change, dir, options.exchangeRoot));
        const baseline = await recordBaseline(root, dir, options.includeDirty, options.base);
        emitResult(baseline, data => [`Baseline for Change ${cliLiteral(change)}`, ...renderValue(data, '  ')]);
      } else if (name === 'status') {
        const status = await qualityStatus(root, dir, !!options.history);
        emitResult(status, renderQualityStatus);
      } else if (name === 'opt' && options.notPerformed) {
        if (options.assignment !== undefined) invalid('Options `--assignment` and `--not-performed` cannot be combined.');
        await skipOpt(root, dir, parse(text, options.reason));
      } else {
        if (options.reason !== undefined) invalid('Option `--reason` requires `--not-performed`.');
        await importOpinion(root, dir, name, parseId(options.assignment));
      }
    }));
  }
}

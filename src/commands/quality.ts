import { reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import type { Command } from 'commander';
import { RecordDocumentError } from '../core/record/document.js';
import { RecordWorkspaceError } from '../core/record/workspace.js';
import { changeRoot } from '../core/model/paths.js';
import { recordBaseline } from '../core/quality/baseline.js';
import { QualityEngineError, readQualityRecord } from '../core/quality/engine.js';
import { importOpinion, skipOpt } from '../core/quality/import.js';
import { invalid, parse, parseId } from '../core/quality/input.js';
import { text } from '../core/quality/command-schema.js';
import { flags, qualityCommands, qualityHelp } from '../core/quality/protocol.js';
import { qualityStatus } from '../core/quality/state.js';
import { ensureChangeExchangeIdentity } from '../core/exchange.js';
import { validateChangeExists } from './workflow/shared.js';

export async function runOperation(handler: () => Promise<void>): Promise<void> {
  try { await handler(); }
  catch (cause) {
    const repair = cause instanceof RecordWorkspaceError || cause instanceof RecordDocumentError ? cause.repair : undefined;
    const error = cause instanceof QualityEngineError ? cause : new QualityEngineError('QUALITY_OPERATION_FAILED', cause instanceof Error ? cause.message : String(cause));
    setExitCode(error.code === 'INVALID_INPUT' ? 2 : 1);
    if (!error.diagnostics.some(issue => issue.code === error.code && issue.message === error.message)) {
      reportDiagnostic({ code: error.code, message: error.message, repair });
    }
    for (const issue of error.diagnostics) reportDiagnostic({ ...issue, repair });
  }
}

export function registerQualityCommand(program: Command): void {
  const quality = program.command('quality').description('Manage the implementation baseline and imported Review and Opt history')
    .option('--no-color', 'Disable color output');
  for (const name of Object.keys(qualityCommands) as (keyof typeof qualityCommands)[]) {
    const command = quality.command(`${name} <change-name>`).description(qualityCommands[name])
      .option('--no-color', 'Disable color output').option('--json', 'Output JSON')
      .addHelpText('after', () => '\n' + qualityHelp(name));
    if (name === 'baseline') command.option(flags.base, 'Implementation starting revision').option(flags.dirty, 'Include existing uncommitted paths')
      .option(flags.exchangeRoot, 'Project root that owns the Exchange when no isolation record exists yet');
    if (name === 'status') command.option(flags.history, 'Include the complete formal record');
    if (name === 'review' || name === 'opt') command.option(flags.assignment, 'Positive assignment number to import');
    if (name === 'opt') command.option(flags.skip, 'Record that Opt did not run').option(flags.reason, 'Required with --not-performed');
    command.action((change, options) => runOperation(async () => {
      const root = process.cwd();
      await validateChangeExists(change, root, { activeOnly: true });
      const dir = changeRoot(root, change);
      if (name === 'baseline') {
        await readQualityRecord(dir);
        await ensureChangeExchangeIdentity(root, change, dir, options.exchangeRoot);
        resultData(await recordBaseline(root, dir, options.includeDirty, options.base));
      }
      else if (name === 'status') resultData(await qualityStatus(root, dir, !!options.history));
      else if (name === 'opt' && options.notPerformed) {
        if (options.assignment !== undefined) invalid('Choose --assignment or --not-performed, not both.');
        await skipOpt(root, dir, parse(text, options.reason));
      } else {
        if (options.reason !== undefined) invalid('--reason requires --not-performed.');
        await importOpinion(root, dir, name, parseId(options.assignment));
      }
    }));
  }
}

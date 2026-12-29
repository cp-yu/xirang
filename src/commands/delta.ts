import { reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import type { Command } from 'commander';
import { WritebackError, writebackExpectedModel } from '../core/expected-model-writeback.js';

export function registerDeltaCommand(program: Command): void {
  program.command('delta').description('Manage Semantic Delta content.')
    .command('writeback <change>')
    .description('Read a complete Expected Semantic Model file as UTF-8 on standard input and write only Element Definition, Section, tags and note edits back to its Semantic Delta source.')
    .requiredOption('--source <path>', 'Select the Semantic Delta source file from the editor projection.')
    .option('--json', 'Output as JSON.')
    .action(async (change: string, options: { source: string; json?: boolean }) => {
      try {
        if (process.stdin.isTTY) throw new WritebackError('INPUT_INVALID', 'Writeback requires the complete Expected Semantic Model source text on standard input.',
          [], 'Pipe the edited source text to `xirang delta writeback <change> --source <path>`.');
        const chunks: Buffer[] = [];
        for await (const chunk of process.stdin) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        const result = await writebackExpectedModel(process.cwd(), change, options.source, Buffer.concat(chunks));
        if (options.json) resultData({ change, ...result });
        else for (const item of result.ignored) console.log(`Ignored ${item.scope} ${cliLiteral(item.name)}: ${item.reason}`);
      } catch (error) {
        setExitCode(1);
        if (error instanceof WritebackError) {
          reportDiagnostic({ code: error.code, message: error.message, suggestion: error.suggestion });
          for (const issue of error.diagnostics) reportDiagnostic({ ...issue, code: issue.code ?? error.code });
        } else {
          reportDiagnostic({ code: 'WRITEBACK_FAILED', message: `Cannot write back edits to ${cliLiteral(options.source)} for Change ${cliLiteral(change)} (${cliLiteral(error instanceof Error ? error.message : String(error))}).` });
        }
      }
    });
}

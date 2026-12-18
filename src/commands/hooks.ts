import { reportDiagnostic, resultData, setExitCode } from '../utils/output.js';
import type { Command } from 'commander';
import { checkExtensions, describeHooks, extensionDiagnostic, HookExtensionError, HookPointError, loadHooks, renderHook, scanHooks } from '../core/hooks/load.js';
import { readProjectConfig } from '../core/project-config.js';
import { hookPoints } from '../core/hooks/registry.js';

function reportProblems(problems: readonly Parameters<typeof extensionDiagnostic>[0][], forHook = false) {
  for (const problem of problems) reportDiagnostic(extensionDiagnostic(problem, forHook));
}

export function registerHooksCommand(program: Command) {
  program.command('extensions').description('Inspect extensions').command('check [extension]')
    .description('Check a built-in extension by name, a project extension by directory, or all enabled extensions')
    .option('--json', 'Output structured check results')
    .action(async (extension: string | undefined, { json }: { json?: boolean }) => {
      const config = extension === undefined ? readProjectConfig(process.cwd(), { requireCompatibleRules: true }) : { extensions: [extension] };
      const { problems, checked } = await checkExtensions(process.cwd(), config);
      reportProblems(problems);
      if (!problems.length && !checked.length) {
        reportDiagnostic({ code: 'NO_EXTENSIONS_ENABLED', level: 'info', message: 'No extensions are enabled.', scope: { kind: 'config-field', ref: 'extensions' } });
      }
      if (json) resultData({ valid: !problems.length, checked });
      if (problems.length) setExitCode(1);
    });
  program.command('hooks').description('List hook points and effective guidance sources')
    .option('--read <point>', 'Read guidance for this point').option('--json', 'Output structured hook data')
    .action(async ({ read, json }: { read?: string; json?: boolean }) => {
      if (read !== undefined) {
        try {
          const hooks = await loadHooks(process.cwd(), read);
          const sections = hooks.sections.get(read) ?? [];
          if (json) resultData({ point: read, delivery: hookPoints.find(p => p.name === read)!.delivery, sections });
          else if (sections.length) console.log(renderHook(sections));
        } catch (error) {
          if (error instanceof HookPointError) {
            reportDiagnostic({ code: error.code, message: error.message, candidates: error.candidates, scope: { kind: 'hook-point', ref: error.point } });
          } else if (error instanceof HookExtensionError) {
            reportProblems(error.problems, true);
          } else throw error;
          setExitCode(1);
        }
        return;
      }
      const config = readProjectConfig(process.cwd(), { requireCompatibleRules: true });
      const scan = await scanHooks(process.cwd(), undefined, config);
      const result = describeHooks(scan);
      reportProblems(scan.problems, true);
      if (json) resultData(result);
      else {
        const rows = [['POINT', 'WHEN', 'CONSUMER', 'DELIVERY', 'ADDITIONS'],
          ...result.points.map(p => [p.point, p.when, p.consumer || '-', p.delivery, p.additions.length ? p.additions.join(', ') : 'none (built-in only)'])];
        const widths = rows[0].map((_, i) => Math.max(...rows.map(row => row[i].length)));
        console.log('Extensions: ' + (result.extensions.join(', ') || 'none'));
        for (const row of rows) console.log(row.map((cell, i) => cell.padEnd(widths[i])).join('  ').trimEnd());
      }
      if (scan.problems.length) setExitCode(1);
    });
}

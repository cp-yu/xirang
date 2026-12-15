import { resultData } from '../utils/output.js';
import type { Command } from 'commander';
import { describeHooks, loadHooks, renderHook } from '../core/hooks/load.js';
export function registerHooksCommand(program: Command) {
  program.command('extensions').description('Inspect extensions').command('check [extension]')
    .description('Check a built-in extension by name, a project extension by directory, or all enabled extensions')
    .option('--json', 'Use JSON diagnostics')
    .action(async (extension?: string) => {
      await loadHooks(process.cwd(), undefined, extension === undefined ? undefined : { extensions: [extension] });
    });
  program.command('hooks').description('List hook points and effective guidance sources')
    .option('--read <point>', 'Read guidance for this point').option('--json', 'List points as JSON')
    .action(async ({ read, json }) => {
      const hooks = await loadHooks(process.cwd(), read);
      if (read !== undefined) {
        const content = renderHook(hooks.sections.get(read) ?? []);
        if (json) resultData(content);
        else if (content) console.log(content);
        return;
      }
      const result = describeHooks(hooks);
      if (json) resultData(result);
      else {
        console.log('Extensions: ' + result.extensions.join(', '));
        for (const p of result.points) console.log([p.name, p.guarantee, p.location, p.sources.join(', ')].join(' | '));
      }
    });
}

import type { Command } from 'commander';
import { describeHooks, loadHooks, renderHook } from '../core/hooks/load.js';
export function registerHooksCommand(program: Command) {
  program.command('extensions').description('Inspect extensions').command('check [extension]')
    .description('Validate an extension by name or directory, or all enabled extensions')
    .option('--json', 'Print validated extensions as JSON')
    .action(async (extension: string | undefined, options: { json?: boolean }) => {
      const { extensions } = await loadHooks(process.cwd(), undefined, extension === undefined ? undefined : { extensions: [extension] });
      console.log(options.json ? JSON.stringify({ extensions }) : 'Validated extensions: ' + (extensions.join(', ') || '(none)'));
    });
  program.command('hooks').description('List hook points and effective guidance sources')
    .option('--read <point>', 'Read guidance for this point').option('--json', 'List points as JSON')
    .action(async ({ read, json }) => {
      const hooks = await loadHooks(process.cwd(), read);
      if (read !== undefined) {
        const content = renderHook(hooks.sections.get(read) ?? []);
        if (content) console.log(content);
        return;
      }
      const result = describeHooks(hooks);
      if (json) console.log(JSON.stringify(result));
      else {
        console.log('Extensions: ' + result.extensions.join(', '));
        for (const p of result.points) console.log([p.name, p.guarantee, p.location, p.sources.join(', ')].join(' | '));
      }
    });
}

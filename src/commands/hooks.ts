import type { Command } from 'commander';
import { describeHooks, loadHooks, renderHook } from '../core/hooks/load.js';
export function registerHooksCommand(program: Command) {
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

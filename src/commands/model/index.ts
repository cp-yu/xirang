import { Command } from 'commander';
import { registerConnections, registerNeighborhood } from './connections.js';
import { registerComparison } from './comparison.js';
import { registerElements } from './elements.js';
import { registerOutline } from './outline.js';
import { registerPlanRemoveCommand } from './plan-remove.js';
import { validateArchitectureCommand } from './validate.js';
import { failureHandled } from './failure.js';
import { resultData, reportIssue, setExitCode } from '../../utils/output.js';

export function registerModelCommand(program: Command): void {
  const model = program.command('model').description('Read, compare, export and check the Semantic Model.');
  registerOutline(model);
  registerElements(model);
  registerConnections(model);
  registerNeighborhood(model);
  registerComparison(model);
  model.command('check')
    .description('Check the current Semantic Model.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async options => {
      const result = await validateArchitectureCommand(process.cwd());
      for (const issue of result.errors) reportIssue({ ...issue, level: 'error' });
      for (const issue of result.warnings) reportIssue({ ...issue, level: 'warning' });
      if (options.json) {
        resultData({
          scope: { model: 'current' },
          valid: result.success,
          counts: { errors: result.errors.length, warnings: result.warnings.length },
        });
      }
      if (!result.success) setExitCode(1);
    }));
  registerPlanRemoveCommand(model);
}

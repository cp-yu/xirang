import { resultData, reportIssue, setExitCode } from '../../utils/output.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { Command, Option } from 'commander';
import { readExpectedModel } from '../expected-model.js';
import { formatArchitectureQueryText, queryArchitecture } from './query.js';
import { validateArchitectureCommand } from './validate.js';
import { registerPlanRemoveCommand } from './plan-remove.js';
import { formatArchitectureSearchText, searchArchitecture } from './search.js';
import { formatArchitectureImpactText, impactArchitecture } from './impact.js';
import {
  formatArchitectureOutlineMarkdown,
  formatArchitectureOutlineText,
  outlineArchitecture,
  type ArchitectureOutlineResult,
} from './outline.js';
import { failureHandled, invalidArgument } from './failure.js';

function outputFormat(options: { json?: boolean; format: string }): string {
  return options.json ? 'json' : options.format;
}

function printOutline(result: ArchitectureOutlineResult, format: string): void {
  if (format === 'json') resultData(result);
  else if (format === 'markdown') console.log(formatArchitectureOutlineMarkdown(result));
  else console.log(formatArchitectureOutlineText(result));
}

export function registerArchCommand(program: Command): void {
  const arch = program.command('arch').description('Query, search, analyze, and check the Semantic Model.');
  arch.command('query <element-ids...>')
    .description('Read Element Declarations and optionally Element Contracts by identity.')
    .option('--contract', 'Include complete Element Contracts for the requested identities.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async (elementIds, options) => {
      const result = await queryArchitecture(process.cwd(), elementIds, {
        contract: options.contract,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureQueryText(result));
    }));
  arch.command('search <query>')
    .description('Search Element identities, Definitions and Section titles.')
    .option('--limit <n>', 'Limit the number of matches returned after sorting.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async (query, options) => {
      const result = await searchArchitecture(process.cwd(), query, {
        limit: options.limit === undefined ? undefined : Number(options.limit),
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureSearchText(result));
    }));
  arch.command('impact <element-ids...>')
    .description('Show how the specified Elements are connected in the Semantic Model.')
    .option('--depth <n>', 'Relationship and descendant depth.', '2')
    .option('--paths', 'Include the full depth-bounded Relationship subgraph and canonical shortest paths.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async (elementIds, options) => {
      const result = await impactArchitecture(process.cwd(), elementIds, {
        depth: Number(options.depth),
        paths: options.paths,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureImpactText(result));
    }));
  arch.command('outline [identity]')
    .description('Show a branch with full Definitions and, when starting at the Project Root, its Contract.')
    .option('--change <name>', 'Read the Expected Semantic Model of an active Change instead of the current Semantic Model.')
    .option('--depth <n>', 'Set the maximum displayed depth from the starting Element.')
    .addOption(new Option('--all', 'Show all levels of the selected branch.').conflicts('depth'))
    .option('--relationships', 'Include all Relationships.')
    .option('--metamodel', 'Include the Metamodel and the Kind of each displayed Element.')
    .addOption(new Option('--format <format>', 'Select `text` or `markdown`.').choices(['text', 'markdown']).default('text'))
    .action(failureHandled(async (identity, options) => {
      if (options.depth !== undefined && !/^\d+$/.test(options.depth)) {
        throw invalidArgument('--depth', `Invalid value ${cliLiteral(options.depth)} for \`--depth\`; expected a non-negative integer.`);
      }
      const root = process.cwd();
      const expected = options.change === undefined ? undefined : await readExpectedModel(root, options.change);
      if (options.change !== undefined && !expected) return setExitCode(1);
      const result = await outlineArchitecture(root, {
        expected: expected && { change: options.change, model: expected.target },
        identity,
        depth: options.depth === undefined ? undefined : Number(options.depth),
        all: options.all,
        relationships: options.relationships,
        metamodel: options.metamodel,
      });
      printOutline(result, outputFormat(options));
    }));
  arch.command('check')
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
  registerPlanRemoveCommand(arch);
}

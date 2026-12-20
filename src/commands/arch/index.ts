import { resultData, reportIssue, setExitCode } from '../../utils/output.js';
import { cliLiteral } from '../../utils/cli-text.js';
import type { Command } from 'commander';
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
import { snapshotArchitecture } from './snapshot.js';
import { failureHandled, invalidArgument } from './failure.js';

const OUTPUT_FORMATS = ['text', 'markdown', 'json'];

function outputFormat(options: { json?: boolean; format: string }): string {
  if (options.json) return 'json';
  if (!OUTPUT_FORMATS.includes(options.format)) {
    throw invalidArgument('--format', `Unsupported format ${cliLiteral(options.format)}; expected one of ${OUTPUT_FORMATS.map(cliLiteral).join(', ')}.`);
  }
  return options.format;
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
    .description('Search Semantic Model Elements and their Contracts.')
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
  arch.command('outline')
    .description('Show the Element hierarchy with optional definitions, Relationships and Metamodel.')
    .option('--definitions', 'Include Element definitions to the depth set in project configuration.')
    .option('--definition-depth <n>', 'Include Element definitions to this hierarchy depth.')
    .option('--relationships', 'Include all Relationships.')
    .option('--metamodel', 'Include all Element Kinds and Relationship Kinds.')
    .option('--format <format>', 'Select `text`, `markdown` or `json`.', 'text')
    .action(failureHandled(async options => {
      const format = outputFormat(options);
      if (options.definitionDepth !== undefined && !/^\d+$/.test(options.definitionDepth)) {
        throw invalidArgument('--definition-depth', `Invalid value ${cliLiteral(options.definitionDepth)} for \`--definition-depth\`; expected a non-negative integer.`);
      }
      const result = await outlineArchitecture(process.cwd(), {
        definitions: options.definitions || options.definitionDepth !== undefined,
        definitionDepth: options.definitionDepth === undefined
          ? undefined
          : Number(options.definitionDepth),
        relationships: options.relationships,
        metamodel: options.metamodel,
      });
      printOutline(result, format);
    }));
  arch.command('snapshot')
    .description('Show the Element hierarchy with definitions, Relationships and the Metamodel, but not Element Contracts.')
    .option('--format <format>', 'Select `text`, `markdown` or `json`.', 'text')
    .action(failureHandled(async options => {
      const format = outputFormat(options);
      printOutline(await snapshotArchitecture(process.cwd()), format);
    }));
  arch.command('check')
    .description('Check the current Semantic Model or the Expected Semantic Model of an active Change.')
    .option('--change <name>', 'Check the Expected Semantic Model of the named active Change.')
    .option('--json', 'Output as JSON.')
    .action(failureHandled(async options => {
      const result = await validateArchitectureCommand(process.cwd(), { change: options.change });
      for (const issue of result.errors) reportIssue({ ...issue, level: 'error' });
      for (const issue of result.warnings) reportIssue({ ...issue, level: 'warning' });
      if (options.json) {
        resultData({
          scope: options.change !== undefined ? { model: 'expected', change: options.change } : { model: 'current' },
          valid: result.success,
          counts: { errors: result.errors.length, warnings: result.warnings.length },
        });
      }
      if (!result.success) setExitCode(1);
    }));
  registerPlanRemoveCommand(arch);
}

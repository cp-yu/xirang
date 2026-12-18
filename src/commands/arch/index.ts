import { resultData, reportIssue, setExitCode } from '../../utils/output.js';
import path from 'node:path';
import type { Command } from 'commander';
import { formatArchitectureQueryText, queryArchitecture } from './query.js';
import { validateArchitectureCommand } from './validate.js';
import { exportArchitecture, type ExportFormat } from './export.js';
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
    throw invalidArgument('--format', `Unknown format: ${options.format}. Allowed choices are text, markdown, json.`);
  }
  return options.format;
}

function printOutline(result: ArchitectureOutlineResult, format: string): void {
  if (format === 'json') resultData(result);
  else if (format === 'markdown') console.log(formatArchitectureOutlineMarkdown(result));
  else console.log(formatArchitectureOutlineText(result));
}

export function registerArchCommand(program: Command): void {
  const arch = program.command('arch').description('Query, search, analyze, validate, and export the Semantic Model');
  arch.command('query <element-ids...>')
    .description('Read complete Declarations and optional Contracts for explicit Element identities')
    .option('--contract', 'Inline complete Element Contracts for the requested identities')
    .option('--json', 'Output canonical JSON')
    .action(failureHandled(async (elementIds, options) => {
      const result = await queryArchitecture(process.cwd(), elementIds, {
        contract: options.contract,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureQueryText(result));
    }));
  arch.command('search <query>')
    .description('Search Semantic Model Elements and their Contracts')
    .option('--limit <n>', 'Maximum matches returned after stable sorting')
    .option('--json', 'Output canonical JSON')
    .action(failureHandled(async (query, options) => {
      const result = await searchArchitecture(process.cwd(), query, {
        limit: options.limit === undefined ? undefined : Number(options.limit),
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureSearchText(result));
    }));
  arch.command('impact <element-ids...>')
    .description('Project Semantic Model context around focus Elements')
    .option('--depth <n>', 'Relationship and descendant depth', '2')
    .option('--paths', 'Include the full depth-bounded Relationship subgraph and canonical shortest paths')
    .option('--json', 'Output canonical JSON')
    .action(failureHandled(async (elementIds, options) => {
      const result = await impactArchitecture(process.cwd(), elementIds, {
        depth: Number(options.depth),
        paths: options.paths,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureImpactText(result));
    }));
  arch.command('outline')
    .description('Project complete Element hierarchy with explicitly selected semantic expansions')
    .option('--definitions', 'Load Element Definitions according to project configuration')
    .option('--definition-depth <n>', 'Select Definitions and limit loading to this hierarchy depth')
    .option('--relationships', 'Include all persisted Relationships')
    .option('--metamodel', 'Include all Element and Relationship Kind declarations')
    .option('--format <format>', 'text, markdown, or json', 'text')
    .action(failureHandled(async options => {
      const format = outputFormat(options);
      if (options.definitionDepth !== undefined && !/^\d+$/.test(options.definitionDepth)) {
        throw invalidArgument('--definition-depth', 'Definition depth must be a non-negative integer');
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
    .description('Outline with every Definition, Relationship and the Metamodel (no Contracts)')
    .option('--format <format>', 'text, markdown, or json', 'text')
    .action(failureHandled(async options => {
      const format = outputFormat(options);
      printOutline(await snapshotArchitecture(process.cwd()), format);
    }));
  arch.command('validate')
    .description('Validate .xirang/model/, or the Expected Semantic Model of an active change')
    .option('--change <name>', 'Validate the Expected Semantic Model of an active change')
    .option('--json', 'Output canonical JSON')
    .action(failureHandled(async options => {
      const result = await validateArchitectureCommand(process.cwd(), { change: options.change });
      for (const issue of result.errors) reportIssue({ ...issue, level: 'error' });
      for (const issue of result.warnings) reportIssue({ ...issue, level: 'warning' });
      if (options.json) {
        resultData({
          scope: options.change !== undefined ? { model: 'expected', change: options.change } : { model: 'formal' },
          valid: result.success,
          counts: { errors: result.errors.length, warnings: result.warnings.length },
        });
      }
      if (!result.success) setExitCode(1);
    }));
  arch.command('export')
    .description('Generate LikeC4 artifacts and export them as images')
    .option('--format <format>', 'png, svg, or pdf', 'png')
    .option('--output <dir>', 'output directory', 'docs/architecture')
    .action(async options => {
      const output = path.resolve(options.output);
      await exportArchitecture(process.cwd(), { format: options.format as ExportFormat, output });
      if (options.json) resultData({ output });
      else console.log(output);
    });
  registerPlanRemoveCommand(arch);
}

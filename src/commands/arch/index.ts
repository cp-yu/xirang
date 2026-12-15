import { diagnostic, reportIssue, resultData, setExitCode } from '../../utils/output.js';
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
} from './outline.js';
import {
  formatArchitectureSnapshotMarkdown,
  formatArchitectureSnapshotText,
  snapshotArchitecture,
  treeToSnapshotJson,
} from './snapshot.js';

export function registerArchCommand(program: Command): void {
  const arch = program.command('arch').description('Query, search, analyze, validate, and export the Semantic Model');
  arch.command('query <element-ids...>')
    .description('Read complete Declarations and optional Contracts for explicit Element identities')
    .option('--contract', 'Inline complete Element Contracts for the requested identities')
    .option('--json', 'Output canonical JSON')
    .action(async (elementIds, options) => {
      const result = await queryArchitecture(process.cwd(), elementIds, {
        contract: options.contract,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureQueryText(result));
    });
  arch.command('search <query>')
    .description('Search Semantic Model Elements and their Contracts')
    .option('--limit <n>', 'Maximum matches returned after stable sorting')
    .option('--json', 'Output canonical JSON')
    .action(async (query, options) => {
      const result = await searchArchitecture(process.cwd(), query, {
        limit: options.limit === undefined ? undefined : Number(options.limit),
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureSearchText(result));
    });
  arch.command('impact <element-ids...>')
    .description('Project Semantic Model context around focus Elements')
    .option('--depth <n>', 'Relationship and descendant depth', '2')
    .option('--paths', 'Include the full depth-bounded Relationship subgraph and canonical shortest paths')
    .option('--json', 'Output canonical JSON')
    .action(async (elementIds, options) => {
      const result = await impactArchitecture(process.cwd(), elementIds, {
        depth: Number(options.depth),
        paths: options.paths,
      });
      if (options.json) resultData(result);
      else console.log(formatArchitectureImpactText(result));
    });
  arch.command('outline')
    .description('Project complete Element hierarchy with explicitly selected semantic expansions')
    .option('--definitions', 'Load Element Definitions according to project configuration')
    .option('--definition-depth <n>', 'Select Definitions and limit loading to this hierarchy depth')
    .option('--relationships', 'Include all persisted Relationships')
    .option('--metamodel', 'Include all Element and Relationship Kind declarations')
    .option('--format <format>', 'text, markdown, or json', 'text')
    .action(async options => {
      if (options.json) options.format = 'json';
      if (!['text', 'markdown', 'json'].includes(options.format)) {
        diagnostic(`Unknown format: ${options.format}. Allowed choices are text, markdown, json.`);
        setExitCode(1);
        return;
      }
      if (options.definitionDepth !== undefined && !/^\d+$/.test(options.definitionDepth)) {
        diagnostic('Definition depth must be a non-negative integer');
        setExitCode(1);
        return;
      }
      const result = await outlineArchitecture(process.cwd(), {
        definitions: options.definitions || options.definitionDepth !== undefined,
        definitionDepth: options.definitionDepth === undefined
          ? undefined
          : Number(options.definitionDepth),
        relationships: options.relationships,
        metamodel: options.metamodel,
      });
      if (options.format === 'json') {
        resultData(result);
      } else if (options.format === 'markdown') {
        console.log(formatArchitectureOutlineMarkdown(result));
      } else {
        console.log(formatArchitectureOutlineText(result));
      }
    });
  arch.command('snapshot')
    .description('Project the complete Semantic Model skeleton (Declarations, Relationships, Metamodel) without Contracts')
    .option('--format <format>', 'text, markdown, or json', 'text')
    .action(async options => {
      if (options.json) options.format = 'json';
      if (!['text', 'markdown', 'json'].includes(options.format)) {
        diagnostic(`Unknown format: ${options.format}. Allowed choices are text, markdown, json.`);
        setExitCode(1);
        return;
      }
      const result = await snapshotArchitecture(process.cwd());
      if (options.format === 'json') {
        resultData(treeToSnapshotJson(result));
      } else if (options.format === 'markdown') {
        console.log(formatArchitectureSnapshotMarkdown(result));
      } else {
        console.log(formatArchitectureSnapshotText(result));
      }
    });
  arch.command('validate')
    .description('Validate .xirang/model/, or the Expected Semantic Model of an active change')
    .option('--change <name>', 'Validate the Expected Semantic Model of an active change')
    .option('--json', 'Output canonical JSON')
    .action(async options => {
      const result = await validateArchitectureCommand(process.cwd(), { change: options.change });
      for (const issue of result.errors) reportIssue({ path: '', ...issue, level: 'error' });
      for (const issue of result.warnings) reportIssue({ path: '', ...issue, level: 'warning' });
      if (!result.success) setExitCode(1);
    });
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

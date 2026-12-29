import path from 'node:path';
import type { Command } from 'commander';
import { readModel, sourceLine } from './reader.js';
import { exportFailureReason, exportSemanticModel } from '../../core/model/export.js';
import { reportDiagnostic, resultData, setExitCode } from '../../utils/output.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { diffArrays } from 'diff';
import { stringify } from 'yaml';
import { readExpectedModel } from '../expected-model.js';
import {
  CHANGE_LEGEND, changeCounts, changeObjects, changeObjectsWithDetails, operationMark, renderChangeIndex, renderCounts,
  type ChangeObject,
} from '../../core/change-diff-renderer.js';
import { type SemanticModel } from '../../core/model/types.js';
import { nearestMatches } from '../../utils/match.js';

type Unchanged = { entity: string; identity: string; operation: 'UNCHANGED' };

class SelectionError extends Error {
  constructor(readonly code: 'IDENTITY_AMBIGUOUS' | 'IDENTITY_UNKNOWN', message: string, readonly candidates: string[]) {
    super(message);
  }
}


function catalog(model: SemanticModel) {
  return [
    ...model.elements.map(({ declaration }) => `element:${declaration.identity}`),
    ...model.relationshipKinds.map(kind => `relationship-kind:${kind.identity}`),
  ];
}

function select(identities: string[], base: SemanticModel, target: SemanticModel): string[] {
  const keys = new Set([...catalog(base), ...catalog(target)]);
  return identities.map(id => {
    const matches = [...keys].filter(key => key === id || key.slice(key.indexOf(':') + 1) === id);
    if (matches.length === 1) return matches[0];
    if (matches.length) {
      throw new SelectionError('IDENTITY_AMBIGUOUS', `Identity ${cliLiteral(id)} matches more than one semantic object.`, matches.sort());
    }
    const known = [...new Set([...keys].map(key => key.slice(key.indexOf(':') + 1)))];
    throw new SelectionError('IDENTITY_UNKNOWN', `Unknown identity ${cliLiteral(id)} in the current or Expected Semantic Model.`, nearestMatches(id, known));
  });
}

/** Bound context by unchanged lines, coalescing nearby edits. */
function textDiff(before: string | undefined, after: string | undefined, indent = ''): string[] {
  const chunks = diffArrays(before?.split('\n') ?? [], after?.split('\n') ?? []);
  return chunks.flatMap(({ added, removed, value }, index) => {
    const prefix = added ? '+' : removed ? '-' : ' ';
    const lines = value.map(line => prefix + indent + line);
    if (added || removed) return lines;
    const leading = index > 0 ? 3 : 0;
    const trailing = index + 1 < chunks.length ? 3 : 0;
    if (lines.length <= leading + trailing) return lines;
    return [...lines.slice(0, leading), '...', ...(trailing ? lines.slice(-trailing) : [])];
  });
}

function fieldText(value: unknown): string | undefined {
  if (value === null) return '(none)';
  if (value === undefined || typeof value === 'string') return value;
  return stringify(value, { lineWidth: 0, aliasDuplicateObjects: false }).replace(/\n$/, '');
}

function fieldDiff(field: string, before: unknown, after: unknown): string[] {
  const previous = fieldText(before);
  const current = fieldText(after);
  // Multiline strings and nonempty collections share a single label, outside the line comparison.
  const block = [before, after].some(value => typeof value === 'string' ? value.includes('\n')
    : value !== null && typeof value === 'object' && Object.keys(value).length > 0);
  if (block) {
    const prefix = previous === undefined ? '+' : current === undefined ? '-' : '';
    return [`${prefix}${field}:`, ...textDiff(previous, current, '  ')];
  }
  return textDiff(previous === undefined ? undefined : `${field}: ${previous}`, current === undefined ? undefined : `${field}: ${current}`);
}

function renderObject(object: ChangeObject | Unchanged, summary: boolean): string[] {
  if (object.operation === 'UNCHANGED') return [`= ${object.entity} ${object.identity} (unchanged)`];
  if (summary || object.entity === 'relationship') return renderChangeIndex([object]);
  const lines = [`## ${operationMark(object.operation)} ${object.entity} ${object.identity}`];
  const { before, after } = object.change;
  const fields = object.entity === 'element' ? object.change.declaration : object.change.fields;
  for (const field of fields) lines.push(...fieldDiff(field, before?.[field], after?.[field]));
  if (object.entity === 'element') {
    for (const section of object.change.sections) {
      lines.push('', `### ${operationMark(section.operation)} ${section.title}`, ...textDiff(section.before, section.after));
    }
  }
  return lines;
}

async function showDiff(identities: string[], { change, summary, json }: { change: string; summary?: boolean; json?: boolean }) {
  const expected = await readExpectedModel(process.cwd(), change);
  if (!expected) return setExitCode(1);
  const { base, target, diff } = expected;
  const all = summary ? changeObjects(diff) : changeObjectsWithDetails(diff);
  const byKey = new Map<string, ChangeObject>(all.flatMap(item => item.entity === 'relationship' ? [] : [[`${item.entity}:${item.identity}`, item] as const]));
  let objects: (ChangeObject | Unchanged)[] = all;
  if (identities.length) {
    try {
      objects = [...new Set(select(identities, base, target))].map(key => {
        const [entity, identity] = key.split(':');
        return byKey.get(key) ?? { entity, identity, operation: 'UNCHANGED' as const };
      });
    } catch (error) {
      if (!(error instanceof SelectionError)) throw error;
      reportDiagnostic({ code: error.code, message: error.message, candidates: error.candidates,
        suggestion: error.code === 'IDENTITY_AMBIGUOUS' ? `Use a qualified identity: ${error.candidates.map(cliLiteral).join(', ')}.`
          : error.candidates.length ? `Did you mean: ${error.candidates.map(cliLiteral).join(', ')}?` : undefined });
      return setExitCode(1);
    }
  }
  const hosts = new Map(target.elements.map(element => [element.declaration.identity, element.sections]));
  const original = new Map(base.elements.map(element => [element.declaration.identity, element.sections]));
  for (const item of objects) {
    if (summary || item.operation === 'UNCHANGED' || item.entity !== 'element') continue;
    const order = new Map<string, number>();
    for (const section of [...hosts.get(item.identity) ?? [], ...original.get(item.identity) ?? []]) {
      if (!order.has(section.name)) order.set(section.name, order.size);
    }
    item.change.sections.sort((a, b) => order.get(a.title)! - order.get(b.title)!);
  }
  const counts = changeCounts(objects.filter((o): o is ChangeObject => o.operation !== 'UNCHANGED'));
  if (json) resultData({ change, counts, objects });
  else console.log([
    `Model diff — ${change} (${summary ? CHANGE_LEGEND : '+ added, ~ modified, - removed'}; = unchanged)`,
    renderCounts(counts), ...(counts.objects ? [] : ['No changes.']),
    ...objects.flatMap(item => renderObject(item, !!summary)),
  ].join('\n'));
}

export function registerComparison(group: Command): void {
  group.command('show-diff [identities...]')
    .description('Compare current and expected content. Select Elements or Relationship Kinds by identity; qualify ambiguous names with element: or relationship-kind:.')
    .requiredOption('--change <name>', 'Active Change to compare.')
    .option('--summary', 'Only changed fields, Section titles, operations, parent changes, triples and counts; omit bodies.')
    .option('--json', 'Include full before/after values for changed content unless --summary is set.')
    .action(showDiff);
  group.command('export-snapshot <directory>')
    .description('Write a complete model to a new or empty directory outside this project. Does not overwrite files.')
    .option('--change <name>', 'Export the Expected Semantic Model of an active Change instead of the current model.')
    .option('--json', 'Output as JSON.')
    .action(async (destination, options) => {
      const root = process.cwd();
      const selected = await readModel(root, options.change);
      if (!selected) return setExitCode(1);
      const directory = path.resolve(root, destination);
      try {
        exportSemanticModel(root, directory, selected.model);
      } catch (error) {
        reportDiagnostic({ code: 'MODEL_EXPORT_FAILED', path: directory,
          message: `Cannot export the Semantic Model to ${cliLiteral(directory)}: ${exportFailureReason(error, directory)}.` });
        return setExitCode(1);
      }
      if (options.json) resultData({ source: selected.source, directory });
      else console.log(`${sourceLine(selected.source)}\ndirectory: ${directory}`);
    });
}

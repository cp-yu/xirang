import { Command, Option } from 'commander';
import type { Relationship, SemanticModel } from '../../core/model/types.js';
import { elementReferences, referenceLocation } from '../../core/model/element-references.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { requireElementIdentities } from './element-lookup.js';
import { invalidArgument } from './failure.js';
import { numberOption, query } from './reader.js';

type Direction = 'in' | 'out' | 'both';
type Link = { source: string; target: string };
type Reference = ReturnType<typeof elementReferences>[number];

function kinds(command: Command): Command {
  return command.option('--relationship-kind <identity>', 'Use only this Relationship Kind. Repeat to allow any listed Kind.',
    (value: string, previous: string[]) => [...previous, value], [] as string[]);
}

function direct(command: Command): Command {
  return command.option('--element <identity>', 'Only connections involving this Element.')
    .addOption(new Option('--direction <direction>', 'Direction relative to --element (default: both); requires --element.').choices(['in', 'out', 'both']));
}

function incident(model: SemanticModel, element?: string, direction?: Direction) {
  if (element === undefined && direction !== undefined) throw invalidArgument('--direction', 'Specify --element with --direction.');
  if (element !== undefined) requireElementIdentities([model], [element]);
  return (link: Link) => element === undefined || (direction !== 'in' && link.source === element) || (direction !== 'out' && link.target === element);
}

function relationships(model: SemanticModel, names: string[]) {
  const selected = new Set(names);
  for (const name of selected) {
    if (!model.relationshipKinds.some(kind => kind.identity === name)) {
      throw invalidArgument('--relationship-kind', `Unknown Relationship Kind ${cliLiteral(name)}. See \`xirang model list-relationship-kinds\`.`);
    }
  }
  return model.relationships.filter(r => !selected.size || selected.has(r.kind)).sort((a, b) =>
    compareCodePoints(a.source, b.source) || compareCodePoints(a.kind, b.kind) || compareCodePoints(a.target, b.target));
}

function relationshipLine(r: Relationship) { return `${r.source} --${r.kind}--> ${r.target}`; }
function referenceLine(r: Reference) { return `${r.source} [${referenceLocation(r.section)}] -> ${r.target}`; }

export function registerConnections(group: Command): void {
  query(kinds(direct(group.command('list-relationships').description('List directed Relationship triples, optionally by participant and Kind.'))),
    (model, _, options) => ({ relationships: relationships(model, options.relationshipKind).filter(incident(model, options.element, options.direction)) }),
    data => [`Relationships: ${data.relationships.length}`, ...data.relationships.map(relationshipLine)].join('\n'));
  query(direct(group.command('list-references').description('List direct Element references by Definition or Section, once per location and target.')),
    (model, _, options) => ({ references: elementReferences(model).filter(incident(model, options.element, options.direction)) }),
    data => [`References: ${data.references.length}`, ...data.references.map(referenceLine)].join('\n'));
  query(group.command('list-relationship-kinds').description('List all Relationship Kind definitions, including those with no instances.'),
    model => ({ relationshipKinds: [...model.relationshipKinds].sort((a, b) => compareCodePoints(a.identity, b.identity)) }),
    data => [`Relationship Kinds: ${data.relationshipKinds.length}`, ...data.relationshipKinds.map(k => `${k.identity}: ${k.definition}`)].join('\n'));
}

export function registerNeighborhood(group: Command): void {
  const command = kinds(group.command('show-neighborhood <identities...>')
    .description('List nearest-start distances and all selected connections between reached Elements, including neighbors of each other.')
    .addOption(new Option('--edges <type>', 'Connection types; both allows mixed traversal.').choices(['relationships', 'references', 'both']).default('relationships'))
    .addOption(new Option('--traversal-direction <direction>', 'Restrict each traversal step, not the returned connections.').choices(['in', 'out', 'both']).default('both'))
    .option('--max-hops <n>', 'Non-negative hop limit; zero keeps only the starting Elements.', '1'));
  query(command, (model, ids, options) => {
    const starts = [...new Set(ids)].sort(compareCodePoints);
    requireElementIdentities([model], starts);
    const { edges, traversalDirection } = options;
    const maxHops = numberOption('--max-hops', options.maxHops);
    const relationshipKinds = [...new Set<string>(options.relationshipKind)].sort(compareCodePoints);
    if (edges === 'references' && relationshipKinds.length) throw invalidArgument('--relationship-kind', 'Cannot restrict Relationship Kinds with --edges references.');
    const relations = edges === 'references' ? [] : relationships(model, relationshipKinds);
    const refs = edges === 'relationships' ? [] : elementReferences(model);
    const adjacency = new Map<string, Set<string>>();
    function connect(from: string, to: string) {
      const neighbors = adjacency.get(from) ?? new Set<string>();
      neighbors.add(to);
      adjacency.set(from, neighbors);
    }
    for (const { source, target } of [...relations, ...refs]) {
      if (traversalDirection !== 'in') connect(source, target);
      if (traversalDirection !== 'out') connect(target, source);
    }
    // Map iteration visits appended keys in insertion order: a multi-source BFS queue.
    const distances = new Map(starts.map(id => [id, 0]));
    for (const [id, distance] of distances) {
      if (distance === maxHops) break;
      for (const next of adjacency.get(id) ?? []) if (!distances.has(next)) distances.set(next, distance + 1);
    }
    const inside = (link: Link) => distances.has(link.source) && distances.has(link.target);
    const subgraph = relations.filter(inside);
    const counts = new Map<string, number>();
    for (const { kind } of subgraph) counts.set(kind, (counts.get(kind) ?? 0) + 1);
    return {
      starts, selection: { edges, traversalDirection, maxHops, relationshipKinds },
      elements: [...distances].sort(([a], [b]) => compareCodePoints(a, b)).map(([identity, distance]) => ({ identity, distance })),
      relationships: subgraph, references: refs.filter(inside),
      counts: { relationships: subgraph.length, byKind: Object.fromEntries([...counts].sort(([a], [b]) => compareCodePoints(a, b))) },
    };
  }, ({ starts, selection, counts, elements, relationships, references }) => [
    'Adjacency does not imply required changes or verification.',
    `Starts: ${starts.join(', ')}; edges: ${selection.edges}; traversal: ${selection.traversalDirection}; max hops: ${selection.maxHops}; kinds: ${selection.relationshipKinds.join(', ') || 'all'}`,
    ...elements.map(e => `${e.identity} distance=${e.distance}`),
    `Relationships: ${counts.relationships} ${JSON.stringify(counts.byKind)}`, ...relationships.map(relationshipLine),
    `References: ${references.length}`, ...references.map(referenceLine),
  ].join('\n'));
}

import { cliLiteral } from '../../utils/cli-text.js';
import { elementReferences } from '../../core/model/element-references.js';
import type { Relationship } from '../../core/model/types.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { requireElementIdentities } from './element-lookup.js';
import { invalidArgument } from './failure.js';
import { readValidArchitecture } from './reader.js';

export interface ArchitectureImpactOptions {
  depth?: number;
  paths?: boolean;
}

export interface ArchitectureRelationPathStep extends Relationship {
  traversal: 'incoming' | 'outgoing';
}

export interface ArchitectureRelationPath {
  focus: string;
  related: string;
  steps: ArchitectureRelationPathStep[];
}

export interface ArchitectureContainment {
  focus: string;
  /** From the parent up to the Project Root. */
  ancestors: string[];
  descendants: Array<{ identity: string; level: number }>;
}

export interface ArchitectureReference {
  target: string;
  source: string;
  at: { in: 'definition' } | { in: 'section'; title: string };
}

export interface ArchitectureImpactResult {
  focus: string[];
  scope: { relationHops: number; descendantLevels: number; ancestors: 'all' };
  containment: ArchitectureContainment[];
  relationships: {
    /** The induced subgraph on focus and relationship-reachable Elements, not containment. */
    counts: { basis: 'both-endpoints-in-focus-or-related'; edges: number; kinds: Array<{ kind: string; count: number }> };
    related: Array<{ identity: string; hops: number }>;
    edges?: Relationship[];
    paths?: ArchitectureRelationPath[];
  };
  referencedBy: ArchitectureReference[];
}

function relationKey(relation: Relationship): string {
  return [relation.source, relation.kind, relation.target].join('\u0000');
}

function compareRelations(left: Relationship, right: Relationship): number {
  return compareCodePoints(relationKey(left), relationKey(right));
}

function pathKey(steps: ArchitectureRelationPathStep[]): string {
  return steps.map(step => relationKey(step)).join('\u0001');
}

function canonicalPaths(
  focus: string,
  depth: number,
  adjacency: Map<string, Relationship[]>,
): Map<string, ArchitectureRelationPathStep[]> {
  const paths = new Map<string, ArchitectureRelationPathStep[]>([[focus, []]]);
  let frontier = new Map<string, ArchitectureRelationPathStep[]>([[focus, []]]);

  for (let currentDepth = 1; currentDepth <= depth; currentDepth += 1) {
    const candidates = new Map<string, ArchitectureRelationPathStep[]>();
    for (const [current, currentPath] of frontier) {
      for (const relation of adjacency.get(current) ?? []) {
        const outgoing = relation.source === current;
        const adjacent = outgoing ? relation.target : relation.source;
        if (paths.has(adjacent)) continue;
        const candidate = [
          ...currentPath,
          { ...relation, traversal: outgoing ? 'outgoing' as const : 'incoming' as const },
        ];
        const existing = candidates.get(adjacent);
        if (!existing || compareCodePoints(pathKey(candidate), pathKey(existing)) < 0) {
          candidates.set(adjacent, candidate);
        }
      }
    }
    if (candidates.size === 0) break;
    for (const [elementId, steps] of candidates) paths.set(elementId, steps);
    frontier = candidates;
  }

  return paths;
}

export async function impactArchitecture(
  projectRoot: string,
  focusElementIds: string[],
  options: ArchitectureImpactOptions = {},
): Promise<ArchitectureImpactResult> {
  const depth = options.depth ?? 2;
  if (!Number.isInteger(depth) || depth < 0) {
    throw invalidArgument('--depth', 'Option `--depth` requires a non-negative integer.');
  }
  if (focusElementIds.length === 0) {
    throw invalidArgument('element-ids', 'At least one focus Element is required.');
  }

  const model = await readValidArchitecture(projectRoot);
  const kinds = new Map(model.elementKinds.map(kind => [kind.identity, kind]));
  const elementById = new Map(
    model.elements.map(element => [element.declaration.identity, element.declaration]),
  );
  const childrenOf = new Map<string, string[]>();
  for (const element of model.elements) {
    const parent = element.declaration.parent;
    if (parent === null) continue;
    const children = childrenOf.get(parent);
    if (children) children.push(element.declaration.identity);
    else childrenOf.set(parent, [element.declaration.identity]);
  }
  for (const children of childrenOf.values()) children.sort(compareCodePoints);

  const focus = [...new Set(focusElementIds)].sort(compareCodePoints);
  requireElementIdentities([model], focus);
  const focusSet = new Set(focus);

  const referencedBy: ArchitectureReference[] = [];
  const seenReferences = new Set<string>();
  for (const { target, source, section } of elementReferences(model)) {
    if (!focusSet.has(target)) continue;
    const key = [target, source, section ?? ''].join('\u0000');
    if (seenReferences.has(key)) continue;
    seenReferences.add(key);
    referencedBy.push({
      target,
      source,
      at: section === undefined ? { in: 'definition' } : { in: 'section', title: section },
    });
  }

  const roots = model.elements
    .map(element => element.declaration)
    .filter(element => kinds.get(element.kind)?.root === true);
  if (roots.length !== 1) {
    throw new Error(`Semantic Model must contain exactly one Project Root; found ${roots.length}.`);
  }

  const uniqueRelations = [...new Map(
    model.relationships.map(relation => [relationKey(relation), relation]),
  ).values()].sort(compareRelations);
  for (const relation of uniqueRelations) {
    if (!elementById.has(relation.source)) {
      throw new Error(`Unknown Relationship source ${cliLiteral(relation.source)}.`);
    }
    if (!elementById.has(relation.target)) {
      throw new Error(`Unknown Relationship target ${cliLiteral(relation.target)}.`);
    }
  }

  const adjacency = new Map<string, Relationship[]>();
  for (const relation of uniqueRelations) {
    for (const endpoint of new Set([relation.source, relation.target])) {
      const relations = adjacency.get(endpoint);
      if (relations) relations.push(relation);
      else adjacency.set(endpoint, [relation]);
    }
  }
  // Every adjacency list is an ordered subsequence of globally sorted uniqueRelations.

  // Relationship hops from the nearest focus; containment never consumes a hop.
  const hopsByElement = new Map<string, number>(focus.map(identity => [identity, 0]));
  let hopFrontier = focus;
  for (let hops = 1; hops <= depth; hops += 1) {
    const next = new Set<string>();
    for (const current of hopFrontier) {
      for (const relation of adjacency.get(current) ?? []) {
        const adjacent = relation.source === current ? relation.target : relation.source;
        if (!hopsByElement.has(adjacent)) next.add(adjacent);
      }
    }
    if (next.size === 0) break;
    for (const identity of next) hopsByElement.set(identity, hops);
    hopFrontier = [...next];
  }

  const related = [...hopsByElement]
    .filter(([identity]) => !focusSet.has(identity))
    .map(([identity, hops]) => ({ identity, hops }))
    .sort((left, right) => compareCodePoints(left.identity, right.identity));
  const edges = uniqueRelations.filter(
    relation => hopsByElement.has(relation.source) && hopsByElement.has(relation.target),
  );
  const countsByKind = new Map<string, number>();
  for (const relation of edges) countsByKind.set(relation.kind, (countsByKind.get(relation.kind) ?? 0) + 1);

  const paths: ArchitectureRelationPath[] = [];
  if (options.paths) {
    for (const focusId of focus) {
      for (const [relatedId, steps] of canonicalPaths(focusId, depth, adjacency)) {
        if (relatedId !== focusId) paths.push({ focus: focusId, related: relatedId, steps });
      }
    }
    paths.sort((left, right) => compareCodePoints(left.focus, right.focus)
      || compareCodePoints(left.related, right.related));
  }

  const containment: ArchitectureContainment[] = focus.map(focusId => {
    const ancestors: string[] = [];
    let current = elementById.get(focusId)!;
    const seenAncestors = new Set([focusId]);
    while (current.parent !== null) {
      const parent = elementById.get(current.parent);
      if (!parent) throw new Error(`Unknown parent Element ${cliLiteral(current.parent)}.`);
      if (seenAncestors.has(parent.identity)) {
        throw new Error(`The Element hierarchy contains a cycle at ${cliLiteral(parent.identity)}.`);
      }
      seenAncestors.add(parent.identity);
      ancestors.push(parent.identity);
      current = parent;
    }
    if (current.identity !== roots[0].identity) {
      throw new Error(`The ancestor chain of focus Element ${cliLiteral(focusId)} does not reach the Project Root.`);
    }

    const descendants: ArchitectureContainment['descendants'] = [];
    let frontier = [focusId];
    const seenDescendants = new Set([focusId]);
    for (let level = 1; level <= depth; level += 1) {
      const next = frontier
        .flatMap(identity => childrenOf.get(identity) ?? [])
        .filter(identity => {
          if (seenDescendants.has(identity)) return false;
          seenDescendants.add(identity);
          return true;
        })
        .sort(compareCodePoints);
      if (next.length === 0) break;
      for (const identity of next) descendants.push({ identity, level });
      frontier = next;
    }
    return { focus: focusId, ancestors, descendants };
  });

  return {
    focus,
    scope: { relationHops: depth, descendantLevels: depth, ancestors: 'all' },
    containment,
    relationships: {
      counts: {
        basis: 'both-endpoints-in-focus-or-related',
        edges: edges.length,
        kinds: [...countsByKind]
          .sort(([left], [right]) => compareCodePoints(left, right))
          .map(([kind, count]) => ({ kind, count })),
      },
      related,
      ...(options.paths ? { edges, paths } : {}),
    },
    referencedBy,
  };
}

function locationLabel(at: ArchitectureReference['at']): string {
  return at.in === 'definition' ? 'Definition' : `Section: ${at.title}`;
}

/** Writes the arrow in the Relationship's real direction, whichever way the walk crossed it. */
function stepText(step: ArchitectureRelationPathStep): string {
  return step.traversal === 'outgoing'
    ? `--${step.kind}--> ${step.target}`
    : `<--${step.kind}-- ${step.source}`;
}

export function formatArchitectureImpactText(result: ArchitectureImpactResult): string {
  const { relationHops, descendantLevels } = result.scope;
  const lines = [
    `impact ${result.focus.join(', ')}   scope: relation hops=${relationHops}, descendant levels=${descendantLevels}, ancestors=all`,
    'note: adjacency only — not a must-change / must-verify conclusion',
    '',
    'containment (hierarchy, not relationships):',
  ];
  for (const item of result.containment) {
    lines.push(
      `  ${item.focus}`,
      `    ancestors: ${item.ancestors.length > 0 ? item.ancestors.join(' > ') : '(none)'}`,
      `    descendants: ${item.descendants.length > 0
        ? item.descendants.map(descendant => `${descendant.identity} (level ${descendant.level})`).join(', ')
        : '(none)'}`,
    );
  }

  const { counts, related, edges, paths } = result.relationships;
  lines.push(
    '',
    `relationships (both endpoints in focus or related Elements within ${relationHops} hops; containment alone does not count):`,
    `  edges: ${counts.edges}${counts.kinds.length > 0 ? ` (${counts.kinds.map(item => `${item.kind} ${item.count}`).join(', ')})` : ''}`,
    `  related: ${related.length > 0 ? related.map(item => `${item.identity} (${item.hops} hops)`).join(', ') : '(none)'}`,
  );
  if (edges !== undefined) {
    lines.push('  edge list:');
    for (const edge of edges) lines.push(`    ${edge.source} --${edge.kind}--> ${edge.target}`);
  }
  if (paths !== undefined) {
    lines.push('  paths:');
    for (const item of paths) {
      let chain = item.focus;
      for (const step of item.steps) chain += ` ${stepText(step)}`;
      lines.push(`    ${item.focus} => ${item.related}: ${chain}`);
    }
  }

  lines.push('', 'referenced by (Markdown links to the focus; independent of depth):');
  if (result.referencedBy.length === 0) lines.push('  (none)');
  for (const reference of result.referencedBy) {
    lines.push(`  ${reference.target} referenced by ${reference.source}: ${locationLabel(reference.at)}`);
  }
  return lines.join('\n');
}

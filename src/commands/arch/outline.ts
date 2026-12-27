import type {
  ElementDeclaration,
  ElementKind,
  Relationship,
  RelationshipKind,
  SemanticModel,
} from '../../core/model/types.js';
import {
  PROJECT_CONFIG_FUNCTIONAL_DEFAULTS,
  readProjectConfig,
} from '../../core/project-config.js';
import { cliLiteral } from '../../utils/cli-text.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { requireElementIdentities } from './element-lookup.js';
import { invalidArgument } from './failure.js';
import type { QueryContractSection } from './query.js';
import { readValidArchitecture, reportEmptyModel } from './reader.js';

export interface OutlineElement {
  identity: string;
  parent: string | null;
  depth: number;
  definition: string;
  hiddenDescendants: number;
  kind?: string;
}

export interface OutlineSelection {
  root: string | null;
  depth: number;
  shown: number;
  total: number;
  relationships: boolean;
  metamodel: boolean;
}

export interface ArchitectureOutlineResult {
  source: { model: 'current' } | { model: 'expected'; change: string };
  selection: OutlineSelection;
  /** Pre-order: each Element is followed by its descendants; siblings are sorted by identity. */
  elements: OutlineElement[];
  rootContract?: { sections: QueryContractSection[] };
  relationships?: Relationship[];
  metamodel?: {
    elementKinds: ElementKind[];
    relationshipKinds: RelationshipKind[];
  };
  counts: {
    elements: number;
    relationships: number;
    elementKinds: number;
    relationshipKinds: number;
  };
}

export interface OutlineOptions {
  expected?: { change: string; model: SemanticModel };
  identity?: string;
  depth?: number;
  all?: boolean;
  relationships?: boolean;
  metamodel?: boolean;
}

function copyElementKind(kind: ElementKind): ElementKind {
  return {
    identity: kind.identity,
    contract: kind.contract,
    ...(kind.root === undefined ? {} : { root: kind.root }),
    ...(kind.parents === undefined ? {} : { parents: [...kind.parents].sort(compareCodePoints) }),
    ...(kind.children === undefined ? {} : { children: [...kind.children].sort(compareCodePoints) }),
    body: kind.body,
  };
}

function copyRelationshipKind(kind: RelationshipKind): RelationshipKind {
  return {
    identity: kind.identity,
    ...(kind.sourceKinds === undefined ? {} : { sourceKinds: [...kind.sourceKinds].sort(compareCodePoints) }),
    ...(kind.targetKinds === undefined ? {} : { targetKinds: [...kind.targetKinds].sort(compareCodePoints) }),
    body: kind.body,
  };
}

function sortArchitectureRelationships(relations: readonly Relationship[]): Relationship[] {
  return [...relations].sort((left, right) => compareCodePoints(left.kind, right.kind)
    || compareCodePoints(left.source, right.source)
    || compareCodePoints(left.target, right.target));
}

function projectBranch(
  model: SemanticModel,
  root: ElementDeclaration | undefined,
  maxDepth: number,
  includeKind: boolean,
): { elements: OutlineElement[]; depth: number; total: number } {
  const elements: OutlineElement[] = [];
  if (root === undefined) return { elements, depth: 0, total: 0 };

  const childrenOf = new Map<string, ElementDeclaration[]>();
  for (const { declaration } of model.elements) {
    if (declaration.parent === null) continue;
    const siblings = childrenOf.get(declaration.parent);
    if (siblings) siblings.push(declaration);
    else childrenOf.set(declaration.parent, [declaration]);
  }

  let depth = 0;
  let total = 0;
  const stack = [{ declaration: root, depth: 0 }];
  while (stack.length > 0) {
    const { declaration, depth: nodeDepth } = stack.pop()!;
    const { identity, parent, definition, kind } = declaration;
    total += 1;
    if (nodeDepth > maxDepth) {
      // In preorder, a hidden subtree immediately follows its last visible ancestor.
      elements.at(-1)!.hiddenDescendants += 1;
    } else {
      elements.push({ identity, parent, depth: nodeDepth, definition, hiddenDescendants: 0, ...(includeKind ? { kind } : {}) });
      depth = Math.max(depth, nodeDepth);
    }
    const children = childrenOf.get(identity);
    if (!children) continue;
    // Hidden descendants contribute only to the count, not the displayed order.
    if (nodeDepth < maxDepth) children.sort((left, right) => compareCodePoints(left.identity, right.identity));
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push({ declaration: children[index], depth: nodeDepth + 1 });
    }
  }
  return { elements, depth, total };
}

export async function outlineArchitecture(
  projectRoot: string,
  options: OutlineOptions = {},
): Promise<ArchitectureOutlineResult> {
  if (options.depth !== undefined) {
    if (options.all) throw invalidArgument('--depth', 'Specify either `--depth` or `--all`, not both.');
    if (!Number.isInteger(options.depth) || options.depth < 0) {
      throw invalidArgument('--depth', 'Option `--depth` requires a non-negative integer.');
    }
  }
  const model = options.expected?.model ?? await readValidArchitecture(projectRoot);
  const root = model.elements.find(({ declaration }) => options.identity === undefined
    ? declaration.parent === null
    : declaration.identity === options.identity);
  if (options.identity !== undefined && root === undefined) requireElementIdentities([model], [options.identity]);
  const configuredDepth = readProjectConfig(projectRoot)?.architecture?.outline.definitionDepth
    ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline.definitionDepth;
  reportEmptyModel(model, options.expected && `expected:${options.expected.change}`);

  const maxDepth = options.all ? Infinity : options.depth ?? configuredDepth;
  const { elements, depth, total } = projectBranch(model, root?.declaration, maxDepth, options.metamodel === true);
  const relationships = options.relationships ? sortArchitectureRelationships(model.relationships) : undefined;
  const metamodel = options.metamodel ? {
    elementKinds: model.elementKinds
      .map(copyElementKind)
      .sort((left, right) => compareCodePoints(left.identity, right.identity)),
    relationshipKinds: model.relationshipKinds
      .map(copyRelationshipKind)
      .sort((left, right) => compareCodePoints(left.identity, right.identity)),
  } : undefined;

  return {
    source: options.expected ? { model: 'expected', change: options.expected.change } : { model: 'current' },
    selection: {
      root: root?.declaration.identity ?? null,
      depth,
      shown: elements.length,
      total,
      relationships: relationships !== undefined,
      metamodel: metamodel !== undefined,
    },
    elements,
    ...(root?.declaration.parent === null && root.sections.length > 0 ? {
      rootContract: { sections: root.sections.map(({ name, body }) => ({ title: name, body })) },
    } : {}),
    ...(relationships === undefined ? {} : { relationships }),
    ...(metamodel === undefined ? {} : { metamodel }),
    counts: {
      elements: model.elements.length,
      relationships: model.relationships.length,
      elementKinds: model.elementKinds.length,
      relationshipKinds: model.relationshipKinds.length,
    },
  };
}

function selectionLine(result: ArchitectureOutlineResult): string {
  const { source, selection, counts } = result;
  const root = selection.root === null ? '(none)' : cliLiteral(selection.root);
  const parent = result.elements[0]?.parent;
  return [
    source.model === 'expected' ? `Source: expected (${cliLiteral(source.change)})` : 'Source: current',
    `Outline: ${root} (parent: ${parent == null ? '(none)' : cliLiteral(parent)})`,
    `depth 0-${selection.depth}, ${selection.shown}/${selection.total} shown`,
    `Relationships: ${selection.relationships ? 'included' : 'not selected'}`,
    `Metamodel: ${selection.metamodel ? 'included' : 'not selected'}`,
    `model counts: Elements=${counts.elements}, Relationships=${counts.relationships}, Element Kinds=${counts.elementKinds}, Relationship Kinds=${counts.relationshipKinds}`,
    '(+N) = hidden descendants',
  ].join('; ');
}

function renderTree(result: ArchitectureOutlineResult): string[] {
  const lines: string[] = [];
  for (const element of result.elements) {
    const indentation = '  '.repeat(element.depth);
    const hidden = element.hiddenDescendants > 0 ? ` (+${element.hiddenDescendants})` : '';
    const kind = element.kind === undefined ? '' : ` [${element.kind}]`;
    lines.push(`${indentation}- ${element.identity}${hidden}${kind}`);
    for (const line of element.definition.split('\n')) {
      lines.push(line === '' ? '' : `${indentation}  ${line}`);
    }
  }
  return lines;
}

function renderRelationships(relationships: readonly Relationship[], heading: string): string[] {
  return [
    heading,
    ...(relationships.length > 0
      ? relationships.map(relation => `${relation.source} --${relation.kind}--> ${relation.target}`)
      : ['(none)']),
  ];
}

function renderKindBlock(label: string, identity: string, fields: Array<[string, string | undefined]>, body: string): string[] {
  const lines = [`${label} ${identity}`];
  for (const [name, value] of fields) if (value !== undefined) lines.push(`  ${name}: ${value}`);
  if (body !== '') lines.push('  body:', ...body.split('\n').map(line => (line === '' ? '' : `    ${line}`)));
  return lines;
}

function renderMetamodel(metamodel: NonNullable<ArchitectureOutlineResult['metamodel']>, heading: string): string[] {
  const lines = [heading];
  for (const kind of metamodel.elementKinds) {
    lines.push(...renderKindBlock('element-kind', kind.identity, [
      ['contract', kind.contract],
      ['root', kind.root === undefined ? undefined : String(kind.root)],
      ['parents', kind.parents?.join(', ')],
      ['children', kind.children?.join(', ')],
    ], kind.body));
  }
  for (const kind of metamodel.relationshipKinds) {
    lines.push(...renderKindBlock('relationship-kind', kind.identity, [
      ['sourceKinds', kind.sourceKinds?.join(', ')],
      ['targetKinds', kind.targetKinds?.join(', ')],
    ], kind.body));
  }
  return lines;
}

function render(result: ArchitectureOutlineResult, headings: { contract: string; relationships: string; metamodel: string }): string {
  const sections = [[selectionLine(result), ...renderTree(result)]];
  if (result.rootContract) {
    const contract = [headings.contract];
    for (const { title, body } of result.rootContract.sections) {
      contract.push('', `### Section: ${title}`, '', body);
    }
    sections.push(contract);
  }
  if (result.relationships !== undefined) sections.push(renderRelationships(result.relationships, headings.relationships));
  if (result.metamodel !== undefined) sections.push(renderMetamodel(result.metamodel, headings.metamodel));
  return sections.map(section => section.join('\n')).join('\n\n');
}

export function formatArchitectureOutlineText(result: ArchitectureOutlineResult): string {
  return render(result, { contract: '[root contract]', relationships: '[relationships]', metamodel: '[metamodel]' });
}

export function formatArchitectureOutlineMarkdown(result: ArchitectureOutlineResult): string {
  return render(result, { contract: '## Project Root Contract', relationships: '## Relationships', metamodel: '## Metamodel' });
}

import type {
  ElementKind,
  Relationship,
  RelationshipKind,
  SemanticModel,
} from '../../core/model/types.js';
import {
  PROJECT_CONFIG_FUNCTIONAL_DEFAULTS,
  readProjectConfig,
} from '../../core/project-config.js';
import { compareCodePoints } from '../../utils/stable-order.js';
import { invalidArgument } from './failure.js';
import { readValidArchitecture, reportEmptyModel } from './reader.js';

export interface OutlineElement {
  identity: string;
  kind: string;
  title: string;
  parent: string | null;
  depth: number;
  /** Present only when Definitions are selected; text exists only for loaded ones. */
  definition?: { state: 'loaded'; text: string } | { state: 'not-loaded' };
}

export interface OutlineSelection {
  definitions: { selected: false } | { selected: true; depth: number; loaded: number };
  relationships: boolean;
  metamodel: boolean;
}

export interface ArchitectureOutlineResult {
  selection: OutlineSelection;
  /** Pre-order: each Element is followed by its descendants; siblings are sorted by identity. */
  elements: OutlineElement[];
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
  definitions?: boolean;
  /** `'all'` loads every Definition regardless of depth. */
  definitionDepth?: number | 'all';
  relationships?: boolean;
  metamodel?: boolean;
}

function validateDefinitionDepth(value: number | 'all'): number | 'all' {
  if (value !== 'all' && (!Number.isInteger(value) || value < 0)) {
    throw invalidArgument('--definition-depth', 'Definition depth must be a non-negative integer');
  }
  return value;
}

function copyElementKind(kind: ElementKind): ElementKind {
  return {
    identity: kind.identity,
    contract: kind.contract,
    ...(kind.root === undefined ? {} : { root: kind.root }),
    ...(kind.parents === undefined ? {} : { parents: [...kind.parents].sort(compareCodePoints) }),
    ...(kind.children === undefined ? {} : { children: [...kind.children].sort(compareCodePoints) }),
    ...(kind.nodePresentation === undefined ? {} : { nodePresentation: { ...kind.nodePresentation } }),
    body: kind.body,
  };
}

function copyRelationshipKind(kind: RelationshipKind): RelationshipKind {
  return {
    identity: kind.identity,
    ...(kind.sourceKinds === undefined ? {} : { sourceKinds: [...kind.sourceKinds].sort(compareCodePoints) }),
    ...(kind.targetKinds === undefined ? {} : { targetKinds: [...kind.targetKinds].sort(compareCodePoints) }),
    ...(kind.presentation === undefined ? {} : { presentation: { ...kind.presentation } }),
    body: kind.body,
  };
}

function sortArchitectureRelationships(relations: readonly Relationship[]): Relationship[] {
  return [...relations].sort((left, right) => compareCodePoints(left.kind, right.kind)
    || compareCodePoints(left.source, right.source)
    || compareCodePoints(left.target, right.target));
}

/** Declarations in hierarchy pre-order with their depth; the Project Root has depth 0. */
function preorder(model: SemanticModel): Array<{ declaration: SemanticModel['elements'][number]['declaration']; depth: number }> {
  const byIdentity = new Map(model.elements.map(element => [element.declaration.identity, element.declaration]));
  const childrenOf = new Map<string, string[]>();
  const roots: string[] = [];
  for (const { declaration } of model.elements) {
    if (declaration.parent === null || !byIdentity.has(declaration.parent)) {
      roots.push(declaration.identity);
      continue;
    }
    const siblings = childrenOf.get(declaration.parent);
    if (siblings) siblings.push(declaration.identity);
    else childrenOf.set(declaration.parent, [declaration.identity]);
  }
  roots.sort(compareCodePoints);
  for (const siblings of childrenOf.values()) siblings.sort(compareCodePoints);

  const ordered: Array<{ declaration: SemanticModel['elements'][number]['declaration']; depth: number }> = [];
  const stack = roots.map(identity => ({ identity, depth: 0 })).reverse();
  while (stack.length > 0) {
    const { identity, depth } = stack.pop()!;
    ordered.push({ declaration: byIdentity.get(identity)!, depth });
    const children = childrenOf.get(identity) ?? [];
    for (let index = children.length - 1; index >= 0; index -= 1) {
      stack.push({ identity: children[index], depth: depth + 1 });
    }
  }
  return ordered;
}

export async function outlineArchitecture(
  projectRoot: string,
  options: OutlineOptions = {},
): Promise<ArchitectureOutlineResult> {
  const definitionsSelected = options.definitions === true || options.definitionDepth !== undefined;
  const selectedDepth = definitionsSelected
    ? validateDefinitionDepth(options.definitionDepth
      ?? readProjectConfig(projectRoot)?.architecture?.outline.definitionDepth
      ?? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline.definitionDepth)
    : undefined;
  const model = await readValidArchitecture(projectRoot);
  reportEmptyModel(model);

  const ordered = preorder(model);
  const loadDepth = selectedDepth === 'all'
    ? ordered.reduce((max, element) => Math.max(max, element.depth), 0)
    : selectedDepth;
  const elements = ordered.map(({ declaration, depth }): OutlineElement => ({
    identity: declaration.identity,
    kind: declaration.kind,
    title: declaration.title,
    parent: declaration.parent,
    depth,
    ...(loadDepth === undefined ? {} : {
      definition: depth <= loadDepth
        ? { state: 'loaded' as const, text: declaration.definition }
        : { state: 'not-loaded' as const },
    }),
  }));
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
    selection: {
      definitions: loadDepth === undefined ? { selected: false } : {
        selected: true,
        depth: loadDepth,
        loaded: elements.filter(element => element.definition?.state === 'loaded').length,
      },
      relationships: relationships !== undefined,
      metamodel: metamodel !== undefined,
    },
    elements,
    ...(relationships === undefined ? {} : { relationships }),
    ...(metamodel === undefined ? {} : { metamodel }),
    counts: {
      elements: elements.length,
      relationships: model.relationships.length,
      elementKinds: model.elementKinds.length,
      relationshipKinds: model.relationshipKinds.length,
    },
  };
}

function selectionLine(result: ArchitectureOutlineResult): string {
  const { selection, counts } = result;
  const definitions = selection.definitions.selected
    ? `depth 0-${selection.definitions.depth}, ${selection.definitions.loaded} of ${counts.elements} loaded`
    : 'not selected';
  return `outline: ${counts.elements} elements; definitions: ${definitions}; relationships: ${selection.relationships ? `${counts.relationships} listed` : 'not selected'}; metamodel: ${selection.metamodel ? `${counts.elementKinds} element kinds, ${counts.relationshipKinds} relationship kinds` : 'not selected'}`;
}

function renderTree(result: ArchitectureOutlineResult): string[] {
  const lines: string[] = [];
  const loadedDepth = result.selection.definitions.selected ? result.selection.definitions.depth : undefined;
  for (const element of result.elements) {
    const indentation = '  '.repeat(element.depth);
    lines.push(`${indentation}- ${element.identity} [${element.kind}] "${element.title}"`);
    if (element.definition === undefined) continue;
    const blockIndentation = `${indentation}  `;
    if (element.definition.state === 'not-loaded') {
      lines.push(`${blockIndentation}(definition not loaded: depth ${element.depth} > ${loadedDepth})`);
      continue;
    }
    for (const line of element.definition.text.split('\n')) {
      lines.push(line === '' ? '' : `${blockIndentation}${line}`);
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

function presentationText(presentation: object | undefined): string | undefined {
  if (presentation === undefined) return undefined;
  const entries = Object.entries(presentation).map(([name, value]) => `${name}=${value}`);
  return entries.length > 0 ? entries.join(', ') : undefined;
}

function renderMetamodel(metamodel: NonNullable<ArchitectureOutlineResult['metamodel']>, heading: string): string[] {
  const lines = [heading];
  for (const kind of metamodel.elementKinds) {
    lines.push(...renderKindBlock('element-kind', kind.identity, [
      ['contract', kind.contract],
      ['root', kind.root === undefined ? undefined : String(kind.root)],
      ['parents', kind.parents?.join(', ')],
      ['children', kind.children?.join(', ')],
      ['nodePresentation', presentationText(kind.nodePresentation)],
    ], kind.body));
  }
  for (const kind of metamodel.relationshipKinds) {
    lines.push(...renderKindBlock('relationship-kind', kind.identity, [
      ['sourceKinds', kind.sourceKinds?.join(', ')],
      ['targetKinds', kind.targetKinds?.join(', ')],
      ['presentation', presentationText(kind.presentation)],
    ], kind.body));
  }
  return lines;
}

function render(result: ArchitectureOutlineResult, headings: { relationships: string; metamodel: string }): string {
  const sections = [[selectionLine(result), ...renderTree(result)]];
  if (result.relationships !== undefined) sections.push(renderRelationships(result.relationships, headings.relationships));
  if (result.metamodel !== undefined) sections.push(renderMetamodel(result.metamodel, headings.metamodel));
  return sections.map(section => section.join('\n')).join('\n\n');
}

export function formatArchitectureOutlineText(result: ArchitectureOutlineResult): string {
  return render(result, { relationships: '[relationships]', metamodel: '[metamodel]' });
}

export function formatArchitectureOutlineMarkdown(result: ArchitectureOutlineResult): string {
  return render(result, { relationships: '## Relationships', metamodel: '## Metamodel' });
}

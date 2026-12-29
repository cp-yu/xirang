import { compareUtf8Bytes } from '../candidate/canonical.js';
import { renderFrontmatter, renderScalar } from './frontmatter.js';
import type {
  ModelElement,
  Relationship,
  RelationshipKind,
  SemanticModel,
  Section,
} from './types.js';

function unit(frontmatter: string, body: string): string {
  return body === '' ? frontmatter : `${frontmatter}\n${body}\n`;
}

export function serializeContract(element: ModelElement): string {
  if (element.sections.length === 0) return '';
  return ['## Contract', ...element.sections.map(serializeSection)].join('\n\n');
}

export function serializeSection(section: Section): string {
  const header = `### Section: ${section.name}`;
  return section.body === '' ? header : `${header}\n\n${section.body}`;
}

export function serializeElementUnit(element: ModelElement): string {
  return unit(
    renderFrontmatter('element-declaration', { ...element.declaration }),
    serializeContract(element),
  );
}

export function compareRelationships(left: Relationship, right: Relationship): number {
  return compareUtf8Bytes(left.source, right.source)
    || compareUtf8Bytes(left.kind, right.kind)
    || compareUtf8Bytes(left.target, right.target);
}

export function serializeRelationshipContainer(kind: RelationshipKind, items: Relationship[]): string {
  const header = `identity: ${renderScalar(kind.identity)}\ndefinition: ${renderScalar(kind.definition)}\n`;
  const entries = [...items].sort(compareRelationships).map(item =>
    `  - source: ${renderScalar(item.source)}\n    target: ${renderScalar(item.target)}\n`);
  return header + (entries.length ? `relationships:\n${entries.join('')}` : 'relationships: []\n');
}

export function serializeSemanticModel(model: SemanticModel): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  const add = (relativePath: string, content: string): void => {
    files.set(relativePath, Buffer.from(content, 'utf8'));
  };

  for (const element of model.elements) add(`elements/${element.declaration.identity}.md`, serializeElementUnit(element));
  const byKind = new Map<string, Relationship[]>();
  for (const relationship of model.relationships) {
    const items = byKind.get(relationship.kind) ?? [];
    items.push(relationship);
    byKind.set(relationship.kind, items);
  }
  for (const kind of model.relationshipKinds) {
    add(`relationships/${kind.identity}.yaml`, serializeRelationshipContainer(kind, byKind.get(kind.identity) ?? []));
  }

  return new Map([...files].sort(([left], [right]) => compareUtf8Bytes(left, right)));
}

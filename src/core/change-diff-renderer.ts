import { serializeSection } from './model/serializer.js';
import { relationshipLabel, type ElementDeclaration, type Relationship, type Section } from './model/types.js';
import type { ChangeDiff, ChangeDiffEntry, DiffOperation } from './semantic-diff.js';

/**
 * Object-level view of a Change Diff, shared by `model show-diff` and `show`.
 * A Section belongs to its host Element, so it never counts as an object of its own.
 */
export interface SectionChange {
  title: string;
  operation: DiffOperation;
  /** Current Section text; only MODIFIED and REMOVED Sections carry it. */
  before?: string;
  after?: string;
}

export interface ElementChangeObject {
  entity: 'element';
  identity: string;
  operation: DiffOperation;
  change: {
    declaration: string[];
    parent?: { before?: string | null; after?: string | null };
    sections: SectionChange[];
    /** Current values of the listed declaration fields that existed before this Change. */
    before?: Record<string, unknown>; after?: Record<string, unknown>;
  };
}

export interface FieldChangeObject {
  entity: 'relationship-kind';
  identity: string;
  operation: DiffOperation;
  change: { fields: string[]; before?: Record<string, unknown>; after?: Record<string, unknown> };
}

export interface RelationshipChangeObject extends Relationship {
  entity: 'relationship';
  operation: DiffOperation;
}

export type ChangeObject = ElementChangeObject | FieldChangeObject | RelationshipChangeObject;

export interface ChangeCounts {
  objects: number;
  ADDED: number;
  MODIFIED: number;
  REMOVED: number;
  parentChanges: number;
}

const ENTITY_ORDER = ['element', 'relationship-kind', 'relationship'] as const;
const MARK: Record<DiffOperation, string> = { ADDED: '+', MODIFIED: '~', REMOVED: '-' };
export const CHANGE_LEGEND = '+ added, ~ modified, - removed; no bodies';

export function operationMark(operation: DiffOperation | 'UNCHANGED'): string {
  return operation === 'UNCHANGED' ? '=' : MARK[operation];
}

/** The Section text without its title line; the title is carried separately. */
export function sectionContent(section: Section): string {
  return serializeSection(section).split('\n').slice(1).join('\n').replace(/^\n/, '');
}

export const DECLARATION_FIELDS = ['parent', 'definition', 'tags', 'note'] as const;

function fieldChanges(entry: ChangeDiffEntry, details: boolean) {
  const fields = entry.operation === 'MODIFIED'
    ? (entry.children ?? []).map(child => child.identity.slice(entry.identity.length + 1))
    : Object.keys((entry.after ?? entry.before) as object).filter(key => key !== 'identity');
  const values = (side: unknown) => {
    if (!details || !side) return;
    const present = fields.filter(key => Object.hasOwn(side, key));
    if (present.length) return Object.fromEntries(present.map(key => [key, (side as Record<string, unknown>)[key]]));
  };
  return { fields, before: values(entry.before), after: values(entry.after) };
}

function build(diff: ChangeDiff, details: boolean): ChangeObject[] {
  const objects: ChangeObject[] = [];
  const elements = new Map<string, ElementChangeObject>();
  const hostOf = (identity: string) => identity.slice(0, identity.indexOf('#'));
  const element = (identity: string, operation: DiffOperation): ElementChangeObject => {
    let object = elements.get(identity);
    if (!object) {
      object = { entity: 'element', identity, operation, change: { declaration: [], sections: [] } };
      elements.set(identity, object);
      objects.push(object);
    }
    return object;
  };
  for (const entry of diff.entries) {
    if (entry.kind === 'relationship') {
      const { source, kind, target } = (entry.after ?? entry.before) as Relationship;
      objects.push({ entity: 'relationship', operation: entry.operation, source, kind, target });
    } else if (entry.kind === 'element-declaration') {
      const object = element(entry.identity, entry.operation);
      object.operation = entry.operation;
      const { fields, before, after } = fieldChanges(entry, details);
      object.change.declaration = DECLARATION_FIELDS.filter(field => fields.includes(field));
      if (fields.includes('parent')) {
        object.change.parent = {
          ...(entry.before !== undefined && { before: (entry.before as ElementDeclaration).parent }),
          ...(entry.after !== undefined && { after: (entry.after as ElementDeclaration).parent }),
        };
      }
      if (before) object.change.before = before;
      if (after) object.change.after = after;
    } else if (entry.kind === 'section') {
      // A Section whose only difference is its position is shifted by a sibling, not changed.
      if (entry.operation === 'MODIFIED' && !(entry.children ?? []).some(child => child.identity !== `${entry.identity}.position`)) continue;
      const host = hostOf(entry.identity);
      const object = element(host, 'MODIFIED');
      const title = entry.identity.slice(host.length + 1);
      object.change.sections.push({
        title, operation: entry.operation,
        ...(details && entry.after !== undefined ? { after: sectionContent(entry.after as Section) } : {}),
        ...(details && entry.operation !== 'ADDED' && entry.before !== undefined ? { before: sectionContent(entry.before as Section) } : {}),
      });
    } else if (entry.kind === 'relationship-kind') {
      const { fields, before, after } = fieldChanges(entry, details);
      objects.push({
        entity: entry.kind,
        identity: entry.identity, operation: entry.operation,
        change: { fields, ...(before ? { before } : {}), ...(after ? { after } : {}) },
      });
    }
  }
  const order = (object: ChangeObject) => ENTITY_ORDER.indexOf(object.entity);
  const key = (object: ChangeObject) => object.entity === 'relationship' ? relationshipLabel(object) : object.identity;
  return objects.sort((left, right) => order(left) - order(right) || key(left).localeCompare(key(right)));
}

/** Object-level index of what a Change modifies. Carries no bodies. */
export function changeObjects(diff: ChangeDiff): ChangeObject[] {
  return build(diff, false);
}

/** The same objects, with both sides of each changed field and Section. */
export function changeObjectsWithDetails(diff: ChangeDiff): ChangeObject[] {
  return build(diff, true);
}

export function changeCounts(objects: readonly ChangeObject[]): ChangeCounts {
  const counts: ChangeCounts = { objects: objects.length, ADDED: 0, MODIFIED: 0, REMOVED: 0, parentChanges: 0 };
  for (const object of objects) {
    counts[object.operation] += 1;
    if (object.entity === 'element' && object.change.parent) counts.parentChanges += 1;
  }
  return counts;
}

export function renderCounts(counts: ChangeCounts): string {
  return `counts: objects=${counts.objects} ADDED=${counts.ADDED} MODIFIED=${counts.MODIFIED} REMOVED=${counts.REMOVED} parentChanges=${counts.parentChanges}`;
}

export function declarationSummary(fields: readonly string[]): string {
  return fields.length ? fields.join(', ') : 'unchanged';
}

/** One block per changed object; the text form of the JSON `objects` list. */
export function renderChangeIndex(objects: readonly ChangeObject[]): string[] {
  const lines: string[] = [];
  for (const object of objects) {
    const mark = MARK[object.operation];
    if (object.entity === 'relationship') {
      lines.push(`${mark} relationship ${relationshipLabel(object)}`);
    } else if (object.entity === 'element') {
      lines.push(`${mark} element ${object.identity}`, `  declaration: ${declarationSummary(object.change.declaration)}`);
      const { parent } = object.change;
      if (parent) {
        const values = [parent.before, parent.after].filter(value => value !== undefined);
        lines.push(`  ${mark} parent: ${values.map(value => value ?? '(none)').join(' -> ')}`);
      }
      for (const section of object.change.sections) lines.push(`  ${MARK[section.operation]} ${section.title}`);
    } else {
      lines.push(`${mark} ${object.entity} ${object.identity}`);
      if (object.change.fields.length) lines.push(`  fields: ${object.change.fields.join(', ')}`);
    }
  }
  return lines;
}

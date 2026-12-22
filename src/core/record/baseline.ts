import { createHash } from 'node:crypto';
import { canonicalJson } from '../semantic-diff.js';
import { compareUtf8Bytes } from '../candidate/canonical.js';
import { relationshipIdentity, type EntityType, type Relationship, type SemanticModel } from '../model/types.js';
import type { DecisionRecordPayload, RelevantSemanticModelBaseline } from './types.js';

function normalized(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(normalized);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key,
    ['parents', 'children', 'sourceKinds', 'targetKinds'].includes(key) && Array.isArray(item)
      ? [...item].sort(compareUtf8Bytes) : normalized(item),
  ]));
}

type Index = Map<string, unknown>;
type Fields = Record<string, unknown>;

const ENTITY_OF_PREFIX = {
  element: 'element-declaration', 'element-kind': 'element-kind', 'relationship-kind': 'relationship-kind',
} as const satisfies Record<string, EntityType>;
type ObjectPrefix = keyof typeof ENTITY_OF_PREFIX;
const OBJECT_PREFIXES = Object.keys(ENTITY_OF_PREFIX) as ObjectPrefix[];
const PLACEHOLDER = 'identity:';
const RELATIONSHIP = 'relationship:';

/** Every semantic object of a model under its baseline key, in comparable form. */
function indexModel(model: SemanticModel | null): Index {
  const index: Index = new Map();
  if (!model) return index;
  for (const item of model.elements) {
    const key = `element:${item.declaration.identity}`;
    index.set(key, normalized(effective(key, item)));
  }
  for (const item of model.elementKinds) {
    const key = `element-kind:${item.identity}`;
    index.set(key, normalized(effective(key, item)));
  }
  for (const item of model.relationshipKinds) index.set(`relationship-kind:${item.identity}`, normalized(item));
  for (const item of model.relationships) index.set(`${RELATIONSHIP}${relationshipIdentity(item)}`, normalized(item));
  return index;
}

function isObjectKey(key: string): boolean {
  const separator = key.indexOf(':');
  if (separator < 0) return false;
  const prefix = key.slice(0, separator);
  if (prefix === 'relationship') return key.slice(separator + 1).split('\u0000').length === 3;
  return Object.hasOwn(ENTITY_OF_PREFIX, prefix);
}

/** Saved objects in the same form; absent-identity placeholders are not objects. */
function indexBaseline(baseline: RelevantSemanticModelBaseline): Index {
  return new Map(Object.entries(baseline.objects).filter(([key, value]) => isObjectKey(key) && value !== null && value !== undefined));
}

function fieldsOf(value: unknown): Fields {
  return value && typeof value === 'object' && !Array.isArray(value) ? value as Fields : {};
}

/** Keep typed Structure references separate from unqualified relatedIdentities. Do not expand added context. */
function relevantScope(index: Index, { structure, relatedIdentities }: DecisionRecordPayload) {
  const declaredElements = new Set<string>();
  const direct = new Set<string>();
  const reference = (keys: Set<string>, prefix: ObjectPrefix, identity: unknown) => {
    if (typeof identity !== 'string') return;
    const key = `${prefix}:${identity}`;
    keys.add(index.has(key) ? key : PLACEHOLDER + identity);
  };
  const elementRef = (identity?: string | null) => {
    if (typeof identity !== 'string') return;
    declaredElements.add(identity);
    reference(direct, 'element', identity);
  };
  for (const identity of relatedIdentities) {
    const found = OBJECT_PREFIXES.filter(prefix => index.has(`${prefix}:${identity}`));
    if (!found.length) direct.add(PLACEHOLDER + identity);
    for (const prefix of found) {
      if (prefix === 'element') elementRef(identity);
      else reference(direct, prefix, identity);
    }
  }
  for (const item of structure.elements) {
    elementRef(item.identity);
    elementRef(item.parent);
    reference(direct, 'element-kind', item.kind);
  }
  for (const item of structure.relationships) {
    elementRef(item.source);
    elementRef(item.target);
    reference(direct, 'relationship-kind', item.kind);
  }
  for (const item of structure.elementKinds) {
    for (const id of [item.identity, ...(item.parents ?? []), ...(item.children ?? [])]) reference(direct, 'element-kind', id);
  }
  for (const item of structure.relationshipKinds) {
    reference(direct, 'relationship-kind', item.identity);
    for (const id of [...(item.sourceKinds ?? []), ...(item.targetKinds ?? [])]) reference(direct, 'element-kind', id);
  }
  const context = new Set<string>();
  for (const identity of declaredElements) {
    const declaration = fieldsOf(fieldsOf(index.get(`element:${identity}`)).declaration);
    reference(context, 'element-kind', declaration.kind);
    reference(context, 'element', declaration.parent);
  }
  for (const [key, value] of index) {
    if (!key.startsWith(RELATIONSHIP)) continue;
    const { source, target, kind } = value as Relationship;
    if (declaredElements.has(source) || declaredElements.has(target)) {
      direct.add(key);
      reference(context, 'relationship-kind', kind);
    }
  }
  return { direct, related: new Set([...direct, ...context]) };
}

function withoutRetiredField<T>(key: string, fields: Record<string, T>): Record<string, T> {
  const field = key.startsWith('element:') ? 'title' : key.startsWith('element-kind:') ? 'contractFormat' : undefined;
  if (field === undefined || !Object.hasOwn(fields, field)) return fields;
  const { [field]: _retired, ...effective } = fields;
  return effective;
}

/** Ignore retired fields only at their historical storage locations. */
function effective(key: string, value: unknown): unknown {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
  const fields = fieldsOf(value);
  if (!key.startsWith('element:')) return withoutRetiredField(key, fields);
  const declaration = fieldsOf(fields.declaration);
  const next = withoutRetiredField(key, declaration);
  return next === declaration ? value : { ...fields, declaration: next };
}

function same(key: string, left: unknown, right: unknown): boolean {
  return canonicalJson(effective(key, left)) === canonicalJson(effective(key, right));
}

function comparableFields(key: string, value: unknown): Fields {
  const fields = fieldsOf(effective(key, value));
  return key.startsWith('element:') ? { ...fieldsOf(fields.declaration), sections: fields.sections } : fields;
}

function fieldDigests(key: string, value: unknown): Record<string, string> {
  // Relationship content is its identity tuple; a changed tuple is an addition or removal.
  if (key.startsWith(RELATIONSHIP)) return {};
  return Object.fromEntries(Object.entries(comparableFields(key, value)).filter(([, content]) => content !== undefined).map(([field, content]) => [
    field, createHash('sha256').update(canonicalJson(content)).digest('hex'),
  ]));
}

export function captureRelevantBaseline(
  model: SemanticModel | null,
  payload: DecisionRecordPayload,
  previous?: RelevantSemanticModelBaseline,
): RelevantSemanticModelBaseline {
  if (!model) return { modelState: 'absent', objects: {} };
  const index = indexModel(model);
  const { related: scope } = relevantScope(index, payload);
  const snapshot: Record<string, unknown> = {};
  for (const key of [...scope].sort(compareUtf8Bytes)) {
    const current = key.startsWith(PLACEHOLDER) ? null : index.get(key);
    snapshot[key] = current;
    // Keep the historical object as stored when only retired fields differ.
    const old = previous?.objects[key];
    if (effective(key, old) !== old && same(key, old, current)) snapshot[key] = old;
  }
  // Outside scope, keep evidence of changes rather than saving the objects themselves.
  const reached: NonNullable<RelevantSemanticModelBaseline['reached']> = {};
  for (const key of [...index.keys()].filter(key => !scope.has(key)).sort(compareUtf8Bytes)) {
    const digests = fieldDigests(key, index.get(key));
    const old = previous?.reached?.[key];
    reached[key] = old && !changedFields(withoutRetiredField(key, old), digests).length ? old : digests;
  }
  return { modelState: 'present', objects: snapshot, reached };
}

type ChangeHow = 'added' | 'modified' | 'removed';

export type RecordObjectChange = ({ entity: EntityType; identity: string } | ({ entity: 'relationship' } & Relationship)
  | { entity: 'semantic-model' }) & { how: ChangeHow; fields?: string[] };

export interface BaselineDriftResult {
  status: 'none' | 'unrelated' | 'relevant';
  /** Changes to objects within the related scope; these decide the gate. */
  related: RecordObjectChange[];
  /** Changes outside the related scope; old baselines may not prove a complete count. */
  reached: { complete: boolean; changes: RecordObjectChange[] };
}

function describe(key: string, how: ChangeHow): RecordObjectChange {
  const separator = key.indexOf(':');
  const prefix = key.slice(0, separator);
  const identity = key.slice(separator + 1);
  if (prefix === 'relationship') {
    const [source, kind, target] = identity.split('\u0000');
    return { entity: 'relationship', source, kind, target, how };
  }
  return { entity: ENTITY_OF_PREFIX[prefix as keyof typeof ENTITY_OF_PREFIX], identity, how };
}

function changedFields(before: Fields, after: Fields): string[] {
  return [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter(field => canonicalJson(before[field]) !== canonicalJson(after[field])).sort(compareUtf8Bytes);
}

function sortChanges(items: Array<[string, RecordObjectChange]>): RecordObjectChange[] {
  return items.sort(([a], [b]) => compareUtf8Bytes(a, b)).map(([, change]) => change);
}

function legacyCapturedIdentity(key: string, saved: RelevantSemanticModelBaseline, objects: Index): boolean {
  const identity = key.slice(key.indexOf(':') + 1);
  // Old snapshots stored every object for an identity they visited, or a placeholder if none existed.
  return saved.objects[PLACEHOLDER + identity] === null || OBJECT_PREFIXES.some(prefix => objects.has(`${prefix}:${identity}`));
}

/** Gate on current context, including removals of declared objects or their directly connected Relationships. */
export function classifyBaselineDrift(
  savedFingerprint: string, currentFingerprint: string,
  saved: RelevantSemanticModelBaseline, model: SemanticModel | null,
  payload: DecisionRecordPayload,
): BaselineDriftResult {
  if (savedFingerprint === currentFingerprint) return { status: 'none', related: [], reached: { complete: true, changes: [] } };
  const current = indexModel(model);
  const savedObjects = indexBaseline(saved);
  const { direct: explicitScope, related: scope } = relevantScope(current, payload);
  for (const key of relevantScope(savedObjects, payload).direct) {
    if (!current.has(key)) scope.add(key);
  }
  const related: Array<[string, RecordObjectChange]> = [];
  for (const key of scope) {
    if (key.startsWith(PLACEHOLDER)) continue;
    const before = savedObjects.get(key);
    const after = current.get(key);
    if (before === undefined && after === undefined) continue;
    if (before === undefined) {
      // An object may have been outside scope when saved, e.g. an Element's new parent.
      const kept = saved.reached?.[key];
      if (kept !== undefined) {
        const fields = changedFields(withoutRetiredField(key, kept), fieldDigests(key, after));
        if (fields.length) related.push([key, { ...describe(key, 'modified'), fields }]);
      } else if (saved.reached || saved.modelState === 'absent' ||
        (explicitScope.has(key) && (key.startsWith(RELATIONSHIP) || legacyCapturedIdentity(key, saved, savedObjects)))) {
        related.push([key, describe(key, 'added')]);
      }
    } else if (after === undefined) related.push([key, describe(key, 'removed')]);
    else if (!same(key, before, after)) {
      const fields = changedFields(comparableFields(key, before), comparableFields(key, after));
      related.push([key, { ...describe(key, 'modified'), ...(fields.length ? { fields } : {}) }]);
    }
  }
  const currentState = model ? 'present' : 'absent';
  const changes = sortChanges(related);
  if (saved.modelState !== currentState) {
    changes.unshift({ entity: 'semantic-model', how: currentState === 'present' ? 'added' : 'removed' });
  }

  const reached = reachedChanges(saved, savedObjects, current, scope);
  // A file-tree fingerprint can change without changing any semantic object.
  return {
    status: changes.length ? 'relevant' : reached.changes.length || !reached.complete ? 'unrelated' : 'none',
    related: changes,
    reached,
  };
}

function reachedChanges(
  saved: RelevantSemanticModelBaseline, savedObjects: Index, current: Index, scope: Set<string>,
): BaselineDriftResult['reached'] {
  const complete = saved.modelState === 'absent' || saved.reached !== undefined;
  const changes: Array<[string, RecordObjectChange]> = [];
  for (const [key, object] of savedObjects) {
    if (scope.has(key)) continue;
    if (!current.has(key)) changes.push([key, describe(key, 'removed')]);
    else if (!same(key, object, current.get(key))) changes.push([key, describe(key, 'modified')]);
  }
  for (const [key, old] of Object.entries(saved.reached ?? {})) {
    if (scope.has(key) || savedObjects.has(key) || !isObjectKey(key)) continue;
    if (!current.has(key)) changes.push([key, describe(key, 'removed')]);
    else if (changedFields(withoutRetiredField(key, old), fieldDigests(key, current.get(key))).length) changes.push([key, describe(key, 'modified')]);
  }
  if (complete) {
    for (const key of current.keys()) {
      if (!scope.has(key) && !savedObjects.has(key) && !Object.hasOwn(saved.reached ?? {}, key)) {
        changes.push([key, describe(key, 'added')]);
      }
    }
  }
  // Without a complete saved index, a never-saved object could have existed or changed before the Record was read.
  return { complete, changes: sortChanges(changes) };
}

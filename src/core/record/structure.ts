import { cliLiteral } from '../../utils/cli-text.js';
import { canonicalJson } from '../semantic-diff.js';
import type { Relationship, SemanticModel } from '../model/types.js';
import { atRecordField } from './diagnostics.js';
import {
  exactKeys, fail, identity, normalizeRecordEntry, normalizeRecordPayload, normalizeStructureItem, record, RecordDocumentError,
  STRUCTURE_FIELDS, STRUCTURE_KEY_FIELDS, STRUCTURE_KEYS, structureKey,
} from './document.js';
import type {
  DerivedStructureObject, DecisionRecordPayload, RecordEntry, RecordStructure, RecordStructureDiagnostic,
  RecordSummary, StructureDiff, StructureRef,
} from './types.js';

type StructureKey = keyof RecordStructure;
type Item = Record<string, unknown>;

const REF_NAME: Record<StructureKey, 'element' | 'relationship' | 'elementKind' | 'relationshipKind'> = {
  elements: 'element', relationships: 'relationship', elementKinds: 'elementKind', relationshipKinds: 'relationshipKind',
};
const ORDER_INSENSITIVE = new Set(['parents', 'children', 'sourceKinds', 'targetKinds']);

export class RecordStructureError extends Error {
  readonly code = 'RECORD_STRUCTURE_INVALID';

  constructor(public readonly diagnostics: RecordStructureDiagnostic[]) {
    super(diagnostics.map(item => `${'identity' in item ? item.identity : relationshipLabel(item.relationship)} ${item.field}: ${item.message}`).join('; '));
    this.name = 'RecordStructureError';
  }
}

export function structureRef(type: StructureKey, item: Item): StructureRef {
  return type === 'relationships'
    ? { relationship: { source: item.source as string, kind: item.kind as string, target: item.target as string } }
    : { [REF_NAME[type]]: item.identity } as StructureRef;
}

export function relationshipLabel({ source, kind, target }: Relationship): string {
  return `${source} --${kind}--> ${target}`;
}

function list(value: unknown, label: string): unknown[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) fail('RECORD_PATCH_INVALID', `${label} must be an array`, label.split('.').at(-1)!);
  return value;
}

function applyEntries(entries: RecordEntry[], raw: unknown): RecordEntry[] {
  const patch = record(raw, 'entries');
  exactKeys(patch, ['upsert', 'remove'], 'entries');
  const upserts = list(patch.upsert, 'entries.upsert').map((item, i) => atRecordField(['upsert', i], () => normalizeRecordEntry(item)));
  const removals = list(patch.remove, 'entries.remove').map((item, i) => atRecordField(['remove', i], () => identity(item, 'entries.remove')));
  const touched = upserts.map(item => item.identity);
  if (removals.some(item => touched.includes(item))) fail('RECORD_PATCH_CONFLICT', 'An entry cannot be upserted and removed in one patch');
  const next = [...entries];
  for (const entry of upserts) {
    const index = next.findIndex(item => item.identity === entry.identity);
    if (index >= 0) next[index] = entry; else next.push(entry);
  }
  for (const removal of removals) {
    const index = next.findIndex(item => item.identity === removal);
    if (index < 0) fail('RECORD_PATCH_TARGET_UNKNOWN', `Entry is not recorded: ${removal}`);
    next.splice(index, 1);
  }
  return next;
}

function mergeItem(type: StructureKey, existing: Item | undefined, incoming: Item): Item {
  const clear = list(incoming.clear, `${type}.clear`);
  delete incoming.clear;
  const allowed = [...STRUCTURE_FIELDS[type].filter(field => !STRUCTURE_KEY_FIELDS[type].includes(field)), 'removed'];
  for (const [i, field] of clear.entries()) {
    if (typeof field !== 'string') fail('RECORD_PATCH_INVALID', `${type}.clear expects field names`, 'clear', i);
    if (!allowed.includes(field)) fail('RECORD_PATCH_INVALID', `${type}.clear contains an undeclared field`, 'clear', i);
    if (field in incoming) fail('RECORD_PATCH_CONFLICT', `${type}.${field} cannot be set and cleared in one patch`);
  }
  if (type === 'relationships') return incoming;
  const merged: Item = { ...existing, ...incoming };
  for (const field of clear as string[]) delete merged[field];
  return normalizeStructureItem(type, merged, 'stored');
}

function applyStructure(structure: RecordStructure, raw: unknown): RecordStructure {
  const patch = record(raw, 'structure');
  exactKeys(patch, ['upsert', 'withdraw'], 'structure');
  const group = (key: 'upsert' | 'withdraw') => atRecordField([key], () => {
    const value = patch[key] === undefined ? {} : record(patch[key], `structure.${key}`);
    exactKeys(value, STRUCTURE_KEYS, `structure.${key}`);
    return value;
  });
  const upsert = group('upsert');
  const withdraw = group('withdraw');
  const next = {} as Record<StructureKey, Item[]>;
  for (const type of STRUCTURE_KEYS) {
    const items = [...structure[type]] as unknown as Item[];
    const upserted = new Set<string>();
    const incoming = atRecordField(['upsert'], () => list(upsert[type], `structure.upsert.${type}`));
    incoming.forEach((raw, i) => atRecordField(['upsert', type, i], () => {
      const item = normalizeStructureItem(type, raw, 'patch');
      const key = structureKey(type, item);
      if (upserted.has(key)) fail('RECORD_PATCH_CONFLICT', `Duplicate ${type} upsert: ${key}`);
      upserted.add(key);
      const index = items.findIndex(item => structureKey(type, item) === key);
      const merged = mergeItem(type, index >= 0 ? items[index] : undefined, item);
      if (index >= 0) items[index] = merged; else items.push(merged);
    }));
    const withdrawn = atRecordField(['withdraw'], () => list(withdraw[type], `structure.withdraw.${type}`));
    withdrawn.forEach((raw, i) => atRecordField(['withdraw', type, i], () => {
      const target = type === 'relationships'
        ? normalizeStructureItem(type, raw)
        : { identity: identity(raw, `structure.withdraw.${type}`) };
      const key = structureKey(type, target);
      if (upserted.has(key)) fail('RECORD_PATCH_CONFLICT', `${type} cannot be upserted and withdrawn in one patch: ${key}`);
      const index = items.findIndex(item => structureKey(type, item) === key);
      if (index < 0) fail('RECORD_PATCH_TARGET_UNKNOWN', `${type} is not recorded: ${key}`);
      items.splice(index, 1);
    }));
    next[type] = items;
  }
  return next as unknown as RecordStructure;
}

function applyRelated(related: string[], raw: unknown): string[] {
  const patch = record(raw, 'relatedIdentities');
  exactKeys(patch, ['add', 'remove'], 'relatedIdentities');
  const next = [...related];
  for (const [i, item] of list(patch.add, 'relatedIdentities.add').entries()) {
    const value = atRecordField(['add', i], () => identity(item, 'relatedIdentities.add'));
    if (!next.includes(value)) next.push(value);
  }
  for (const [i, item] of list(patch.remove, 'relatedIdentities.remove').entries()) {
    const index = next.indexOf(atRecordField(['remove', i], () => identity(item, 'relatedIdentities.remove')));
    if (index < 0) fail('RECORD_PATCH_TARGET_UNKNOWN', `Related identity is not recorded: ${String(item)}`);
    next.splice(index, 1);
  }
  return next;
}

/** Applies a partial update; untouched entries and structure objects stay byte-identical. */
export function applyRecordPatch(payload: DecisionRecordPayload, raw: unknown): DecisionRecordPayload {
  const patch = record(raw, 'patch');
  try {
    exactKeys(patch, ['entries', 'structure', 'relatedIdentities'], 'patch');
  } catch (error) {
    if (error instanceof RecordDocumentError) fail('RECORD_PATCH_INVALID', error.message, ...error.field);
    throw error;
  }
  if (!Object.keys(patch).length) fail('RECORD_PATCH_EMPTY', 'Patch must contain entries, structure, or relatedIdentities changes');
  const guard = <T>(key: string, action: () => T): T => {
    try { return atRecordField([key], action); } catch (error) {
      if (error instanceof RecordDocumentError && error.code === 'RECORD_PAYLOAD_INVALID') fail('RECORD_PATCH_INVALID', error.message, ...error.field);
      throw error;
    }
  };
  return normalizeRecordPayload({
    ...payload,
    entries: patch.entries === undefined ? payload.entries : guard('entries', () => applyEntries(payload.entries, patch.entries)),
    structure: patch.structure === undefined ? payload.structure : guard('structure', () => applyStructure(payload.structure, patch.structure)),
    relatedIdentities: patch.relatedIdentities === undefined ? payload.relatedIdentities : guard('relatedIdentities', () => applyRelated(payload.relatedIdentities, patch.relatedIdentities)),
  }, 'stored');
}

function fieldsOf(type: StructureKey): string[] {
  return ['removed', ...STRUCTURE_FIELDS[type].filter(field => !STRUCTURE_KEY_FIELDS[type].includes(field))];
}

/** Keep historical titles on disk, never in the current confirmations or their diff. */
export function confirmedStructure(structure: RecordStructure): RecordStructure {
  const elements = structure.elements.map(({ title: _title, ...fields }: RecordStructure['elements'][number] & { title?: unknown }) => fields);
  return { ...structure, elements };
}

export function diffStructure(before: RecordStructure, after: RecordStructure): StructureDiff {
  before = confirmedStructure(before);
  after = confirmedStructure(after);
  const result: StructureDiff = { added: [], modified: [], withdrawn: [] };
  for (const type of STRUCTURE_KEYS) {
    const previous = new Map((before[type] as unknown as Item[]).map(item => [structureKey(type, item), item]));
    const next = new Map((after[type] as unknown as Item[]).map(item => [structureKey(type, item), item]));
    for (const [key, item] of next) {
      const old = previous.get(key);
      if (!old) { result.added.push({ ref: structureRef(type, item), after: item }); continue; }
      const changedFields = [], addedFields = [], clearedFields = [];
      for (const field of fieldsOf(type)) {
        if (field in old && field in item) {
          if (canonicalJson(old[field]) !== canonicalJson(item[field])) changedFields.push({ field, before: old[field], after: item[field] });
        } else if (field in item) addedFields.push({ field, after: item[field] });
        else if (field in old) clearedFields.push({ field, before: old[field] });
      }
      if (changedFields.length || addedFields.length || clearedFields.length) {
        result.modified.push({ ref: structureRef(type, item), changedFields, addedFields, clearedFields });
      }
    }
    for (const [key, item] of previous) if (!next.has(key)) result.withdrawn.push({ ref: structureRef(type, item), before: item });
  }
  return result;
}

function modelObjects(model: SemanticModel): Record<StructureKey, Map<string, Item>> {
  return {
    elements: new Map(model.elements.map(item => [item.declaration.identity, { ...item.declaration }])),
    relationships: new Map(model.relationships.map(item => [structureKey('relationships', { ...item }), { ...item }])),
    elementKinds: new Map(model.elementKinds.map(item => [item.identity, { ...item, root: item.root === true }])),
    relationshipKinds: new Map(model.relationshipKinds.map(item => [item.identity, { ...item }])),
  };
}

function comparable(field: string, value: unknown): string {
  if (field === 'root') return canonicalJson(value === true);
  if (ORDER_INSENSITIVE.has(field) && Array.isArray(value)) return canonicalJson([...value].sort());
  return canonicalJson(value ?? null);
}

/** Compares confirmed structure fields with a model; stored compatibility fields are not confirmations. */
export function compareStructure(structure: RecordStructure, model: SemanticModel | null): DerivedStructureObject[] {
  const objects = model ? modelObjects(model) : null;
  const result: DerivedStructureObject[] = [];
  for (const type of STRUCTURE_KEYS) {
    for (const item of structure[type] as unknown as Item[]) {
      const ref = structureRef(type, item);
      const current = objects?.[type].get(structureKey(type, item));
      if (item.removed === true) { result.push({ ref, status: current ? 'removed' : 'unchanged' }); continue; }
      if (!current) { result.push({ ref, status: 'added' }); continue; }
      const fields = fieldsOf(type).filter(field => field !== 'removed' && field in item
        && comparable(field, item[field]) !== comparable(field, current[field]))
        .map(field => ({ field, record: item[field], model: current[field] ?? null }));
      result.push(fields.length ? { ref, status: 'modified', fields } : { ref, status: 'unchanged' });
    }
  }
  return result;
}

/** Compare confirmed fields with a complete target, without applying them to it. */
export function recordTargetIssues(structure: RecordStructure, model: SemanticModel): string[] {
  const issues: string[] = [];
  for (const { ref, status, fields } of compareStructure(structure, model)) {
    if (status === 'unchanged') continue;
    const identity = 'relationship' in ref ? relationshipLabel(ref.relationship) : Object.values(ref)[0];
    if (status === 'added') issues.push(`${identity}.identity: recorded object is absent from the target`);
    if (status === 'removed') issues.push(`${identity}.removed: recorded removal still exists in the target`);
    for (const field of fields ?? []) {
      issues.push(`${identity}.${field.field}: recorded ${canonicalJson(field.record)} but target has ${canonicalJson(field.model)}`);
    }
  }
  return issues;
}

function available(type: StructureKey, structure: RecordStructure, objects = new Map<string, Item>()): Map<string, Item> {
  for (const item of structure[type] as unknown as Item[]) {
    const key = structureKey(type, item);
    if (item.removed === true) objects.delete(key);
    else objects.set(key, { ...objects.get(key), ...item });
  }
  return objects;
}

/** Deterministic reference checks against the current model plus non-removed record objects. */
export function validateRecordStructure(structure: RecordStructure, model: SemanticModel | null): RecordStructureDiagnostic[] {
  const diagnostics: RecordStructureDiagnostic[] = [];
  const objects = model ? modelObjects(model) : null;
  const elements = available('elements', structure, objects?.elements);
  const elementKinds = available('elementKinds', structure, objects?.elementKinds);
  const relationshipKinds = available('relationshipKinds', structure, objects?.relationshipKinds);
  const report = (type: StructureKey, item: Item, code: string, field: string, message: string) => {
    const ref = structureRef(type, item);
    diagnostics.push({ code, message, field, ...('relationship' in ref ? ref : { identity: item.identity as string }) });
  };
  for (const item of structure.elements as unknown as Item[]) {
    if (item.removed === true) continue;
    if (item.kind !== undefined && !elementKinds.has(item.kind as string)) {
      report('elements', item, 'ELEMENT_KIND_UNKNOWN', 'kind', `Element Kind ${cliLiteral(String(item.kind))} is not in the Metamodel or Decision Record.`);
    }
    if (item.parent === null) {
      const kind = elementKinds.get((elements.get(item.identity as string)?.kind ?? '') as string);
      if (kind && kind.root !== true) report('elements', item, 'ELEMENT_PARENT_MISSING', 'parent', `Element Kind ${cliLiteral(String(kind.identity))} does not allow a Project Root.`);
    } else if (item.parent !== undefined && !elements.has(item.parent as string)) {
      report('elements', item, 'ELEMENT_PARENT_UNKNOWN', 'parent', `Parent Element ${cliLiteral(String(item.parent))} is not in the current Semantic Model or Decision Record.`);
    }
  }
  for (const item of structure.relationships as unknown as Item[]) {
    if (item.removed === true) continue;
    for (const field of ['source', 'target']) {
      if (!elements.has(item[field] as string)) report('relationships', item, 'RELATIONSHIP_ENDPOINT_UNKNOWN', field, `Relationship endpoint ${cliLiteral(String(item[field]))} is not in the current Semantic Model or Decision Record.`);
    }
    if (!relationshipKinds.has(item.kind as string)) report('relationships', item, 'RELATIONSHIP_KIND_UNKNOWN', 'kind', `Relationship Kind ${cliLiteral(String(item.kind))} is not in the Metamodel or Decision Record.`);
  }
  const kindRefs: Array<[StructureKey, string[]]> = [['elementKinds', ['parents', 'children']], ['relationshipKinds', ['sourceKinds', 'targetKinds']]];
  for (const [type, fields] of kindRefs) {
    for (const item of structure[type] as unknown as Item[]) {
      if (item.removed === true) continue;
      for (const field of fields) {
        const missing = ((item[field] ?? []) as string[]).filter(kind => !elementKinds.has(kind));
        if (missing.length) report(type, item, 'ELEMENT_KIND_UNKNOWN', field, `Element Kinds ${missing.map(cliLiteral).join(', ')} are not in the Metamodel or Decision Record.`);
      }
    }
  }
  return diagnostics;
}

export function assertRecordStructure(structure: RecordStructure, model: SemanticModel | null): void {
  const diagnostics = validateRecordStructure(structure, model);
  if (diagnostics.length) throw new RecordStructureError(diagnostics);
}

export function summarizeRecord(payload: DecisionRecordPayload): RecordSummary {
  let normativeEntries = 0;
  const decisions = { pending: 0, accepted: 0, excluded: 0 };
  payload.entries.forEach(item => {
    if (item.nature === 'normative') normativeEntries++;
    if (item.decision === 'pending') decisions.pending++;
    else if (item.decision === 'accepted') decisions.accepted++;
    else if (item.decision === 'excluded') decisions.excluded++;
  });
  return {
    entries: payload.entries.length,
    normativeEntries,
    decisions,
    elements: payload.structure.elements.length,
    relationships: payload.structure.relationships.length,
    elementKinds: payload.structure.elementKinds.length,
    relationshipKinds: payload.structure.relationshipKinds.length,
  };
}

import { cliLiteral } from '../../utils/cli-text.js';
import { canonicalJson } from '../semantic-diff.js';
import { tagsEqual, type Relationship, type SemanticModel } from '../model/types.js';
import { atRecordField } from './diagnostics.js';
import {
  exactKeys, fail, identity, isEmptyRecordStructure, normalizeRecordEntry, normalizeRecordPayload, normalizeStructureItem, record, RecordDocumentError,
  STRUCTURE_FIELDS, STRUCTURE_KEY_FIELDS, STRUCTURE_KEYS, structureKey,
} from './document.js';
import type {
  DerivedStructureObject, DecisionRecordPayload, RecordEntry, RecordStructure, RecordStructureDiagnostic,
  RecordSummary, StructureDiff, StructureRef,
} from './types.js';

type StructureKey = keyof RecordStructure;
type Item = Record<string, unknown>;

const DECLARATION_REF = { elements: 'element', relationshipKinds: 'relationshipKind' } as const;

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
    : { [DECLARATION_REF[type]]: item.identity } as StructureRef;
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
  if (existing && 'tags' in incoming && structureFieldEqual('tags', existing.tags, incoming.tags)) merged.tags = existing.tags;
  return normalizeStructureItem(type, merged);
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
        ? normalizeStructureItem(type, raw, 'withdraw')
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

/** Applies a partial update without changing unmentioned confirmations. */
export function applyRecordPatch(payload: DecisionRecordPayload, raw: unknown): DecisionRecordPayload {
  const patch = record(raw, 'patch');
  try {
    exactKeys(patch, ['entries', 'structure'], 'patch');
  } catch (error) {
    if (error instanceof RecordDocumentError) fail('RECORD_PATCH_INVALID', error.message, ...error.field);
    throw error;
  }
  if (!Object.keys(patch).length) fail('RECORD_PATCH_EMPTY', 'Patch must contain entries or structure changes');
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
  });
}

function fieldsOf(type: StructureKey): string[] {
  return ['removed', ...STRUCTURE_FIELDS[type].filter(field => !STRUCTURE_KEY_FIELDS[type].includes(field))];
}

function structureFieldEqual(field: string, a: unknown, b: unknown): boolean {
  if (field === 'tags') return tagsEqual(a as string[] | undefined, b as string[] | undefined);
  return a === b;
}

export function diffStructure(before: RecordStructure, after: RecordStructure): StructureDiff {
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
          if (!structureFieldEqual(field, old[field], item[field])) changedFields.push({ field, before: old[field], after: item[field] });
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
    relationshipKinds: new Map(model.relationshipKinds.map(item => [item.identity, { ...item }])),
  };
}

/** Compares only the fields confirmed in the record. */
export function compareStructure(structure: RecordStructure, model: SemanticModel | null): DerivedStructureObject[] {
  if (isEmptyRecordStructure(structure)) return [];
  const objects = model ? modelObjects(model) : null;
  const result: DerivedStructureObject[] = [];
  for (const type of STRUCTURE_KEYS) {
    for (const item of structure[type] as unknown as Item[]) {
      const ref = structureRef(type, item);
      const current = objects?.[type].get(structureKey(type, item));
      if (item.removed === true) { result.push({ ref, status: current ? 'removed' : 'unchanged' }); continue; }
      if (!current) { result.push({ ref, status: 'added' }); continue; }
      const fields = fieldsOf(type).filter(field => field !== 'removed' && field in item
        && !structureFieldEqual(field, item[field], current[field]))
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

function available(confirmed: RecordStructure['elements'] | RecordStructure['relationshipKinds'], current: string[]): Set<string> {
  const identities = new Set(current);
  for (const { identity, removed } of confirmed) {
    if (removed) identities.delete(identity);
    else identities.add(identity);
  }
  return identities;
}

/** Deterministic reference checks against the current model plus non-removed record objects. */
export function validateRecordStructure(structure: RecordStructure, model: SemanticModel | null): RecordStructureDiagnostic[] {
  if (isEmptyRecordStructure(structure)) return [];
  const diagnostics: RecordStructureDiagnostic[] = [];
  const elements = available(structure.elements, model?.elements.map(item => item.declaration.identity) ?? []);
  const relationshipKinds = available(structure.relationshipKinds, model?.relationshipKinds.map(item => item.identity) ?? []);
  for (const { identity, parent, removed } of structure.elements) {
    if (!removed && parent !== undefined && parent !== null && !elements.has(parent)) {
      diagnostics.push({ code: 'ELEMENT_PARENT_UNKNOWN', identity, field: 'parent', message: `Parent Element ${cliLiteral(parent)} is not in the current Semantic Model or Decision Record.` });
    }
  }
  for (const { source, kind, target, removed } of structure.relationships) {
    if (removed) continue;
    const relationship = { source, kind, target };
    for (const field of ['source', 'target'] as const) {
      if (!elements.has(relationship[field])) diagnostics.push({
        code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', relationship, field, message: `Relationship endpoint ${cliLiteral(relationship[field])} is not in the current Semantic Model or Decision Record.`,
      });
    }
    if (!relationshipKinds.has(kind)) diagnostics.push({
      code: 'RELATIONSHIP_KIND_UNKNOWN', relationship, field: 'kind', message: `Relationship Kind ${cliLiteral(kind)} is not in the current Semantic Model or Decision Record.`,
    });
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
    relationshipKinds: payload.structure.relationshipKinds.length,
  };
}

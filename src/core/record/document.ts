import { cliLiteral } from '../../utils/cli-text.js';
import { diagnosticKey, yamlValue } from '../yaml-diagnostic.js';
import { isDeepStrictEqual } from 'node:util';
import { parseDocument, isMap, isScalar, stringify as stringifyYaml, visit, type Document } from 'yaml';
import { validateChangeName } from '../../utils/change-utils.js';
import { artifactRepair, invalidUtf8Line } from '../artifact-repair.js';
import { frontmatterDelimiters, normalizeLineEndings, readYamlDocument, renderScalar, splitFrontmatter } from '../model/frontmatter.js';
import { isTagSet } from '../model/types.js';
import { atRecordField, RecordDocumentError, recordFormatError } from './diagnostics.js';
import type { DecisionRecordDocument, DecisionRecordMetadata, DecisionRecordPayload, RecordEntry, RecordPatch, RecordStructure } from './types.js';
import { DECISION_RECORD_ENTITY, RECORD_SCHEMA_VERSION } from './types.js';

const LEGACY_BASELINE = '\n<!-- XIRANG:SEMANTIC_MODEL_BASELINE\n';
const IDENTITY = /^[A-Za-z0-9._-]+$/;

export { RecordDocumentError };

export function fail(code: string, message: string, ...field: (string | number)[]): never {
  throw new RecordDocumentError(code, message, field);
}

export function record(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('RECORD_DOCUMENT_MALFORMED', `Field ${cliLiteral(label)} must be a mapping.`);
  return value as Record<string, unknown>;
}

export function exactKeys(value: Record<string, unknown>, allowed: readonly string[], label: string): void {
  const extras = Object.keys(value).filter(key => !allowed.includes(key)).map(key => diagnosticKey(value, key));
  if (extras.length) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} contains unknown fields: ${extras.map(cliLiteral).join(', ')}.`, extras[0]);
}

function text(value: unknown, label: string): string {
  if (typeof value !== 'string' || !value.trim()) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be a non-empty string.`);
  return value;
}

export function identity(value: unknown, label: string): string {
  const result = text(value, label);
  if (!IDENTITY.test(result)) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} has invalid identity syntax.`);
  return result;
}

function unique(values: string[], label: string, ...field: string[]): void {
  const seen = new Set<string>();
  for (const [i, value] of values.entries()) {
    if (seen.has(value)) fail('IDENTITY_DUPLICATE', `Field ${cliLiteral(label)} contains duplicate identities.`, i, ...field);
    seen.add(value);
  }
}

type StructureKey = keyof RecordStructure;

export const STRUCTURE_KEYS: readonly StructureKey[] = ['elements', 'relationships', 'relationshipKinds'];

/** Declared fields per structure type, in canonical order; identity fields first. */
export const STRUCTURE_FIELDS: Record<StructureKey, readonly string[]> = {
  elements: ['identity', 'parent', 'definition', 'tags', 'note'],
  relationships: ['source', 'kind', 'target'],
  relationshipKinds: ['identity', 'definition'],
};

export const STRUCTURE_KEY_FIELDS: Record<StructureKey, readonly string[]> = {
  elements: ['identity'], relationships: ['source', 'kind', 'target'], relationshipKinds: ['identity'],
};

function structureField(type: StructureKey, field: string, value: unknown, label: string): unknown {
  switch (field) {
    case 'definition': return text(value, label);
    case 'parent': return value === null ? null : identity(value, label);
    case 'tags':
      if (!isTagSet(value)) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be an array of non-blank strings without case-insensitive duplicates.`);
      return value;
    case 'note':
      if (typeof value !== 'string') fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be a string.`);
      return value;
    default: return identity(value, `${type}.${field}`);
  }
}

export function structureKey(type: StructureKey, item: Record<string, unknown>): string {
  return STRUCTURE_KEY_FIELDS[type].map(field => item[field]).join('\u0000');
}

export function normalizeStructureItem(type: StructureKey, raw: unknown, source?: 'patch' | 'withdraw'): Record<string, unknown> {
  const item = record(raw, type);
  const extraKeys = source === 'withdraw' ? [] : ['removed', ...(source === 'patch' && type !== 'relationships' ? ['clear'] : [])];
  exactKeys(item, [...STRUCTURE_FIELDS[type], ...extraKeys], type);
  if ('removed' in item && item.removed !== true) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(type + '.removed')} must be \`true\` when present.`, 'removed');
  const result: Record<string, unknown> = {};
  for (const field of STRUCTURE_FIELDS[type]) {
    const required = STRUCTURE_KEY_FIELDS[type].includes(field);
    if (!(field in item)) {
      if (required) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(type + '.' + field)} is required.`, field);
      continue;
    }
    result[field] = atRecordField([field], () => structureField(type, field, item[field], `${type}.${field}`));
  }
  if (item.removed === true) {
    const extra = Object.keys(result).filter(field => !STRUCTURE_KEY_FIELDS[type].includes(field));
    if (extra.length) fail('RECORD_PAYLOAD_INVALID', `Removed entry of type ${cliLiteral(type)} contains fields other than its identity: ${extra.map(cliLiteral).join(', ')}.`);
    result.removed = true;
  }
  if ('clear' in item) result.clear = item.clear;
  return result;
}

function normalizeRecordStructure(value: unknown): RecordStructure {
  const data = value === undefined ? {} : record(value, 'structure');
  exactKeys(data, STRUCTURE_KEYS, 'structure');
  const result = {} as Record<StructureKey, Record<string, unknown>[]>;
  for (const type of STRUCTURE_KEYS) {
    const items = data[type] === undefined ? [] : data[type];
    if (!Array.isArray(items)) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral('structure.' + type)} must be an array.`, type);
    result[type] = items.map((item, i) => atRecordField([type, i], () => normalizeStructureItem(type, item)));
    atRecordField([type], () => unique(result[type].map(item => structureKey(type, item)), `structure.${type}`,
      ...(STRUCTURE_KEY_FIELDS[type].length === 1 ? STRUCTURE_KEY_FIELDS[type] : [])));
  }
  return result as unknown as RecordStructure;
}

export function isEmptyRecordStructure(structure: RecordStructure): boolean {
  return STRUCTURE_KEYS.every(type => !structure[type].length);
}

export function normalizeRecordEntry(raw: unknown): RecordEntry {
  const entry = record(raw, 'entry');
  exactKeys(entry, ['identity', 'nature', 'decision', 'content'], 'entry');
  if (entry.nature !== 'normative' && entry.nature !== 'informative') fail('RECORD_PAYLOAD_INVALID', 'Field `nature` must be `normative` or `informative`.', 'nature');
  if (entry.decision !== 'pending' && entry.decision !== 'accepted' && entry.decision !== 'excluded') fail('RECORD_PAYLOAD_INVALID', 'Field `decision` must be `pending`, `accepted` or `excluded`.', 'decision');
  return {
    identity: atRecordField(['identity'], () => identity(entry.identity, 'entry.identity')),
    nature: entry.nature, decision: entry.decision,
    content: atRecordField(['content'], () => text(entry.content, 'entry.content')),
  };
}

export function normalizeRecordPayload(value: unknown): DecisionRecordPayload {
  const data = record(value, 'payload');
  if (data.schemaVersion !== RECORD_SCHEMA_VERSION) fail('RECORD_VERSION_UNSUPPORTED', `Unsupported Decision Record format; only \`schemaVersion\` ${cliLiteral(String(RECORD_SCHEMA_VERSION))} is supported.`, 'schemaVersion');
  exactKeys(data, ['schemaVersion', 'context', 'entries', 'structure'], 'payload');
  if (data.context !== 'build' && data.context !== 'change') fail('RECORD_PAYLOAD_INVALID', 'Field `context` must be `build` or `change`.', 'context');
  const rawEntries = data.entries === undefined ? [] : data.entries;
  if (!Array.isArray(rawEntries)) fail('RECORD_PAYLOAD_INVALID', 'Field `entries` must be an array.', 'entries');
  const entries = rawEntries.map((raw, i) => atRecordField(['entries', i], () => normalizeRecordEntry(raw)));
  atRecordField(['entries'], () => unique(entries.map(item => item.identity), 'entries', 'identity'));
  const structure = atRecordField(['structure'], () => normalizeRecordStructure(data.structure));
  if (!entries.length && isEmptyRecordStructure(structure)) fail('RECORD_PAYLOAD_EMPTY', 'A Decision Record requires at least one entry or structure object.');
  return { schemaVersion: RECORD_SCHEMA_VERSION, context: data.context, entries, structure };
}

export function parseRecordMetadata(data: Record<string, unknown>): DecisionRecordMetadata {
  if (data.entity === 'change-structural-definition') fail('RECORD_VERSION_UNSUPPORTED', 'Legacy structural records are unsupported; explicit user handling is required', 'entity');
  exactKeys(data, ['entity', 'change', 'semanticModelFingerprint', 'baseCommit'], 'metadata');
  if (data.entity !== DECISION_RECORD_ENTITY) fail('RECORD_METADATA_INVALID', `Field \`entity\` must be ${cliLiteral(DECISION_RECORD_ENTITY)}.`, 'entity');
  if (typeof data.semanticModelFingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(data.semanticModelFingerprint)) fail('RECORD_METADATA_INVALID', 'Field `semanticModelFingerprint` must be a SHA-256 digest.', 'semanticModelFingerprint');
  if (data.change !== undefined && (typeof data.change !== 'string' || data.change === 'archive' || !validateChangeName(data.change).valid)) fail('RECORD_METADATA_INVALID', 'Field `change` must name an active Change.', 'change');
  if (data.baseCommit !== undefined && (typeof data.baseCommit !== 'string' || !/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(data.baseCommit))) fail('RECORD_METADATA_INVALID', 'Field `baseCommit` must be a full Git commit ID.', 'baseCommit');
  return {
    entity: DECISION_RECORD_ENTITY, semanticModelFingerprint: data.semanticModelFingerprint,
    ...(data.change !== undefined ? { change: data.change } : {}),
    ...(data.baseCommit !== undefined ? { baseCommit: data.baseCommit } : {}),
  };
}

const REPAIR_USAGE = 'For an active Record, read `xirang record repair <filename>` and submit complete Markdown with '
  + '`xirang record repair <filename> --digest <digest> --from <candidate>`. Preserve binding, decisions, confirmed content and historical baseline. '
  + 'Never substitute template values or edit managed files directly.';

export function recordTemplate(kind: 'create' | 'update' | 'document'): string {
  const entry: RecordEntry = { identity: 'example', nature: 'normative', decision: 'pending', content: 'Design question' };
  if (kind === 'update') return stringifyYaml({ entries: { upsert: [entry] } } satisfies RecordPatch);
  const payload = normalizeRecordPayload({ schemaVersion: RECORD_SCHEMA_VERSION, context: 'change', entries: [entry] });
  if (kind === 'create') return stringifyYaml(payload);
  return renderDecisionRecord({
    metadata: { entity: DECISION_RECORD_ENTITY, semanticModelFingerprint: '0'.repeat(64) },
    payload,
  });
}

export function decodeRecord(bytes: Buffer, location: string, kind: 'create' | 'update' | 'document' = 'document'): string {
  const invalid = invalidUtf8Line(bytes);
  if (!invalid) return bytes.toString('utf8');
  const error = new RecordDocumentError('RECORD_ENCODING_INVALID', 'The Decision Record is not valid UTF-8.').at(location, invalid.line);
  error.repair = kind === 'document' ? artifactRepair('record.md', REPAIR_USAGE)
    : artifactRepair('record-' + kind + '.yaml', 'Use xirang record ' + kind + ' <filename> --from <path>.');
  throw error;
}

function requireLiteralRecordKeys(document: Document): void {
  // Aliased or merged keys could hide competing values when YAML is converted to a JS mapping.
  visit(document, { Map: (_key, map) => {
    if (map.items.some(({ key }) => !isScalar(key) || typeof key.value !== 'string')) {
      fail('RECORD_DOCUMENT_MALFORMED', 'Cannot verify Decision Record fields without literal string keys.');
    }
  } });
}

function splitRecordHeader(content: string, sink?: null) {
  const header = splitFrontmatter(content, '', sink);
  if (header.ok) {
    const normalized = normalizeLineEndings(content);
    requireLiteralRecordKeys(parseDocument(normalized.slice(4, normalized.indexOf('\n---', 3))));
  }
  return header;
}

function readHeader(content: string, location: string) {
  try {
    const header = splitRecordHeader(content);
    if (!header.ok) fail('RECORD_DOCUMENT_MALFORMED', header.message);
    return { ...header, metadata: parseRecordMetadata(header.data) };
  } catch (error) {
    const lines = normalizeLineEndings(content).split('\n');
    const { closing: delimiter, damaged: marker } = frontmatterDelimiters(lines);
    const template = 'record.md';
    if (delimiter < 0) {
      const body = lines[0] === '---' ? lines.findIndex(line => /^schemaVersion:/.test(line)) : -1;
      const line = marker?.line ?? (body > 0 ? body + 1 : undefined);
      const failure = new RecordDocumentError('RECORD_DOCUMENT_MALFORMED', (error as Error).message).at(location, line);
      failure.repair = artifactRepair(template, REPAIR_USAGE);
      throw failure;
    }
    const issue = recordFormatError(error, content, location, template, REPAIR_USAGE, 2, lines.slice(1, delimiter).join('\n') + '\n');
    // Unknown header fields also prevent verifying the source of a repair.
    if (issue.code === 'RECORD_PAYLOAD_INVALID' && issue.repair) {
      issue.repair.agentPrompt = 'Ask the user to compare the header with the template and remove only confirmed obsolete fields. '
        + 'Preserve the binding, decisions and historical baseline. The Agent cannot edit the file directly or submit a repair for unverifiable metadata. '
        + 'For an active Record, inspect the original with `xirang record repair <filename>` and recheck with `xirang record check <filename>` after the user corrects it.';
    }
    throw issue;
  }
}

function isOlderSchemaVersion(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 && value < RECORD_SCHEMA_VERSION;
}

function readDecisionRecord<T = never>(source: string | Buffer, location: string, older?: (metadata: DecisionRecordMetadata, version: number) => T): DecisionRecordDocument | T {
  const content = typeof source === 'string' ? source : decodeRecord(source, location);
  const { metadata, body, bodyStartLine } = readHeader(content, location);
  const marker = body.indexOf(LEGACY_BASELINE);
  const yaml = marker < 0 ? body : body.slice(0, marker);
  try {
    const document = readYamlDocument(yaml);
    // Listing needs a literal, unambiguous top-level version, not an interpretation of old body fields.
    if (older && isMap(document.contents) && document.contents.items.every(({ key }) => isScalar(key) && typeof key.value === 'string')) {
      const version = document.contents.get('schemaVersion', true);
      if (isScalar(version) && isOlderSchemaVersion(version.value)
        && (marker < 0 || (version.value === 4 && /\n-->\s*$/.test(body)))) {
        return older(metadata, version.value);
      }
    }
    const payload = normalizeRecordPayload(yamlValue(document));
    if (marker >= 0) fail('RECORD_DOCUMENT_MALFORMED', 'Unexpected Semantic Model snapshot after the payload.');
    if (metadata.change && payload.context !== 'change') fail('RECORD_METADATA_INVALID', 'Only Change records can be bound', 'context');
    return { metadata, payload };
  } catch (error) {
    throw recordFormatError(error, content, location, 'record.md', REPAIR_USAGE, bodyStartLine, yaml);
  }
}

export function parseDecisionRecord(source: string | Buffer, location = 'Record'): DecisionRecordDocument {
  return readDecisionRecord(source, location);
}

export function parseRecordForListing(source: Buffer, location: string) {
  return readDecisionRecord(source, location, (metadata, unsupportedVersion) => ({ metadata, unsupportedVersion }));
}

function repairLegacyStructure(value: unknown): unknown {
  if (value === undefined) return value;
  const structure = record(value, 'structure');
  exactKeys(structure, [...STRUCTURE_KEYS, 'elementKinds'], 'structure');
  const requiresDecision = (field: string): never => {
    return fail('RECORD_PAYLOAD_INVALID', `Cannot preserve retired confirmation ${cliLiteral(field)} in the current structure; user adjudication is required.`);
  };
  if ('elementKinds' in structure && (!Array.isArray(structure.elementKinds) || structure.elementKinds.length)) {
    requiresDecision('structure.elementKinds');
  }
  if (Array.isArray(structure.relationshipKinds)) {
    for (const raw of structure.relationshipKinds) {
      const kind = record(raw, 'relationshipKinds');
      for (const field of ['sourceKinds', 'targetKinds']) if (field in kind) requiresDecision(`relationshipKinds.${field}`);
      exactKeys(kind, ['identity', 'removed'], 'relationshipKinds');
    }
  }
  const elements = Array.isArray(structure.elements) ? structure.elements.map(raw => {
    const element = record(raw, 'elements');
    if ('kind' in element) requiresDecision('elements.kind');
    exactKeys(element, ['identity', 'parent', 'definition', 'removed', 'title'], 'elements');
    const { title: _title, ...confirmed } = element;
    return confirmed;
  }) : structure.elements;
  return { elements, relationships: structure.relationships, relationshipKinds: structure.relationshipKinds };
}

/** Repair may discard known historical metadata, never unverified confirmations. */
export function assertRecordPreserved(source: string, candidate: DecisionRecordDocument): void {
  let part = 'metadata and binding';
  let original: DecisionRecordDocument;
  try {
    let text = normalizeLineEndings(source).replace(/^\uFEFF?---[ \t]*\n/, '---\n');
    if (!text.startsWith('---\n')) text = `---\n${text}`;
    if (!text.includes('\n---')) text = text.replace(/^schemaVersion:/m, '---\nschemaVersion:');
    const header = splitRecordHeader(text, null);
    if (!header.ok) fail('RECORD_DOCUMENT_MALFORMED', header.message);
    if (header.data.entity === 'confirmed-design-record') header.data.entity = DECISION_RECORD_ENTITY;
    const metadata = parseRecordMetadata(header.data);
    part = 'payload and decisions';
    const marker = header.body.indexOf(LEGACY_BASELINE);
    const yaml = marker < 0 ? header.body : header.body.slice(0, marker);
    const document = readYamlDocument(yaml, '', null);
    requireLiteralRecordKeys(document);
    const data = record(yamlValue(document), 'payload');
    if (marker >= 0) {
      if (data.schemaVersion !== 4 || !/\n-->\s*$/.test(header.body)) fail('RECORD_DOCUMENT_MALFORMED', 'Unrecognized trailing content');
      const snapshot = header.body.slice(marker + LEGACY_BASELINE.length).replace(/\n-->\s*$/, '');
      exactKeys(record(yamlValue(readYamlDocument(snapshot, '', null)), 'snapshot'), ['modelState', 'objects', 'reached'], 'snapshot');
    }
    if (data.schemaVersion === 4) delete data.relatedIdentities;
    if (data.schemaVersion === 4 || data.schemaVersion === 5) {
      data.structure = repairLegacyStructure(data.structure);
      data.schemaVersion = RECORD_SCHEMA_VERSION;
    }
    const payload = normalizeRecordPayload(data);
    original = { metadata, payload };
  } catch (error) {
    fail('RECORD_SOURCE_UNVERIFIABLE', `Cannot verify the original Decision Record ${part} (${cliLiteral((error as Error).message)}).`);
  }
  for (const key of ['metadata', 'payload'] as const) {
    if (!isDeepStrictEqual(original[key], candidate[key])) fail('RECORD_REPAIR_CONFLICT', `Repair must preserve original ${key}`);
  }
}

const openingDelimiter = /^---(\r\n|\n|\r)/;
const closingDelimiter = /(?:\r\n|\n|\r)---[ \t]*(?=\r\n|\n|\r|$)/;

/** Read only routing frontmatter, without decoding or validating the Record body. */
export function parseRecordRouting(bytes: Buffer, location = 'Record'): DecisionRecordMetadata {
  // latin1 keeps byte offsets, including around a damaged UTF-8 code unit.
  const raw = bytes.toString('latin1');
  const opening = openingDelimiter.exec(raw);
  // With a missing closing delimiter, stop at the payload boundary for diagnostics.
  const rest = raw.slice(opening?.[0].length);
  const boundary = opening && (closingDelimiter.exec(rest) ?? /^(?:---|schemaVersion:)[^\r\n]*/m.exec(rest));
  // Keep the opening newline even if there is no reliable end to the header.
  const end = opening ? opening[0].length + (boundary ? boundary.index + boundary[0].length : 0)
    : raw.split(/\r|\n/, 1)[0].length;
  return readHeader(decodeRecord(bytes.subarray(0, end), location), location).metadata;
}

/** Add routing metadata without rewriting any other bytes in a validated Record. */
export function insertRecordBinding(content: string, change: string): string {
  const opening = openingDelimiter.exec(content);
  if (!opening) fail('RECORD_DOCUMENT_MALFORMED', 'Missing opening delimiter');
  const start = opening[0].length;
  const rest = content.slice(start);
  const closing = closingDelimiter.exec(rest);
  if (!closing) fail('RECORD_DOCUMENT_MALFORMED', 'Missing closing delimiter');
  // Normalize bare CR for YAML without changing the offsets into the original header.
  const header = rest.slice(0, closing.index).replace(/\r(?!\n)/g, '\n');
  const map = parseDocument(header, { keepSourceTokens: true }).contents;
  const token = isMap(map) ? map.srcToken : undefined;
  const field = `change: ${renderScalar(change)}`;
  if (token?.type === 'flow-collection') {
    const offset = start + token.start.offset + 1;
    return content.slice(0, offset) + field + ', ' + content.slice(offset);
  }
  if (token?.type === 'block-map') {
    const offset = start + token.offset;
    return content.slice(0, offset) + field + opening[1] + ' '.repeat(token.indent) + content.slice(offset);
  }
  return fail('RECORD_DOCUMENT_MALFORMED', 'Cannot locate Record metadata mapping');
}

export function renderDecisionRecord(document: DecisionRecordDocument): string {
  const metadata = parseRecordMetadata(document.metadata as unknown as Record<string, unknown>);
  const payload = normalizeRecordPayload(document.payload);
  if (metadata.change && payload.context !== 'change') fail('RECORD_METADATA_INVALID', 'Only Change records can be bound');
  return [
    '---', `entity: ${metadata.entity}`,
    ...(metadata.change ? [`change: ${renderScalar(metadata.change)}`] : []),
    `semanticModelFingerprint: ${renderScalar(metadata.semanticModelFingerprint)}`,
    ...(metadata.baseCommit ? [`baseCommit: ${renderScalar(metadata.baseCommit)}`] : []),
    '---', stringifyYaml(payload, { lineWidth: 0 }),
  ].join('\n');
}

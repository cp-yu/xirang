import { cliLiteral } from '../../utils/cli-text.js';
import { diagnosticKey, yamlValue } from '../yaml-diagnostic.js';
import { isDeepStrictEqual } from 'node:util';
import { parseDocument, isMap, stringify as stringifyYaml } from 'yaml';
import { validateChangeName } from '../../utils/change-utils.js';
import { artifactRepair, invalidUtf8Line } from '../artifact-repair.js';
import { frontmatterDelimiters, normalizeLineEndings, readYamlDocument, renderScalar, splitFrontmatter } from '../model/frontmatter.js';
import { atRecordField, RecordDocumentError, recordFormatError } from './diagnostics.js';
import type { DecisionRecordDocument, DecisionRecordMetadata, DecisionRecordPayload, RecordEntry, RecordPatch, RecordStructure, RelevantSemanticModelBaseline } from './types.js';
import { DECISION_RECORD_ENTITY } from './types.js';

const RECORD_SCHEMA_VERSION = 4;
const BASELINE_OPEN = '<!-- XIRANG:SEMANTIC_MODEL_BASELINE';
const BASELINE_CLOSE = '-->';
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
type PayloadSource = 'input' | 'stored';

export const STRUCTURE_KEYS: readonly StructureKey[] = ['elements', 'relationships', 'elementKinds', 'relationshipKinds'];

/** Declared fields per structure type, in canonical order; identity fields first. */
export const STRUCTURE_FIELDS: Record<StructureKey, readonly string[]> = {
  elements: ['identity', 'kind', 'parent', 'definition'],
  relationships: ['source', 'kind', 'target'],
  elementKinds: ['identity', 'contract', 'root', 'parents', 'children'],
  relationshipKinds: ['identity', 'sourceKinds', 'targetKinds'],
};

const STORED_COMPATIBILITY_FIELDS: Partial<Record<StructureKey, readonly string[]>> = {
  elements: ['title'], elementKinds: ['contractFormat'],
};

export const STRUCTURE_KEY_FIELDS: Record<StructureKey, readonly string[]> = {
  elements: ['identity'], relationships: ['source', 'kind', 'target'], elementKinds: ['identity'], relationshipKinds: ['identity'],
};

function identityList(value: unknown, label: string): string[] {
  if (!Array.isArray(value)) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be an array.`);
  const result = value.map((item, i) => atRecordField([i], () => identity(item, label)));
  unique(result, label);
  return result;
}

function structureField(type: StructureKey, field: string, value: unknown, label: string): unknown {
  switch (field) {
    case 'definition': return text(value, label);
    case 'parent': return value === null ? null : identity(value, label);
    case 'contract':
      if (value !== 'required' && value !== 'optional') fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be \`required\` or \`optional\`.`);
      return value;
    case 'root':
      if (typeof value !== 'boolean') fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral(label)} must be \`true\` or \`false\`.`);
      return value;
    case 'parents': case 'children': case 'sourceKinds': case 'targetKinds': return identityList(value, label);
    default: return identity(value, `${type}.${field}`);
  }
}

export function structureKey(type: StructureKey, item: Record<string, unknown>): string {
  return STRUCTURE_KEY_FIELDS[type].map(field => item[field]).join('\u0000');
}

export function normalizeStructureItem(type: StructureKey, raw: unknown, source: PayloadSource | 'patch' = 'input'): Record<string, unknown> {
  const item = record(raw, type);
  // Stored compatibility is not an authored, clearable or comparable structure field.
  const extraKeys = source === 'stored' ? STORED_COMPATIBILITY_FIELDS[type] ?? []
    : source === 'patch' && type !== 'relationships' ? ['clear'] : [];
  exactKeys(item, [...STRUCTURE_FIELDS[type], 'removed', ...extraKeys], type);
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
  for (const key of extraKeys) if (key in item) result[key] = item[key];
  return result;
}

export function normalizeRecordStructure(value: unknown, source: PayloadSource = 'input'): RecordStructure {
  const data = value === undefined ? {} : record(value, 'structure');
  exactKeys(data, STRUCTURE_KEYS, 'structure');
  const result = {} as Record<StructureKey, Record<string, unknown>[]>;
  for (const type of STRUCTURE_KEYS) {
    const items = data[type] === undefined ? [] : data[type];
    if (!Array.isArray(items)) fail('RECORD_PAYLOAD_INVALID', `Field ${cliLiteral('structure.' + type)} must be an array.`, type);
    result[type] = items.map((item, i) => atRecordField([type, i], () => normalizeStructureItem(type, item, source)));
    atRecordField([type], () => unique(result[type].map(item => structureKey(type, item)), `structure.${type}`,
      ...(STRUCTURE_KEY_FIELDS[type].length === 1 ? STRUCTURE_KEY_FIELDS[type] : [])));
  }
  return result as unknown as RecordStructure;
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

export function normalizeRecordPayload(value: unknown, source: PayloadSource = 'input'): DecisionRecordPayload {
  const data = record(value, 'payload');
  if (data.schemaVersion !== RECORD_SCHEMA_VERSION) fail('RECORD_VERSION_UNSUPPORTED', `Unsupported Decision Record format; only \`schemaVersion\` ${cliLiteral(String(RECORD_SCHEMA_VERSION))} is supported.`, 'schemaVersion');
  exactKeys(data, ['schemaVersion', 'context', 'relatedIdentities', 'entries', 'structure'], 'payload');
  if (data.context !== 'build' && data.context !== 'change') fail('RECORD_PAYLOAD_INVALID', 'Field `context` must be `build` or `change`.', 'context');
  const relatedIdentities = data.relatedIdentities === undefined ? [] : atRecordField(['relatedIdentities'], () => identityList(data.relatedIdentities, 'relatedIdentities'));
  const rawEntries = data.entries === undefined ? [] : data.entries;
  if (!Array.isArray(rawEntries)) fail('RECORD_PAYLOAD_INVALID', 'Field `entries` must be an array.', 'entries');
  const entries = rawEntries.map((raw, i) => atRecordField(['entries', i], () => normalizeRecordEntry(raw)));
  atRecordField(['entries'], () => unique(entries.map(item => item.identity), 'entries', 'identity'));
  const structure = atRecordField(['structure'], () => normalizeRecordStructure(data.structure, source));
  if (!entries.length && STRUCTURE_KEYS.every(type => !structure[type].length)) fail('RECORD_PAYLOAD_EMPTY', 'A Decision Record requires at least one entry or structure object.');
  return { schemaVersion: RECORD_SCHEMA_VERSION, context: data.context, relatedIdentities, entries, structure };
}

export function parseRecordMetadata(data: Record<string, unknown>): DecisionRecordMetadata {
  if (data.entity === 'change-structural-definition') fail('RECORD_VERSION_UNSUPPORTED', 'Legacy structural records are unsupported; explicit user handling is required', 'entity');
  exactKeys(data, ['entity', 'change', 'semanticModelFingerprint'], 'metadata');
  if (data.entity !== DECISION_RECORD_ENTITY) fail('RECORD_METADATA_INVALID', `Field \`entity\` must be ${cliLiteral(DECISION_RECORD_ENTITY)}.`, 'entity');
  if (typeof data.semanticModelFingerprint !== 'string' || !/^[a-f0-9]{64}$/.test(data.semanticModelFingerprint)) fail('RECORD_METADATA_INVALID', 'Field `semanticModelFingerprint` must be a SHA-256 digest.', 'semanticModelFingerprint');
  if (data.change !== undefined && (typeof data.change !== 'string' || data.change === 'archive' || !validateChangeName(data.change).valid)) fail('RECORD_METADATA_INVALID', 'Field `change` must name an active Change.', 'change');
  return { entity: DECISION_RECORD_ENTITY, ...(data.change !== undefined ? { change: data.change } : {}), semanticModelFingerprint: data.semanticModelFingerprint };
}

function parseBaseline(value: unknown): RelevantSemanticModelBaseline {
  const data = record(value, 'baseline');
  exactKeys(data, ['modelState', 'objects', 'reached'], 'baseline');
  if (data.modelState !== 'absent' && data.modelState !== 'present') fail('RECORD_BASELINE_INVALID', 'Field `modelState` must be `absent` or `present`.', 'modelState');
  const objects = atRecordField(['objects'], () => record(data.objects, 'baseline.objects'));
  if (data.modelState === 'absent' && Object.keys(objects).length) fail('RECORD_BASELINE_INVALID', 'A baseline with `modelState: absent` cannot contain objects.', 'objects');
  if (data.reached === undefined) return { modelState: data.modelState, objects };
  const reached = atRecordField(['reached'], () => record(data.reached, 'baseline.reached'));
  if (data.modelState === 'absent') fail('RECORD_BASELINE_INVALID', 'A baseline with `modelState: absent` cannot contain `reached` digests.', 'reached');
  for (const [key, value] of Object.entries(reached)) {
    const fields = atRecordField(['reached', key], () => record(value, 'baseline.reached object'));
    for (const [field, hash] of Object.entries(fields)) {
      if (typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) {
        fail('RECORD_BASELINE_INVALID', 'Digests under `baseline.reached` must be hexadecimal SHA-256 strings.', 'reached', key, field);
      }
    }
  }
  return { modelState: data.modelState, objects, reached: reached as NonNullable<RelevantSemanticModelBaseline['reached']> };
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
    payload, baseline: { modelState: 'absent', objects: {} },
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

function readHeader(content: string, location: string) {
  const header = splitFrontmatter(content);
  try {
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

export function parseDecisionRecord(source: string | Buffer, location = 'Record'): DecisionRecordDocument {
  const content = typeof source === 'string' ? source : decodeRecord(source, location);
  const { metadata, body, bodyStartLine } = readHeader(content, location);
  const marker = `\n${BASELINE_OPEN}\n`;
  const markerIndex = body.indexOf(marker);
  const close = `\n${BASELINE_CLOSE}\n`;
  if (markerIndex < 0 || !body.endsWith(close)) {
    const lines = body.split('\n');
    const opening = lines.findIndex(line => line.startsWith(BASELINE_OPEN) || line.startsWith('modelState:'));
    const closing = lines.findIndex((line, index) => index > opening && line.trimEnd() === BASELINE_CLOSE);
    const index = markerIndex >= 0 && closing >= 0 ? closing : opening;
    const error = new RecordDocumentError('RECORD_DOCUMENT_MALFORMED', 'Missing Semantic Model baseline block')
      .at(location, index < 0 ? undefined : bodyStartLine + index);
    error.repair = artifactRepair('record.md', REPAIR_USAGE);
    throw error;
  }
  const payloadYaml = body.slice(0, markerIndex);
  const markerLine = bodyStartLine + payloadYaml.split('\n').length;
  let payload: DecisionRecordPayload;
  try {
    payload = normalizeRecordPayload(yamlValue(readYamlDocument(payloadYaml)), 'stored');
    if (metadata.change && payload.context !== 'change') fail('RECORD_METADATA_INVALID', 'Only Change records can be bound', 'context');
  } catch (error) {
    throw recordFormatError(error, content, location, 'record.md', REPAIR_USAGE, bodyStartLine, payloadYaml);
  }
  const baselineYaml = body.slice(markerIndex + marker.length, -close.length);
  try {
    const baseline = parseBaseline(yamlValue(readYamlDocument(baselineYaml)));
    return { metadata, payload, baseline };
  } catch (error) {
    throw recordFormatError(error, content, location, 'record.md', REPAIR_USAGE, markerLine + 1, baselineYaml);
  }
}

/** Only framing and the schema discriminator may differ. Never infer missing design or history from a candidate. */
export function assertRecordPreserved(source: string, candidate: DecisionRecordDocument): void {
  let part = 'metadata and binding';
  let original: DecisionRecordDocument;
  try {
    let text = normalizeLineEndings(source).replace(/^\uFEFF?---[ \t]*\n/, '---\n');
    if (!text.startsWith('---\n')) text = `---\n${text}`;
    if (!text.includes('\n---')) text = text.replace(/^schemaVersion:/m, '---\nschemaVersion:');
    const header = splitFrontmatter(text, '', null);
    if (!header.ok) fail('RECORD_DOCUMENT_MALFORMED', header.message);
    if (typeof header.data.entity === 'object' || header.data.entity === 'change-structural-definition') {
      fail('RECORD_METADATA_INVALID', 'Unknown Record entity');
    }
    header.data.entity = DECISION_RECORD_ENTITY;
    const metadata = parseRecordMetadata(header.data);
    part = 'historical baseline';
    const marker = new RegExp(`^${BASELINE_OPEN}[ \t]*\n`, 'm').exec(header.body);
    if (!marker) fail('RECORD_DOCUMENT_MALFORMED', 'Cannot locate original baseline');
    const baselineYaml = header.body.slice(marker.index + marker[0].length).replace(/\n-->\s*$/, '');
    const baseline = parseBaseline(yamlValue(readYamlDocument(baselineYaml, '', null)));
    part = 'payload and decisions';
    const data = record(yamlValue(readYamlDocument(header.body.slice(0, marker.index).replace(/\n$/, ''), '', null)), 'payload');
    if (typeof data.schemaVersion === 'object' && data.schemaVersion !== null) fail('RECORD_PAYLOAD_INVALID', 'Unknown schemaVersion structure');
    data.schemaVersion = RECORD_SCHEMA_VERSION;
    const payload = normalizeRecordPayload(data, 'stored');
    original = { metadata, payload, baseline };
  } catch (error) {
    fail('RECORD_SOURCE_UNVERIFIABLE', `Cannot verify the original Decision Record ${part} (${cliLiteral((error as Error).message)}).`);
  }
  for (const key of ['metadata', 'payload', 'baseline'] as const) {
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
  const payload = normalizeRecordPayload(document.payload, 'stored');
  const baseline = parseBaseline(document.baseline);
  if (metadata.change && payload.context !== 'change') fail('RECORD_METADATA_INVALID', 'Only Change records can be bound');
  return [
    '---', `entity: ${metadata.entity}`,
    ...(metadata.change ? [`change: ${renderScalar(metadata.change)}`] : []),
    `semanticModelFingerprint: ${renderScalar(metadata.semanticModelFingerprint)}`, '---',
    stringifyYaml(payload, { lineWidth: 0 }).trimEnd(), BASELINE_OPEN,
    stringifyYaml(baseline, { lineWidth: 0 }).trimEnd(), BASELINE_CLOSE, '',
  ].join('\n');
}

import { yamlValue } from '../yaml-diagnostic.js';
import { isAlias, isMap, isScalar, parse as parseYaml, parseDocument, visit, type Alias, type LineCounter, type Node } from 'yaml';
import { reportDiagnostic, reportFileWarningOnce } from '../../utils/output.js';
import { sourceLocation } from '../artifact-repair.js';
import type { EntityType, ModelDiagnostic } from './types.js';

export type FrontmatterResult =
  | { ok: true; data: Record<string, unknown>; body: string; bodyStartLine: number }
  | { ok: false; code: 'MALFORMED_FRONTMATTER'; message: string; body?: string };

/** Key order per entity type; `operation` and `entity` are always emitted first. */
const KEY_ORDER: Record<EntityType, readonly string[]> = {
  'element-declaration': ['identity', 'kind', 'parent', 'title', 'definition'],
  'element-kind': ['identity', 'contract', 'root', 'parents', 'children', 'nodePresentation'],
  'relationship-kind': ['identity', 'sourceKinds', 'targetKinds', 'presentation'],
  'authored-view': ['identity', 'include', 'exclude', 'of', 'title', 'autoLayout'],
};

export function frontmatterKeys(entity: EntityType): readonly string[] {
  return KEY_ORDER[entity];
}

export function supportsUserMetadata(entity: EntityType): boolean {
  return entity === 'element-declaration' || entity === 'element-kind';
}

/** Storage only: carry values from the validated source of this same unit, never from its semantic target. */
export function preserveUserMetadata(entity: EntityType, original: string, rendered: string): string {
  if (!supportsUserMetadata(entity)) return rendered;
  const lines = normalizeLineEndings(original).split('\n');
  const { closing } = frontmatterDelimiters(lines);
  // Keep typed nodes and aliases, not a JS object reconstructed from their values.
  const doc = parseDocument(lines.slice(1, closing).join('\n') + '\n', { intAsBigInt: true, logLevel: 'error' });
  if (!isMap(doc.contents)) throw new Error('Expected a frontmatter mapping for metadata preservation');
  const aliases = new Map<Alias, Node>();
  visit(doc, { Alias(_, alias) { aliases.set(alias, alias.resolve(doc)!); } });
  const fields = new Set(['entity', 'operation', ...frontmatterKeys(entity)]);
  doc.contents.items = doc.contents.items.filter(({ key }) => {
    const name = isAlias(key) ? aliases.get(key) : key;
    return !isScalar(name) || !fields.has(String(name.value));
  });
  if (!doc.contents.items.length) return rendered;
  doc.contents.flow = false;
  // An alias may refer to an anchor on a framework field that has just been removed.
  const retained = new Set<Node>();
  visit(doc, {
    Value(_, node) { if (node.anchor) retained.add(node); },
    Alias(_, alias) {
      const target = aliases.get(alias)!;
      if (!retained.has(target)) return target;
    },
  });
  // Number and Date may already have rounded the value. Preserve scalar text
  // while letting the YAML writer handle tags, anchors and collection layout.
  doc.schema.tags = doc.schema.tags.map(tag => {
    if (tag.collection || !/^tag:yaml\.org,2002:(int|float|timestamp)$/.test(tag.tag)) return tag;
    return {
      ...tag,
      stringify(node) {
        if (node.source === undefined) throw new Error('Missing YAML source for user metadata');
        return node.type === 'PLAIN' ? node.source : JSON.stringify(node.source);
      },
    };
  });
  const end = rendered.indexOf('\n---', 3) + 1;
  return rendered.slice(0, end) + doc.toString({ lineWidth: 0 }) + rendered.slice(end);
}

/** Fixed subfield order for the nested `nodePresentation` mapping. */
const NODE_PRESENTATION_KEY_ORDER = ['shape', 'color', 'border'] as const;

/** Fixed subfield order for the nested `presentation` mapping in relationship-kind. */
const RELATIONSHIP_PRESENTATION_KEY_ORDER = ['color', 'line', 'head', 'tail'] as const;

export function normalizeLineEndings(content: string): string {
  return content.replace(/\r\n?/g, '\n');
}

function malformed(message: string, body?: string): FrontmatterResult {
  return { ok: false, code: 'MALFORMED_FRONTMATTER', message, ...(body !== undefined ? { body } : {}) };
}

export type YamlWarningSink = (issue: ModelDiagnostic) => void;

// Parser warnings are advisory, not validation issues. Only a secondary read of
// already inspected bytes should explicitly skip reporting them (sink = null).
export function readYamlDocument(content: string, path = '', sink: ((issue: ModelDiagnostic, offset: number) => void) | null = issue =>
  reportDiagnostic({ ...issue, path, level: 'warning' }), lineCounter?: LineCounter) {
  const doc = parseDocument(content, { logLevel: 'error', lineCounter, prettyErrors: false });
  for (const { code, message, pos } of doc.warnings) sink?.({ level: 'WARNING', code, path, message }, pos[0]);
  if (doc.errors.length) throw doc.errors[0];
  return doc;
}

/** Standalone YAML or a header from a known file, with offsets in the original file. */
export function readFileYaml(content: string, file: string, source = content, start = 0) {
  return readYamlDocument(content, file, (issue, offset) => {
    reportFileWarningOnce({ ...issue, location: sourceLocation(source, start + offset) });
  }).toJS();
}

/** Follow splitFrontmatter: the first line starting with --- ends the search, even if malformed. */
export function frontmatterDelimiters(lines: readonly string[]) {
  const opening = lines[0]?.replace(/[\r\n]+$/, '');
  const closing = opening === '---' ? lines.findIndex((line, i) => i > 0 && line.startsWith('---')) : -1;
  const index = opening === '---' ? closing : 0;
  const marker = lines[index]?.replace(/[\r\n]+$/, '');
  if (!marker?.startsWith('---') || (index > 0 && /^---[ \t]*$/.test(marker))) return { closing };
  const damaged = { line: index + 1 };
  return { closing: -1, damaged };
}

export function splitFrontmatter(content: string, path?: string, sink?: YamlWarningSink | null): FrontmatterResult {
  const normalized = normalizeLineEndings(content);
  if (!normalized.startsWith('---\n')) return malformed('Unit is missing its frontmatter opening delimiter');
  const end = normalized.indexOf('\n---', 3);
  if (end === -1) return malformed('Frontmatter is missing its closing delimiter');
  const closingLineEnd = normalized.indexOf('\n', end + 1);
  const closingLine = normalized.slice(end + 1, closingLineEnd === -1 ? undefined : closingLineEnd);
  if (!/^---[ \t]*$/.test(closingLine)) return malformed('Frontmatter closing delimiter must be --- on its own line');

  const body = closingLineEnd === -1 ? '' : normalized.slice(closingLineEnd + 1);
  let data: unknown;
  try {
    data = yamlValue(readYamlDocument(normalized.slice(4, end + 1), path, sink));
  } catch (error) {
    return malformed(error instanceof Error ? error.message : 'Invalid YAML frontmatter', body);
  }
  if (data === null || data === undefined) data = {};
  if (typeof data !== 'object' || Array.isArray(data)) return malformed('Frontmatter must be a YAML mapping', body);

  const bodyStartLine = normalized.slice(0, end + 1).split('\n').length + 1;
  return { ok: true, data: data as Record<string, unknown>, body, bodyStartLine };
}

function isPlainSafe(value: string): boolean {
  if (value === '' || value !== value.trim()) return false;
  if (/[\u0000-\u001f\u007f]/.test(value)) return false;
  if (/^[-?:,[\]{}#&*!|>'"%@`]/.test(value)) return false;
  if (/:\s|\s#/.test(value) || value.endsWith(':')) return false;
  try {
    return parseYaml(value, { logLevel: 'error' }) === value;
  } catch {
    return false;
  }
}

export function renderScalar(value: unknown): string {
  return scalar(value);
}

function scalar(value: unknown): string {
  if (value === null) return 'null';
  if (typeof value === 'boolean' || typeof value === 'number') return String(value);
  const text = String(value);
  return isPlainSafe(text) ? text : JSON.stringify(text);
}

function renderMapping(key: string, obj: Record<string, unknown>): string {
  const keys = key === 'nodePresentation'
    ? NODE_PRESENTATION_KEY_ORDER.filter(k => k in obj)
    : key === 'presentation'
    ? RELATIONSHIP_PRESENTATION_KEY_ORDER.filter(k => k in obj)
    : Object.keys(obj);
  if (keys.length === 0) return `${key}: {}`;
  const lines = keys.map(k => `  ${k}: ${scalar(obj[k])}`);
  return `${key}:\n${lines.join('\n')}\n`;
}

function renderEntry(key: string, value: unknown): string {
  if (Array.isArray(value)) {
    if (value.length === 0) return `${key}: []\n`;
    return `${key}:\n${value.map(item => `  - ${scalar(item)}\n`).join('')}`;
  }
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    return renderMapping(key, value as Record<string, unknown>);
  }
  return `${key}: ${scalar(value)}\n`;
}

export function renderFrontmatter(entity: EntityType, values: Record<string, unknown>): string {
  let body = '';
  if (values.operation !== undefined) body += renderEntry('operation', values.operation);
  body += renderEntry('entity', entity);
  for (const key of KEY_ORDER[entity]) {
    if (values[key] === undefined) continue;
    body += renderEntry(key, values[key]);
  }
  return `---\n${body}---\n`;
}

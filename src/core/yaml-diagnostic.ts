import type { SourceLocation } from './semantic-diff.js';
import { isAlias, isMap, isNode, isScalar, isSeq, LineCounter, parseDocument, visit, type Document } from 'yaml';

// Aliases and literal keys can share a display name. Capture their positions
// before converting resolved keys to safe diagnostic labels.
export interface KeySource { field: string; offset?: number }
const keySources = new WeakMap<object, Map<string, KeySource>>();

export function diagnosticKeySource(owner: object, key: string): KeySource {
  return keySources.get(owner)?.get(key) ?? { field: key };
}

export function diagnosticKey(owner: unknown, key: string): string {
  return owner && typeof owner === 'object' ? diagnosticKeySource(owner, key).field : key;
}

export function yamlValue(document: Document): unknown {
  const result: unknown = document.toJS();
  let hasAliasKey = false;
  visit(document, { Alias(key) {
    if (key === 'key') {
      hasAliasKey = true;
      return visit.BREAK;
    }
  } });
  if (!hasAliasKey) return result;

  const collected = new WeakSet<object>();
  const resolve = (node: unknown) => isAlias(node) ? node.resolve(document) : node;
  function collect(input: unknown, value: unknown) {
    if (!value || typeof value !== 'object' || collected.has(value)) return;
    collected.add(value);
    const node = resolve(input);
    if (isSeq(node) && Array.isArray(value)) {
      node.items.forEach((child, i) => collect(child, value[i]));
      return;
    }
    if (!isMap(node)) return;
    const owner = value as Record<string, unknown>;
    const keys = new Map<string, KeySource>();
    // Direct keys take precedence over YAML 1.1 merges. Earlier merge sources win.
    function mapping(source: unknown) {
      const map = resolve(source);
      if (!isMap(map)) return;
      const merges: unknown[] = [];
      for (const { key, value: child } of map.items) {
        const scalar = resolve(key);
        if (!isScalar(scalar)) continue;
        if (typeof scalar.value === 'symbol' && scalar.value.description === '<<') {
          const merged = resolve(child);
          if (isSeq(merged)) merges.push(...merged.items);
          else merges.push(merged);
          continue;
        }
        const name = String(scalar.value ?? '');
        if (keys.has(name) || !Object.hasOwn(owner, name)) continue;
        keys.set(name, { field: isAlias(key) ? '*' + key.source : name, offset: isNode(key) ? key.range?.[0] : undefined });
        collect(child, owner[name]);
      }
      merges.forEach(mapping);
    }
    mapping(node);
    if (keys.size) keySources.set(owner, keys);
  }
  collect(document.contents, result);
  return result;
}

/** Map normalized section coordinates back to the original file, including CRLF and UTF-8. */
export function yamlPosition(
  source: string, field: readonly (string | number)[] = [], offset?: number, raw = source, startLine = 1,
): { line?: number; location?: SourceLocation } {
  return yamlLocator(source, raw, startLine)(field, offset);
}

/** Resolve multiple paths in one source without reparsing YAML for every diagnostic. */
export function yamlLocator(source: string, raw = source, startLine = 1) {
  const counter = new LineCounter();
  const document = parseDocument(source, { lineCounter: counter, prettyErrors: false, logLevel: 'silent' });
  const lines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const byteOffsets = [0];
  for (const line of lines) byteOffsets.push(byteOffsets.at(-1)! + Buffer.byteLength(line));
  const keys = new Map<string, number>();
  if (isMap(document.contents)) {
    for (const { key } of document.contents.items) {
      if (isNode(key) && key.range) keys.set(String(key), key.range[0]);
    }
  }
  return (field: readonly (string | number)[] = [], offset?: number): { line?: number; location?: SourceLocation } => {
    let index: number | undefined = offset ?? document.errors[0]?.pos[0];
    if (index === undefined && field.length === 1 && isMap(document.contents)) {
      index = keys.get(String(field[0]));
    } else if (index === undefined && field.length) {
      const parent = document.getIn(field.slice(0, -1), true);
      const node = isMap(parent) ? parent.items.find(pair => String(pair.key) === field.at(-1))?.key
        : document.getIn(field, true);
      if (isNode(node)) index = node.range?.[0];
    }
    if (index === undefined || index < 0 || index > source.length) return {};
    const position = counter.linePos(index);
    const line = startLine + position.line - 1;
    const prefix = lines[line - 1]?.slice(0, position.col - 1) ?? '';
    return { line, location: { line, column: position.col, offset: byteOffsets[line - 1] + Buffer.byteLength(prefix) } };
  };
}

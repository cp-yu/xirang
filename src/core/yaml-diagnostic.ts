import type { SourceLocation } from './semantic-diff.js';
import { isAlias, isMap, isNode, isScalar, isSeq, LineCounter, parseDocument, visit, type Document } from 'yaml';

// A converted JS key no longer distinguishes an alias from a literal scalar.
// Keep only the source spelling of alias keys, scoped to the owning mapping.
const aliasKeys = new WeakMap<object, Map<string, string>>();

export function diagnosticKey(owner: unknown, key: string): string {
  return owner && typeof owner === 'object' ? aliasKeys.get(owner)?.get(key) ?? key : key;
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
    const keys = new Map<string, string>();
    const seen = new Set<string>();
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
        if (seen.has(name) || !Object.hasOwn(owner, name)) continue;
        seen.add(name);
        if (isAlias(key)) keys.set(name, '*' + key.source);
        collect(child, owner[name]);
      }
      merges.forEach(mapping);
    }
    mapping(node);
    if (keys.size) aliasKeys.set(owner, keys);
  }
  collect(document.contents, result);
  return result;
}

/** Map normalized section coordinates back to the original file, including CRLF and UTF-8. */
export function yamlPosition(
  source: string, field: readonly (string | number)[] = [], offset?: number, raw = source, startLine = 1,
): { line?: number; location?: SourceLocation } {
  const counter = new LineCounter();
  const document = parseDocument(source, { lineCounter: counter, prettyErrors: false, logLevel: 'silent' });
  const syntax = offset ?? document.errors[0]?.pos[0];
  function locate(index: number) {
    if (index < 0 || index > source.length) return {};
    const position = counter.linePos(index);
    const line = startLine + position.line - 1;
    const before = raw.split(/(?<=\n)|(?<=\r)(?!\n)/).slice(0, line - 1).join('');
    const prefix = raw.slice(0, before.length + position.col - 1);
    return { line, location: { line, column: position.col, offset: Buffer.byteLength(prefix) } };
  }
  if (syntax !== undefined) return locate(syntax);
  // An empty YAML path selects the document root, even for conversion errors elsewhere.
  if (!field.length) return {};
  const parent = document.getIn(field.slice(0, -1), true);
  const node = isMap(parent) ? parent.items.find(pair => String(pair.key) === field.at(-1))?.key
    : document.getIn(field, true);
  if (isNode(node) && node.range) return locate(node.range[0]);
  return {};
}

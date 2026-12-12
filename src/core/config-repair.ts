import { unclosedFlow, yamlValueEnd } from './yaml-diagnostic.js';
import { isAlias, isCollection, isMap, isNode, isScalar, isSeq, visit, YAMLMap, Pair, type Document } from 'yaml';
import { artifactRepair } from './artifact-repair.js';
import { serializeConfig } from './config-prompts.js';

let projectTemplate: string | undefined;

export function projectRepair(fragment?: string, scope?: 'uncertain' | 'base64') {
  projectTemplate ??= serializeConfig({ schema: 'semantic-model' });
  return artifactRepair(fragment, projectTemplate,
    'Verify user authorization before editing the active file. Preserve unrelated values, comments and layout. Run xirang config check after the repair and report the changes and result.', scope);
}

/** Prefer a single failed pair when a flow-style line also contains unrelated settings. */
function failureFragment(source: string, document: Document, offset: number): string | undefined {
  if (offset >= source.length) offset = source.trimEnd().length;
  const start = Math.max(source.lastIndexOf('\n', offset - 1), source.lastIndexOf('\r', offset - 1)) + 1;
  const line = source.slice(start).split(/\r\n?|\n/, 1)[0];
  let fragment: string | undefined;
  visit(document, {
    Pair(_, pair) {
      // A parent collection may contain unrelated siblings. Only quote a leaf pair.
      if (isCollection(pair.value) || !isNode(pair.key) || !pair.key.range) return;
      const [from, keyEnd] = pair.key.range;
      const to = yamlValueEnd(pair.value) ?? keyEnd;
      if (from === keyEnd || from > offset || !to || to < offset) return;
      if (from >= start && to <= start + line.length) {
        fragment = source.slice(from, to);
      }
    },
  });
  if (fragment) return fragment;
  return undefined;
}

/** Conversion errors have no offset. Locate the failing alias or merge in the parsed source. */
export function yamlErrorFragment(source: string, document: Document, error: unknown) {
  const syntax = document.errors[0];
  if (syntax) {
    const offset = syntax.pos[0];
    const flow = unclosedFlow(source, document, offset);
    if (flow) return { fragment: flow.fragment, scope: 'uncertain' as const };
    const end = syntax.pos[1];
    if (offset >= end || end > source.length) return {};
    // The parser range excludes following comments, even for quoted or multi-word tokens.
    const token = source.slice(offset, end);
    return token.trim() ? { fragment: token } : {};
  }
  let fragment: string | undefined;
  visit(document, (_, node) => {
    const alias = isAlias(node) && error instanceof ReferenceError && !node.resolve(document);
    const merge = isScalar(node) && node.source === '<<' && !(error instanceof ReferenceError);
    if (!alias && !merge) return;
    if (node.range) {
      const [start, end] = node.range;
      fragment = failureFragment(source, document, start) ?? source.slice(start, end);
    }
    return visit.BREAK;
  });
  return { fragment };
}

/** Find the source of a converted field, including values inherited from YAML merge maps. */
function sourcePair(document: Document, node: unknown, key: PropertyKey, seen = new Set<unknown>(), merged = false): Pair | undefined {
  if (isAlias(node)) node = node.resolve(document);
  if (!isMap(node) || seen.has(node)) return;
  seen.add(node);
  // Direct YAML maps stringify collection keys in flow style. Merge sources first become JS Maps.
  for (let i = node.items.length - 1; i >= 0; i--) {
    const pair = node.items[i];
    if (!isNode(pair.key)) continue;
    if (isScalar(pair.key)) {
      if (String(pair.key.value ?? '') === String(key)) return pair;
      continue;
    }
    const probe = new YAMLMap();
    probe.items = [new Pair(pair.key)];
    try {
      const converted = probe.toJS(document, { mapAsMap: merged });
      const name = merged ? String(converted.keys().next().value) : Object.keys(converted)[0];
      if (name === String(key)) return pair;
    } catch { return; }
  }
  for (const pair of node.items) {
    if (!isScalar(pair.key) || pair.key.source !== '<<') continue;
    for (const map of isSeq(pair.value) ? pair.value.items : [pair.value]) {
      const match = sourcePair(document, map, key, seen, true);
      if (match) return match;
    }
  }
}

/** Slice the original pair or sequence item. Hook names and extension keys may contain dots. */
export function fieldFragment(source: string, document: Document, parts: readonly PropertyKey[]): string | undefined {
  let node = document.contents;
  let start = node?.range?.[0] ?? 0;
  for (const key of parts) {
    if (isAlias(node)) node = node.resolve(document) ?? null;
    if (isMap(node)) {
      const pair = sourcePair(document, node, key);
      if (!pair || !isNode(pair.key)) return;
      start = pair.key.range?.[0] ?? start;
      node = isNode(pair.value) ? pair.value : null;
    } else if (isSeq(node)) {
      const item = node.items[Number(key)];
      node = isNode(item) ? item : null;
      start = node?.range?.[0] ?? start;
    } else break;
  }
  if (!node?.range) return failureFragment(source, document, start);
  return source.slice(start, yamlValueEnd(node) ?? node.range[1]).trimEnd();
}

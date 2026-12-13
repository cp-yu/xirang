import { beforeComment, duplicateKeyRange, sequenceItemRange, unclosedYaml, yamlValueEnd } from './yaml-diagnostic.js';
import { isAlias, isCollection, isMap, isNode, isScalar, isSeq, visit, YAMLMap, YAMLSeq, Pair, Scalar, type Document } from 'yaml';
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
export function yamlErrorFragment(source: string, document: Document, error: unknown): {
  fragment?: string; scope?: 'uncertain'; line?: number;
} {
  const syntax = document.errors[0];
  if (syntax) {
    const repeated = duplicateKeyRange(document);
    if (repeated) {
      const { start, end } = repeated;
      const limit = beforeComment(document.contents?.srcToken, end, start);
      return { fragment: source.slice(start, limit).trimEnd(), line: source.slice(0, start).split(/\r\n?|\n/).length,
        ...(limit < end && { scope: 'uncertain' }) };
    }
    const offset = syntax.pos[0];
    const unclosed = unclosedYaml(source, document, offset);
    if (unclosed) return { fragment: unclosed.fragment, scope: 'uncertain' as const };
    const end = syntax.pos[1];
    if (offset >= end || end > source.length) return {};
    // The parser range excludes following comments, even for quoted or multi-word tokens.
    const token = source.slice(offset, end);
    return token.trim() ? { fragment: token } : {};
  }
  if (error instanceof Error && error.message === 'Merge sources must be maps or map aliases') {
    return mergeFailure(source, document);
  }
  let fragment: string | undefined;
  if (error instanceof ReferenceError) visit(document, (_, node) => {
    if (!isAlias(node) || node.resolve(document)) return;
    if (node.range) {
      const [start, end] = node.range;
      fragment = failureFragment(source, document, start) ?? source.slice(start, end);
    }
    return visit.BREAK;
  });
  return { fragment };
}

/** Only a resolved merge key can fail this conversion. Avoid guessing between invalid sources. */
function mergeFailure(source: string, document: Document) {
  const resolve = (value: unknown) => isAlias(value) ? value.resolve(document) : value;
  const failures = new Map<number, number>();
  visit(document, {
    Pair(_, { key, value }) {
      if (!isScalar(key) || !key.addToJSMap || !key.range) return;
      const merged = resolve(value);
      if (isSeq(merged)) {
        for (const [index, item] of merged.items.entries()) {
          if (isMap(resolve(item))) continue;
          const range = sequenceItemRange(merged, index);
          if (range) failures.set(range.start, range.end);
          break;
        }
      } else if (!isMap(merged)) {
        failures.set(key.range[0], yamlValueEnd(value) ?? key.range[1]);
      }
    },
  });
  if (failures.size !== 1) return {};
  const [[start, end]] = failures;
  const limit = beforeComment(document.contents?.srcToken, end, start);
  return { fragment: source.slice(start, limit).trimEnd(), ...(limit < end && { scope: 'uncertain' as const }) };
}

/** Replay YAML's own key conversion and merge precedence with the source pairs as values. */
function sourcePair(document: Document, node: YAMLMap, key: PropertyKey): Pair | undefined {
  const active = new Set<unknown>();
  function sources(input: unknown): YAMLMap | YAMLSeq {
    const value = isAlias(input) ? input.resolve(document) : input;
    if (active.has(value)) throw new Error('Cyclic YAML merge');
    active.add(value);
    try {
      if (isSeq(value)) {
        const sequence = new YAMLSeq();
        sequence.items = value.items.map(sources);
        return sequence;
      }
      if (!isMap(value)) throw new Error('Unknown YAML merge source');
      const map = new YAMLMap();
      map.items = value.items.map(pair => new Pair(pair.key,
        isNode(pair.key) && pair.key.addToJSMap ? sources(pair.value) : new Scalar(pair)));
      return map;
    } finally {
      active.delete(value);
    }
  }
  try {
    const converted = sources(node).toJS(document);
    return Object.hasOwn(converted, key) ? converted[key] : undefined;
  } catch {
    // A failed conversion gives no reliable address for the diagnostic.
    return;
  }
}

/** Slice the original pair or sequence item. Hook names and extension keys may contain dots. */
export function fieldRepair(source: string, document: Document, parts: readonly PropertyKey[]) {
  let node = document.contents;
  let start = node?.range?.[0] ?? 0;
  let itemEnd: number | undefined;
  for (const [index, key] of parts.entries()) {
    if (isAlias(node)) node = node.resolve(document) ?? null;
    if (isMap(node)) {
      const pair = sourcePair(document, node, key);
      if (!pair || !isNode(pair.key)) return projectRepair();
      start = pair.key.range?.[0] ?? start;
      node = isNode(pair.value) ? pair.value : null;
    } else if (isSeq(node)) {
      if (index === parts.length - 1) {
        const range = sequenceItemRange(node, Number(key));
        if (!range) return projectRepair();
        start = range.start;
        itemEnd = range.end;
        break;
      }
      const item = node.items[Number(key)];
      node = isNode(item) ? item : null;
      start = node?.range?.[0] ?? start;
    } else break;
  }
  if (!node?.range) return projectRepair(failureFragment(source, document, start));
  const end = itemEnd ?? yamlValueEnd(node) ?? node.range[1];
  const limit = beforeComment(document.contents?.srcToken, end, start);
  return projectRepair(source.slice(start, limit).trimEnd(), limit < end ? 'uncertain' : undefined);
}

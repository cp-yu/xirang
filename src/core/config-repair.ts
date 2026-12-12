import { isAlias, isCollection, isMap, isNode, isScalar, isSeq, visit, type Document, type Pair } from 'yaml';
import { artifactRepair } from './artifact-repair.js';
import { serializeConfig } from './config-prompts.js';

let projectTemplate: string | undefined;

export function projectRepair(fragment: string) {
  projectTemplate ??= serializeConfig({ schema: 'semantic-model' });
  return artifactRepair(fragment, projectTemplate,
    'Verify user authorization before editing the active file. Preserve unrelated values, comments and layout. Run xirang config check after the repair and report the changes and result.');
}

/** Prefer a single failed pair when a flow-style line also contains unrelated settings. */
export function failureFragment(source: string, document: Document, offset: number): string {
  if (offset >= source.length) offset = source.trimEnd().length;
  const start = source.lastIndexOf('\n', offset - 1) + 1;
  const line = source.slice(start).split(/\r?\n/, 1)[0];
  let fragment: string | undefined;
  visit(document, {
    Pair(_, pair) {
      if (!isNode(pair.key) || !pair.key.range) return;
      const [from, keyEnd] = pair.key.range;
      const to = isNode(pair.value) ? pair.value.range?.[1] : keyEnd;
      if (from === keyEnd || from > offset || !to || to < offset) return;
      if (from >= start && to <= start + line.length && (source.slice(start, from).trim() || source.slice(to, start + line.length).trim())) {
        fragment = source.slice(from, to);
      }
    },
  });
  if (fragment) return fragment;
  // A stray token or trailing comma can fall outside every parsed pair.
  if (line.includes(',') && line.includes(':')) {
    const from = line.lastIndexOf(',', offset - start - 1);
    const to = line.indexOf(',', offset - start);
    if (from !== -1 || to !== -1) return line.slice(Math.max(0, from), to < 0 ? undefined : to + 1);
  }
  return line;
}

/** Conversion errors have no offset. Locate the failing alias or merge in the parsed source. */
export function yamlErrorFragment(source: string, document: Document, error: unknown): string {
  const syntax = document.errors[0];
  if (syntax) {
    let offset = syntax.pos[0];
    // A missing flow delimiter is reported at the next block's start.
    if (syntax.code === 'BAD_INDENT' && source[offset - 1] === '\n') offset--;
    return failureFragment(source, document, offset);
  }
  let offset = 0;
  visit(document, (_, node) => {
    const alias = isAlias(node) && error instanceof ReferenceError;
    const merge = isScalar(node) && node.source === '<<' && !(error instanceof ReferenceError);
    if (!alias && !merge) return;
    offset = node.range?.[0] ?? 0;
    if (!isAlias(node) || !node.resolve(document)) return visit.BREAK;
  });
  return failureFragment(source, document, offset);
}

/** Find the source of a converted field, including values inherited from YAML merge maps. */
function sourcePair(document: Document, node: unknown, key: PropertyKey, seen = new Set<unknown>()): Pair | undefined {
  if (isAlias(node)) node = node.resolve(document);
  if (!isMap(node) || seen.has(node)) return;
  seen.add(node);
  for (const pair of node.items) {
    const name = isAlias(pair.key) ? pair.key.resolve(document) : pair.key;
    if (isScalar(name) && String(name.value ?? '') === String(key)) return pair;
  }
  for (const pair of node.items) {
    if (!isScalar(pair.key) || pair.key.source !== '<<') continue;
    for (const map of isSeq(pair.value) ? pair.value.items : [pair.value]) {
      const match = sourcePair(document, map, key, seen);
      if (match) return match;
    }
  }
  // A complex key has been converted to a string by YAML; do not quote a sibling instead.
  return node.items.find(pair => isCollection(pair.key));
}

/** Slice the original pair or sequence item. Hook names and extension keys may contain dots. */
export function fieldFragment(source: string, document: Document, parts: readonly PropertyKey[]): string {
  let node = document.contents;
  let start = node?.range?.[0] ?? 0;
  for (const key of parts) {
    if (isAlias(node)) node = node.resolve(document) ?? null;
    if (isMap(node)) {
      const pair = sourcePair(document, node, key);
      if (!pair || !isNode(pair.key)) return failureFragment(source, document, start);
      start = pair.key.range?.[0] ?? start;
      node = isNode(pair.value) ? pair.value : null;
    } else if (isSeq(node)) {
      const item = node.items[Number(key)];
      node = isNode(item) ? item : null;
      start = node?.range?.[0] ?? start;
    } else break;
  }
  if (!parts.length || !node?.range) return failureFragment(source, document, start);
  return source.slice(start, node.range[1]).trimEnd();
}

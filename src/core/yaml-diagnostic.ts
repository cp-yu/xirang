import { CST, isAlias, isCollection, isMap, isNode, isPair, isSeq, parseDocument, visit, type Document } from 'yaml';

/** Comments may belong to the item prefix, separator, key or value, including nested collections. */
function beforeComment(token: CST.FlowCollection, end: number): number {
  CST.visit({ start: [], value: token }, ({ start, key, sep, value }) => {
    for (const parts of [start, sep, key && 'end' in key && key.end, value && 'end' in value && value.end]) {
      const comment = parts && parts.find(part => part.type === 'comment');
      if (comment) end = Math.min(end, comment.offset);
    }
  });
  return end;
}

/** YAML reports a missing flow delimiter at the next block or EOF, even
 * after unrelated comments. Use the unclosed collection's actual opener. */
export function unclosedFlow(source: string, document: Document, offset: number) {
  let result: { fragment: string; start: number } | undefined;
  visit(document, (_, node, path) => {
    if (!isCollection(node) || !node.range || !node.flow) return;
    const token = node.srcToken;
    if (token?.type !== 'flow-collection' || token.end.some(t => t.type === 'flow-map-end' || t.type === 'flow-seq-end')) return;
    const [open, end] = node.range;
    if (open > offset || end < offset) return;
    const pair = path.at(-1);
    const key = isPair(pair) && pair.value === node && isNode(pair.key) ? pair.key.range?.[0] : undefined;
    const from = key !== undefined && !/[\r\n]/.test(source.slice(key, open)) ? key : open;
    const line = source.slice(from, beforeComment(token, end)).split(/\r\n?|\n/, 1)[0];
    result = { fragment: line.trimEnd(), start: from };
  });
  return result;
}

export function normalizedOffset(raw: string, normalized: string, offset: number): number {
  const prefix = normalized.slice(0, offset);
  const line = prefix.split('\n').length - 1;
  const column = offset - (prefix.lastIndexOf('\n') + 1);
  const rawLines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  return rawLines.slice(0, line).join('').length + column;
}

/** The failing pair starts at its own key. Missing keys belong to the nearest mapping. */
function sourceRange(document: Document, path: readonly (string | number)[]) {
  let node: unknown = document.contents;
  let start = document.contents?.range?.[0];
  for (const key of path) {
    if (isAlias(node)) node = node.resolve(document);
    if (isMap(node)) {
      const pair = node.items.find(item => String(item.key) === key);
      if (!pair) {
        if (node.range) return { start: node.range[0], end: node.range[1], uncertain: true };
        return;
      }
      if (!isNode(pair.key) || !pair.key.range) return;
      start = pair.key.range[0];
      // A flow mapping can contain a bare key without any value node.
      if (pair.value == null) return { start, end: pair.key.range[1], uncertain: false };
      node = pair.value;
    } else if (isSeq(node) && typeof key === 'number') {
      node = node.items[key];
      start = isNode(node) ? node.range?.[0] : undefined;
    } else return;
  }
  if (start !== undefined && isNode(node) && node.range) return { start, end: node.range[1], uncertain: !path.length };
}

/** Revisit only failed documents. Parser offsets refer to normalized text. */
export function yamlEvidence(raw: string, path: readonly (string | number)[] = [], sourceOffset?: number) {
  const yaml = raw.replace(/\r\n?/g, '\n');
  const document = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true, prettyErrors: false });
  const lineAt = (start: number) => yaml.slice(0, start).split('\n').length;
  const slice = (start: number, end: number, uncertain = false) => ({
    fragment: raw.slice(normalizedOffset(raw, yaml, start), normalizedOffset(raw, yaml, end)).trimEnd(),
    line: lineAt(start), uncertain,
  });
  const syntax = document.errors[0];
  if (syntax) {
    const [start, end] = syntax.pos;
    const flow = unclosedFlow(yaml, document, sourceOffset ?? start);
    if (flow) return { fragment: flow.fragment, line: lineAt(flow.start), uncertain: true };
    if (start < end && end <= yaml.length) return slice(start, end);
    return { line: lineAt(start) };
  }
  // Conversion can fail after a successful parse, without an error offset.
  let alias: ReturnType<typeof slice> | undefined;
  visit(document, (_, node) => {
    if (isAlias(node) && node.range && !node.resolve(document)) {
      alias = slice(node.range[0], node.range[1]);
      return visit.BREAK;
    }
  });
  if (alias) return alias;
  const range = sourceRange(document, path);
  if (range) {
    // A missing top-level field can otherwise expose all entries or a baseline snapshot.
    if (range.uncertain && isMap(document.contents) && range.start === document.contents.range?.[0]) {
      const nested = document.contents.items.find(({ value }) => isCollection(value) && value.items.length);
      if (isNode(nested?.key) && nested.key.range) return slice(nested.key.range[0], nested.key.range[1], true);
    }
    return slice(range.start, range.end, range.uncertain);
  }
  return { line: 1, empty: !document.contents };
}

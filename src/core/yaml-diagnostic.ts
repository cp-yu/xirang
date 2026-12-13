import { CST, Lexer, isAlias, isCollection, isMap, isNode, isPair, isSeq, parseDocument, visit, type Document, type YAMLSeq } from 'yaml';

/** Comments may belong to the item prefix, separator, key or value, including nested collections. */
export function beforeComment(token: CST.Token | undefined, end: number, from = 0): number {
  if (!token) return end;
  CST.visit({ start: [], value: token }, ({ start, key, sep, value }) => {
    for (const parts of [start, sep, key && 'end' in key && key.end, value && 'end' in value && value.end,
      key?.type === 'block-scalar' && key.props, value?.type === 'block-scalar' && value.props]) {
      const comment = parts && parts.find(part => part.type === 'comment' && part.offset >= from);
      if (comment) end = Math.min(end, comment.offset);
    }
  });
  return end;
}

/** DUPLICATE_KEY points to the first character of the repeated key. */
function duplicateKeyRange(document: Document) {
  const error = document.errors[0];
  if (error?.code !== 'DUPLICATE_KEY') return;
  let range: { start: number; end: number } | undefined;
  visit(document, {
    Pair(_, { key }) {
      if (!isNode(key) || !key.range || key.range[0] !== error.pos[0]) return;
      range = { start: key.range[0], end: key.range[1] };
      return visit.BREAK;
    },
  });
  return range;
}

/** A missing delimiter may be reported at EOF. Limit evidence to the opener's line. */
function unclosedYaml(source: string, document: Document, offset: number) {
  let result: { start: number; end: number } | undefined;
  visit(document, (_, node, path) => {
    if (!isNode(node) || !node.range) return;
    const token = node.srcToken;
    if (token?.type === 'flow-collection') {
      // Like the parser, check the first closing token against this collection's opener.
      if (token.end[0]?.source === (isMap(node) ? '}' : ']')) return;
    } else if (token?.type === 'single-quoted-scalar' || token?.type === 'double-quoted-scalar') {
      if (document.errors[0]?.code !== 'MISSING_CHAR' || token.offset + token.source.length !== offset) return;
    } else return;
    const [open, end] = node.range;
    // Earlier errors inside the collection (such as a missing comma) have their own location.
    if (end !== offset) return;
    const pair = path.at(-1);
    const key = isPair(pair) && pair.value === node && isNode(pair.key) ? pair.key.range?.[0] : undefined;
    const from = key !== undefined && !/[\r\n]/.test(source.slice(key, open)) ? key : open;
    const line = source.slice(from, beforeComment(token, end)).split(/\r\n?|\n/, 1)[0];
    result = { start: from, end: from + line.trimEnd().length };
  });
  return result;
}

/** A parser span may cover a whole block or document. Keep only the token at its start. */
function yamlSyntaxRange(source: string, document: Document, sourceOffset?: number): {
  start: number; end: number; uncertain?: boolean;
} | undefined {
  const syntax = document.errors[0];
  if (!syntax) return;
  const repeated = duplicateKeyRange(document);
  if (repeated) return repeated;
  const [start, end] = syntax.pos;
  if (syntax.code === 'MISSING_CHAR' || syntax.code === 'BAD_INDENT') {
    const unclosed = unclosedYaml(source, document, sourceOffset ?? start);
    if (unclosed) return { ...unclosed, uncertain: true };
  }
  let offset = 0;
  let scalar = false;
  for (const token of new Lexer().lex(source)) {
    // Lexer control tokens consume no source. The token after SCALAR is literal text.
    if (!scalar && (token === CST.DOCUMENT || token === CST.FLOW_END || token === CST.SCALAR)) {
      scalar = token === CST.SCALAR;
      continue;
    }
    const next = offset + token.length;
    if (start < next) {
      if (!scalar && CST.tokenType(token) === 'comment') break;
      const limit = Math.min(end, next);
      const span = source.slice(start, limit);
      const stop = /^\s+$/.test(span) ? limit : start + span.split(/\r\n?|\n/, 1)[0].length;
      return { start, end: stop, uncertain: start !== offset || stop < end || stop < next };
    }
    scalar = false;
    offset = next;
  }
  return { start, end: start };
}

/** Syntax tokens may consist entirely of whitespace. Preserve the selected bytes. */
export function yamlSyntaxEvidence(source: string, document: Document, raw = source, sourceOffset?: number) {
  const range = yamlSyntaxRange(source, document, sourceOffset);
  if (!range) return;
  const { start, end } = range;
  const limit = beforeComment(document.contents?.srcToken, end, start);
  const original = (offset: number) => raw === source ? offset : normalizedOffset(raw, source, offset);
  return {
    line: source.slice(0, start).split(/\r\n?|\n/).length,
    fragment: raw.slice(original(start), original(limit)),
    uncertain: !!range.uncertain || limit < end,
  };
}

export function normalizedOffset(raw: string, normalized: string, offset: number): number {
  const prefix = normalized.slice(0, offset);
  const line = prefix.split('\n').length - 1;
  const column = offset - (prefix.lastIndexOf('\n') + 1);
  const rawLines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  return rawLines.slice(0, line).join('').length + column;
}

/** Block collection ranges include trailing trivia. Follow only the last value,
 * leaving flow delimiters, quoted text and block scalar content intact. */
export function yamlValueEnd(node: unknown): number | undefined {
  while (isCollection(node) && !node.flow && node.items.length) {
    const last = node.items.at(-1);
    node = isPair(last) ? last.value ?? last.key : last;
  }
  return isNode(node) ? node.range?.[1] : undefined;
}

/** An implicit empty item has no value text. Its own dash identifies the failure. */
export function sequenceItemRange(sequence: YAMLSeq, index: number) {
  const item = sequence.items[index];
  if (!isNode(item) || !item.range) return;
  const [start, end] = item.range;
  if (start === end && sequence.srcToken?.type === 'block-seq') {
    const marker = sequence.srcToken.items[index]?.start.find(token => token.type === 'seq-item-ind');
    if (marker) return { start: marker.offset, end: marker.offset + marker.source.length };
  }
  return { start, end: yamlValueEnd(item) ?? end };
}

/** The failing pair starts at its own key. Missing keys belong to the nearest mapping. */
function sourceRange(document: Document, path: readonly (string | number)[]) {
  let node: unknown = document.contents;
  let start = document.contents?.range?.[0];
  for (const [index, key] of path.entries()) {
    if (isAlias(node)) node = node.resolve(document);
    if (isMap(node)) {
      const pair = node.items.find(item => String(item.key) === key);
      if (!pair) {
        if (node.range) return { start: node.range[0], end: yamlValueEnd(node) ?? node.range[1], uncertain: true };
        return;
      }
      if (!isNode(pair.key) || !pair.key.range) return;
      start = pair.key.range[0];
      // A flow mapping can contain a bare key without any value node.
      if (pair.value == null) return { start, end: pair.key.range[1], uncertain: false };
      node = pair.value;
    } else if (isSeq(node) && typeof key === 'number') {
      const range = sequenceItemRange(node, key);
      if (!range) return;
      if (index === path.length - 1) return { ...range, uncertain: false };
      node = node.items[key];
      start = range.start;
    } else return;
  }
  if (start !== undefined && isNode(node) && node.range) return { start, end: yamlValueEnd(node) ?? node.range[1], uncertain: !path.length };
}

/** Revisit only failed documents. Parser offsets refer to normalized text. */
export function yamlEvidence(raw: string, path: readonly (string | number)[] = [], options: { sourceOffset?: number; record?: boolean } = {}): {
  line: number; fragment?: string; uncertain?: boolean; empty?: boolean; rootEndLine?: number;
} {
  const yaml = raw.replace(/\r\n?/g, '\n');
  const document = parseDocument(yaml, { logLevel: 'error', keepSourceTokens: true, prettyErrors: false });
  const lineAt = (start: number) => yaml.slice(0, start).split('\n').length;
  const slice = (start: number, end: number, uncertain = false) => {
    const limit = beforeComment(document.contents?.srcToken, end, start);
    return {
      fragment: raw.slice(normalizedOffset(raw, yaml, start), normalizedOffset(raw, yaml, limit)).trimEnd(),
      line: lineAt(start), uncertain: uncertain || limit < end,
    };
  };
  const syntax = yamlSyntaxEvidence(yaml, document, raw, options.sourceOffset);
  if (syntax) return syntax;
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
    // Identify the Record root by its opening metadata, stopping before entry data.
    const root = document.contents;
    if (options.record && range.uncertain && isMap(root) && range.start === root.range?.[0]) {
      const first = root.items[0];
      const value = first?.value;
      // A bare flow key has no value node. Never fall back to the whole mapping.
      let end = first ? yamlValueEnd(first.key) ?? range.start : range.end;
      if (isNode(value) && value.range) {
        end = value.range[1];
        if (isCollection(value) && value.items.length) {
          const separator = first.srcToken?.sep?.find(token => token.type === 'map-value-ind');
          const afterColon = separator && separator.offset + separator.source.length;
          end = afterColon ?? value.range[0];
          if (value.flow && !yaml.slice(end, value.range[0]).trim()) end = value.range[0] + 1;
        }
      }
      return { ...slice(range.start, end, true), rootEndLine: lineAt(Math.max(range.start, range.end - 1)) };
    }
    return slice(range.start, range.end, range.uncertain);
  }
  return { line: 1, empty: !document.contents };
}

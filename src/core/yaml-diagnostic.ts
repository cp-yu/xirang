import { isCollection, isNode, isPair, visit, type Document } from 'yaml';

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
    const inlineComment = token.items.flatMap(item => [...item.start, ...(item.value && 'end' in item.value ? item.value.end ?? [] : [])]).find(part => part.type === 'comment');
    const contentEnd = inlineComment?.offset ?? end;
    const line = source.slice(from, contentEnd).split(/\r\n?|\n/, 1)[0];
    result = { fragment: line.trimEnd(), start: from };
  });
  return result;
}

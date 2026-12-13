import type { SourceLocation } from './semantic-diff.js';
import { isMap, isNode, LineCounter, parseDocument } from 'yaml';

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

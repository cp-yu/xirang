import { isMap, isNode, LineCounter, parseDocument } from 'yaml';

/** Offsets refer to the same normalized YAML consumed by model and Record readers. */
export function yamlLine(source: string, field: readonly (string | number)[] = [], offset?: number) {
  const counter = new LineCounter();
  const document = parseDocument(source, { lineCounter: counter, prettyErrors: false, logLevel: 'silent' });
  const syntax = offset ?? document.errors[0]?.pos[0];
  if (syntax !== undefined) return counter.linePos(syntax).line;
  // An empty YAML path selects the document root, even for conversion errors elsewhere.
  if (!field.length) return;
  const parent = document.getIn(field.slice(0, -1), true);
  const node = isMap(parent) ? parent.items.find(pair => String(pair.key) === field.at(-1))?.key
    : document.getIn(field, true);
  if (isNode(node) && node.range) return counter.linePos(node.range[0]).line;
}

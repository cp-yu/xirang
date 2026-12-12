import { unclosedFlow } from '../yaml-diagnostic.js';
import { isCollection, isMap, isNode, parseDocument } from 'yaml';
import { artifactRepair, type ArtifactRepair } from '../artifact-repair.js';

type RecordPath = (string | number)[];

export class RecordDocumentError extends Error {
  repair?: ArtifactRepair;
  constructor(public readonly code: string, message: string, readonly field: RecordPath = []) {
    super(message);
    this.name = 'RecordDocumentError';
  }
}

/** Keep the YAML address while validating nested objects, before normalization loses it. */
export function atRecordField<T>(field: RecordPath, validate: () => T): T {
  try { return validate(); }
  catch (error) {
    if (error instanceof RecordDocumentError) error.field.unshift(...field);
    throw error;
  }
}

// Revisit the source only on failure. A missing field points to its enclosing mapping.
function sourceRange(yaml: string, field: RecordPath): [number, number, string?] {
  const doc = parseDocument(yaml, { logLevel: 'silent', keepSourceTokens: true });
  const syntax = doc.errors[0];
  if (syntax) {
    const flow = unclosedFlow(yaml, doc, syntax.pos[0]);
    if (flow) return [flow.start, flow.start, flow.fragment];
    const offset = Math.min(syntax.pos[0], yaml.trimEnd().length);
    const start = syntax.code === 'BAD_INDENT' ? yaml.slice(0, offset).trimEnd().length : offset;
    return [start, start];
  }
  let node: unknown = doc.contents;
  let start = 0;
  for (const key of field) {
    if (!isCollection(node)) break;
    const next = node.get(key, true);
    if (!isNode(next)) {
      // The top-level mapping may include every entry or the full model snapshot.
      if (node === doc.contents && isMap(node)) {
        const nested = node.items.find(pair => isCollection(pair.value));
        if (isNode(nested?.key)) return [node.range?.[0] ?? 0, nested.key.range?.[0] ?? 0];
      }
      break;
    }
    const property = isMap(node) && node.items.find(pair => String(pair.key) === key)?.key;
    start = (isNode(property) ? property.range?.[0] : undefined) ?? next.range?.[0] ?? start;
    node = next;
  }
  return [start, isNode(node) ? node.range?.[1] ?? start : start];
}

export function recordFormatError(
  cause: unknown, raw: string, location: string, template: string, usage: string,
  startLine = 1, endLine?: number,
): RecordDocumentError {
  const error = cause instanceof RecordDocumentError ? cause : new RecordDocumentError('MALFORMED_DOCUMENT', (cause as Error).message);
  const lines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const section = lines.slice(startLine - 1, endLine);
  const yaml = section.join('').replace(/\r\n?/g, '\n');
  const [start, end, flow] = sourceRange(yaml, error.field);
  const first = yaml.slice(0, start).split('\n').length - 1;
  const last = yaml.slice(0, Math.max(start, end - 1)).split('\n').length - 1;
  const line = Math.min(startLine + first, lines.length);
  const fragment = lines.slice(line - 1, startLine + last).join('').replace(/(?:\r\n?|\n)$/, '');
  const message = error.message.replace(/ at line \d+, column \d+:[\s\S]*$/, '');
  error.message = `${location}:${line}: ${message}`;
  error.repair = artifactRepair(flow ?? fragment, template, usage, flow || first !== last ? 'uncertain' : undefined);
  return error;
}

import { yamlLine } from '../yaml-diagnostic.js';
import { artifactRepair, type ArtifactRepair } from '../artifact-repair.js';

type RecordPath = (string | number)[];

export class RecordDocumentError extends Error {
  repair?: ArtifactRepair;
  line?: number;
  constructor(public readonly code: string, readonly reason: string, readonly field: RecordPath = []) {
    super(reason);
    this.name = 'RecordDocumentError';
  }

  at(location: string, line?: number) {
    this.line = line;
    this.message = (line === undefined ? location : location + ':' + line) + ': ' + this.reason;
    return this;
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

export function recordFormatError(
  cause: unknown, raw: string, location: string, template: string, usage: string,
  startLine = 1, endLine?: number,
): RecordDocumentError {
  const error = cause instanceof RecordDocumentError ? cause : new RecordDocumentError('MALFORMED_DOCUMENT', (cause as Error).message);
  const section = raw.replace(/\r\n?/g, '\n').split('\n').slice(startLine - 1, endLine).join('\n');
  const offset = (cause as { pos?: number[] })?.pos?.[0];
  const line = yamlLine(section, error.field, offset);
  error.repair = artifactRepair(template, usage, error.field);
  return error.at(location, line === undefined ? undefined : startLine + line - 1);
}

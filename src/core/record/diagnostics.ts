import { yamlPosition } from '../yaml-diagnostic.js';
import { artifactRepair, type ArtifactRepair } from '../artifact-repair.js';

type RecordPath = (string | number)[];

export class RecordDocumentError extends Error {
  repair?: ArtifactRepair;
  file?: string;
  line?: number;
  constructor(public readonly code: string, readonly reason: string, readonly field: RecordPath = []) {
    super(reason);
    this.name = 'RecordDocumentError';
  }

  at(location: string, line?: number) {
    this.file = location;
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
  startLine = 1, section = raw.replace(/\r\n?/g, '\n'),
): RecordDocumentError {
  const error = cause instanceof RecordDocumentError ? cause : new RecordDocumentError('RECORD_DOCUMENT_MALFORMED', (cause as Error).message);
  const offset = (cause as { pos?: number[] })?.pos?.[0];
  const position = yamlPosition(section, error.field, offset, raw, startLine);
  error.repair = artifactRepair(template, usage, error.field, position.location);
  return error.at(location, position.line);
}

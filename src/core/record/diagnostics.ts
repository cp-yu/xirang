import { yamlEvidence } from '../yaml-diagnostic.js';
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

export function recordFormatError(
  cause: unknown, raw: string, location: string, template: string, usage: string,
  startLine = 1, endLine?: number,
): RecordDocumentError {
  const error = cause instanceof RecordDocumentError ? cause : new RecordDocumentError('MALFORMED_DOCUMENT', (cause as Error).message);
  const lines = raw.split(/(?<=\n)|(?<=\r)(?!\n)/);
  const section = lines.slice(startLine - 1, endLine).join('');
  const evidence = yamlEvidence(section, error.field, { record: true });
  const line = Math.min(startLine + evidence.line - 1, lines.length);
  const message = error.message.replace(/ at line \d+, column \d+:[\s\S]*$/, '');
  const mapping = evidence.rootEndLine !== undefined ? ' (root mapping, lines ' + line + '–' + (startLine + evidence.rootEndLine - 1) + ')' : '';
  error.message = `${location}:${line}${mapping}: ${message}`;
  error.repair = artifactRepair(evidence.fragment, template, usage, evidence.uncertain ? 'uncertain' : undefined);
  return error;
}

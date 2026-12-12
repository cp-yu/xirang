import { formatArtifactRepair, type ArtifactRepair } from '../core/artifact-repair.js';

let jsonOutput = false;

export function setJsonOutput(enabled: boolean): void {
  jsonOutput = enabled;
}

export function describeError(error: unknown): string {
  if (error instanceof AggregateError) return [error.message, ...error.errors.map(describeError)].join('\n');
  return error instanceof Error ? error.message : String(error);
}

export function diagnostic(message: string, code = 'COMMAND_ERROR', json = jsonOutput, repair?: ArtifactRepair): void {
  if (json) console.error(JSON.stringify({ code, message, repair }));
  else console.error(repair ? `${message}\n${formatArtifactRepair(repair)}` : message);
}

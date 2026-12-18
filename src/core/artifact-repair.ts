import type { ChangeDiagnostic, SourceLocation } from './semantic-diff.js';
import { fileURLToPath } from 'node:url';
import { isUtf8 } from 'node:buffer';

/** Locate the first undecodable line without decoding its bytes as UTF-8. */
export function invalidUtf8Line(bytes: Buffer) {
  if (isUtf8(bytes)) return;
  const lines = bytes.toString('latin1').split(/(?<=\n)|(?<=\r)(?!\n)/);
  let offset = 0;
  for (const [index, line] of lines.entries()) {
    const raw = bytes.subarray(offset, offset + line.replace(/[\r\n]+$/, '').length);
    if (!isUtf8(raw)) return { line: index + 1 };
    offset += line.length;
  }
}

export function sourceLocation(text: string, characterOffset: number): SourceLocation {
  const prefix = text.slice(0, characterOffset);
  const lines = prefix.split(/\r\n?|\n/);
  return {
    line: lines.length,
    column: (lines.at(-1)?.length ?? 0) + 1,
    offset: Buffer.byteLength(prefix, 'utf8'),
  };
}

export function formatSourceLocation({ line, column, offset }: SourceLocation): string {
  return line + ':' + column + ' (byte offset ' + offset + ')';
}

/** Attach only to format errors; never fill in missing intent from the example. */
export function artifactRepair(name: string, instructions?: string, path?: readonly PropertyKey[], location?: SourceLocation) {
  const field = path?.map(key => typeof key === 'number' ? key : String(key));
  const templatePath = fileURLToPath(new URL('../../dist/repair-templates/' + name, import.meta.url));
  const prompt = 'Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.';
  return { templatePath, agentPrompt: instructions ? prompt + ' ' + instructions : prompt, ...(field?.length && { field }), ...(location && { location }) };
}

export type ArtifactRepair = ReturnType<typeof artifactRepair>;

export function formatArtifactRepair({ agentPrompt, templatePath, field, location }: Partial<ArtifactRepair>): string {
  return [
    ...(field ? ['Field: ' + JSON.stringify(field)] : []),
    ...(location ? ['Position: ' + formatSourceLocation(location)] : []),
    ...(agentPrompt ? ['Agent prompt: ' + agentPrompt] : []), ...(templatePath ? ['Template: ' + templatePath] : []),
  ].join('\n');
}

export type LocatedIssue = { source?: ChangeDiagnostic['source'] | 'candidate'; path: string; line?: number; location?: SourceLocation; code: string; message: string; repair?: ArtifactRepair };

export class ArtifactError extends Error {
  constructor(message: string, readonly issues: readonly LocatedIssue[], readonly summary = message) {
    super(message);
  }
}

export function repairSuffix({ repair }: { repair?: ArtifactRepair }): string {
  return repair ? '\n' + formatArtifactRepair(repair) : '';
}

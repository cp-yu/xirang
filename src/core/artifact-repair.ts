import { fileURLToPath } from 'node:url';
import { isUtf8 } from 'node:buffer';

/** Locate the first undecodable line without decoding its bytes as UTF-8. */
export function invalidUtf8Line(bytes: Buffer) {
  if (isUtf8(bytes)) return;
  const lines = bytes.toString('latin1').split(/(?<=\n)|(?<=\r)(?!\n)/);
  let offset = 0;
  for (const [index, line] of lines.entries()) {
    const raw = bytes.subarray(offset, offset + line.replace(/[\r\n]+$/, '').length);
    if (!isUtf8(raw)) return { line: index + 1, offset };
    offset += line.length;
  }
}

/** Attach only to format errors; never fill in missing intent from the example. */
export function artifactRepair(name: string, instructions?: string, field?: readonly (string | number)[]) {
  const templatePath = fileURLToPath(new URL('../../dist/repair-templates/' + name, import.meta.url));
  const prompt = 'Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.';
  return { templatePath, agentPrompt: instructions ? prompt + ' ' + instructions : prompt, ...(field?.length ? { field } : {}) };
}

export type ArtifactRepair = ReturnType<typeof artifactRepair>;

export function formatArtifactRepair({ agentPrompt, templatePath, field }: ArtifactRepair): string {
  return [...(field ? ['Field: ' + JSON.stringify(field)] : []), 'Agent prompt: ' + agentPrompt, 'Template: ' + templatePath].join('\n');
}

export type LocatedIssue = { path: string; line?: number; code: string; message: string; repair?: ArtifactRepair };

export class ArtifactError extends Error {
  constructor(message: string, readonly issues: readonly LocatedIssue[]) {
    super(message);
  }
}

export function repairSuffix({ repair }: { repair?: ArtifactRepair }): string {
  return repair ? '\n' + formatArtifactRepair(repair) : '';
}

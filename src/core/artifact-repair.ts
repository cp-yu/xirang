import { isUtf8 } from 'node:buffer';

/** Preserve the first undecodable line, never a lossy replacement string. */
export function invalidUtf8Line(bytes: Buffer) {
  if (isUtf8(bytes)) return;
  const lines = bytes.toString('latin1').split(/(?<=\n)|(?<=\r)(?!\n)/);
  let offset = 0;
  for (const [index, line] of lines.entries()) {
    const raw = bytes.subarray(offset, offset + line.replace(/[\r\n]+$/, '').length);
    if (!isUtf8(raw)) return { line: index + 1, offset, base64: raw.toString('base64') };
    offset += line.length;
  }
}

/** Attach only to format errors; never fill in missing intent from the example. */
export function artifactRepair(fragment: string | undefined, template: string, instructions?: string, scope?: 'uncertain' | 'base64') {
  const prompt = 'Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.';
  return { ...(fragment ? { fragment } : {}), ...(scope ? { scope } : {}), agentPrompt: instructions ? prompt + ' ' + instructions : prompt, template };
}

export type ArtifactRepair = ReturnType<typeof artifactRepair>;

export function formatArtifactRepair({ fragment, agentPrompt, template, scope }: ArtifactRepair): string {
  const label = scope === 'uncertain' ? 'Source (uncertain range):' : scope === 'base64' ? 'Source (base64):' : 'Source:';
  return [...(fragment ? [label, fragment] : []), 'Agent prompt: ' + agentPrompt, 'Current template:', template].join('\n');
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

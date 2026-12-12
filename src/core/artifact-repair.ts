/** Attach only to format errors; never fill in missing intent from the example. */
export function artifactRepair(fragment: string, template: string, instructions?: string) {
  const prompt = 'Repair the artifact using the current template, preserving the original intent. Ask the user only when the intended content cannot be reliably determined.';
  return { fragment, agentPrompt: instructions ? prompt + ' ' + instructions : prompt, template };
}

export type ArtifactRepair = ReturnType<typeof artifactRepair>;

export function formatArtifactRepair({ fragment, agentPrompt, template }: ArtifactRepair): string {
  return ['Source:', fragment, 'Agent prompt: ' + agentPrompt, 'Current template:', template].join('\n');
}

export class ArtifactError extends Error {
  constructor(message: string, readonly issues: readonly { path: string; repair?: ArtifactRepair }[]) {
    super(message);
  }
}

export function repairSuffix({ repair }: { repair?: ArtifactRepair }): string {
  return repair ? '\n' + formatArtifactRepair(repair) : '';
}

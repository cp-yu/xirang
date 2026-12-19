import YAML from 'yaml';
import { artifactHookFile } from '../../hooks/registry.js';
import { loadChangeArtifactsDefinition, type ArtifactDefinition } from '../../artifact-graph/definition.js';
import { FileDefinitionSchema } from '../../artifact-graph/types.js';
import { assembleGuidance, readGuidanceSource } from '../guidance-source.js';
import { guidancePlaceholders } from '../guidance-templates.js';

export function loadArtifactReference(artifact: ArtifactDefinition, root?: string) {
  try {
    const source = readGuidanceSource(artifact.guidance, root);
    const definition = FileDefinitionSchema.safeParse(source.frontmatter);
    if (!definition.success) {
      const issues = definition.error.issues.map(i => `${i.path.join('.')}: ${i.message}`);
      throw new Error(`Invalid frontmatter in '${source.sourcePath}': ${issues.join(', ')}`);
    }
    // The hook belongs to the artifact even if its definition relocates the source.
    const body = assembleGuidance({ ...source, hookFile: artifactHookFile(artifact.id) }, guidancePlaceholders);
    const marker = /^## Template[\t ]*\r?$/gm;
    const headings = [...body.matchAll(marker)];
    const template = headings.length === 1 ? body.slice(headings[0].index + headings[0][0].length).trim() : '';
    if (!template) {
      throw new Error(`Expected one non-empty Template section in '${source.sourcePath}'`);
    }
    if (!body.slice(0, headings[0].index).trim()) throw new Error(`Missing Guidance in '${source.sourcePath}'`);
    return {
      path: artifact.guidance,
      template,
      content: `# ${artifact.id}\n\n## Definition\n\n\`\`\`yaml\n${YAML.stringify(definition.data)}\`\`\`\n\n## Guidance\n\n${body}`,
    };
  } catch (error) {
    throw new Error(`Cannot load guidance for artifact '${artifact.id}': ${error instanceof Error ? error.message : String(error)}`, { cause: error });
  }
}

export function artifactReferences() {
  return loadChangeArtifactsDefinition().artifacts.map(artifact => {
    const { path, content } = loadArtifactReference(artifact);
    return { path, content };
  });
}

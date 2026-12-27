import path from 'node:path';
import { z } from 'zod';
import { assignmentInputHelp, renderQualityCommands, renderOpinionSchemas } from '../quality/protocol.js';
import { WorkflowManifestRegistry } from './manifest/registry.js';
import { assembleGuidance, readGuidanceSource } from './guidance-source.js';
import type { SkillTemplate, SkillReferenceFile } from './types.js';
import type { SubagentTemplate } from '../shared/subagent-generation.js';

function fragment(name: string) {
  return () => {
    const { body, sourcePath } = readGuidanceSource('fragments.md');
    const parts = body.replaceAll('\r\n', '\n').split(fragmentBoundary);
    const fragments = new Map<string, string>();
    for (let i = 1; i < parts.length; i += 2) {
      if (fragments.has(parts[i])) throw new Error(`Duplicate '${parts[i]}' fragment in '${sourcePath}'`);
      fragments.set(parts[i], parts[i + 1].replace(/^\n/, '').trimEnd());
    }
    for (const key of fragmentNames) {
      if (!fragments.has(key)) throw new Error(`Missing '${key}' fragment in '${sourcePath}'`);
    }
    return { body: fragments.get(name)!, sourcePath };
  };
}

const sharedFragments = {
  'common-prerequisite': fragment('common-prerequisite'),
  'delegated-responsibility': fragment('delegated-responsibility'),
  'decomposition-entry': fragment('decomposition-entry'),
  'maintenance-entry': fragment('maintenance-entry'),
  'common-foundation': fragment('common-foundation'),
  'model-context-entry': fragment('model-context-entry'),
  'explore-model-basis': fragment('explore-model-basis'),
  'solution-evidence': fragment('solution-evidence'),
  'assumption-disclosure': fragment('assumption-disclosure'),
  'experiment-method': fragment('experiment-method'),
  'semantic-authoring-entry': fragment('semantic-authoring-entry'),
  'failure-analysis': fragment('failure-analysis'),
  'business-specification-standard-root': fragment('business-specification-standard-root'),
  'coding-entry': fragment('coding-entry'),
  'artifact-write-entry': fragment('artifact-write-entry'),
  'change-impact-analysis': fragment('change-impact-analysis'),
  'propose-plan-check': fragment('propose-plan-check'),
  'propose-validation-outcome': fragment('propose-validation-outcome'),
  'propose-disclosure': fragment('propose-disclosure'),
  'artifact-doc-language-contract': fragment('artifact-doc-language-contract'),
};
const fragmentNames = Object.keys(sharedFragments);
const fragmentBoundary = new RegExp(`^## (${fragmentNames.join('|')})$`, 'm');

export const guidancePlaceholders = {
  ...sharedFragments,
  'workflow-stages': () => WorkflowManifestRegistry.entries.map(entry =>
    `| ${entry.workflowId} | ${entry.skillDirName} | ${entry.promptMeta.description} |`
  ).join('\n'),
  'quality-commands': renderQualityCommands,
  'quality-review-inputs': () => assignmentInputHelp('review'),
  'quality-opt-inputs': () => assignmentInputHelp('opt'),
  'reviewer-opinion-schema': () => renderOpinionSchemas('review'),
  'optimizer-opinion-schema': () => renderOpinionSchemas('opt'),
};

const metadata = {
  name: z.string().min(1),
  description: z.string().min(1),
  metadata: z.record(z.string(), z.string()).optional(),
};
const skillMetadata = z.strictObject({
  ...metadata,
  license: z.string().optional(),
  compatibility: z.string().optional(),
  referenceDependencies: z.array(z.string()).optional(),
  references: z.array(z.string()).optional(),
});
const agentMetadata = z.strictObject({
  ...metadata,
  tools: z.array(z.string()).optional(),
  disallowedTools: z.array(z.string()).optional(),
  model: z.string().optional(),
  mode: z.string().optional(),
  referenceDependencies: z.array(z.string()).optional(),
});

function readMetadata<T>(source: ReturnType<typeof readGuidanceSource>, schema: z.ZodType<T>): T {
  const parsed = schema.safeParse(source.frontmatter);
  if (!parsed.success) throw new Error(`Invalid frontmatter in '${source.sourcePath}': ${parsed.error.message}`);
  return parsed.data;
}


export function loadSkillGuidance(name: string): SkillTemplate {
  const source = readGuidanceSource(path.join('skills', `${name}.md`));
  const { references, referenceDependencies, ...fields } = readMetadata(source, skillMetadata);
  return {
    ...fields,
    instructions: assembleGuidance(source, guidancePlaceholders),
    ...(referenceDependencies ? { referenceDependencies: referenceDependencies.map(loadReferenceGuidance) } : {}),
    ...(references ? { referenceFiles: references.map(loadReferenceGuidance) } : {}),
  };
}

export function loadAgentGuidance(name: string): SubagentTemplate {
  const source = readGuidanceSource(path.join('agents', `${name}.md`));
  const { referenceDependencies, ...fields } = readMetadata(source, agentMetadata);
  return {
    ...fields,
    prompt: assembleGuidance(source, guidancePlaceholders),
    ...(referenceDependencies ? { referenceDependencies: referenceDependencies.map(loadReferenceGuidance) } : {}),
  };
}

function loadReferenceGuidance(relativePath: string): SkillReferenceFile {
  const source = readGuidanceSource(relativePath);
  return { path: relativePath, content: assembleGuidance(source, guidancePlaceholders) };
}

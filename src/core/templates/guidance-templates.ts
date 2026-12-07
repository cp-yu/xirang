import path from 'node:path';
import { z } from 'zod';
import { renderQualityCommands, renderQualityReferenceInputs, renderQualityUsage, renderReviewerOpinionSchema } from '../quality/protocol.js';
import { reviewKindSchema } from '../quality/command-schema.js';
import { INTERNAL_ROLE_KEYS, WorkflowManifestRegistry } from './manifest/registry.js';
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
  'decomposition-entry': fragment('decomposition-entry'),
  'common-foundation': fragment('common-foundation'),
  'model-context-entry': fragment('model-context-entry'),
  'semantic-authoring-entry': fragment('semantic-authoring-entry'),
  'test-quality-entry': fragment('test-quality-entry'),
  'business-specification-standard-root': fragment('business-specification-standard-root'),
  'coding-entry': fragment('coding-entry'),
  'artifact-doc-language-contract': fragment('artifact-doc-language-contract'),
};
const fragmentNames = [...Object.keys(sharedFragments), 'stage-rules', 'role-rules'];
const fragmentBoundary = new RegExp(`^## (${fragmentNames.join('|')})$`, 'm');

export const guidancePlaceholders = {
  'stage-rule-entry': (sourcePath: string) => {
    const name = path.basename(sourcePath, '.md');
    const role = path.basename(path.dirname(sourcePath)) === 'agents';
    const key = role ? INTERNAL_ROLE_KEYS.find(id => id === name)
      : WorkflowManifestRegistry.entries.find(entry => entry.skillDirName === `xirang-${name}`)?.workflowId;
    if (!key) throw new Error(`Unregistered stageRules consumer: ${sourcePath}`);
    return fragment(role ? 'role-rules' : 'stage-rules')().body.replace('<key>', key);
  },
  ...sharedFragments,
  'workflow-stages': () => WorkflowManifestRegistry.entries.map(entry =>
    `| ${entry.workflowId} | ${entry.skillDirName} | ${entry.promptMeta.description} |`
  ).join('\n'),
  'quality-commands': renderQualityCommands,
  'quality-review-usage': () => renderQualityUsage('review'),
  'quality-review-inputs': () => renderQualityReferenceInputs('review'),
  'quality-opt-usage': () => renderQualityUsage('opt'),
  'quality-opt-inputs': () => renderQualityReferenceInputs('opt'),
  'quality-seal-usage': () => renderQualityUsage('seal'),
  'quality-seal-inputs': () => renderQualityReferenceInputs('seal'),
  'reviewer-opinion-schema': renderReviewerOpinionSchema,
  'reviewer-kind-check': () => `  if (!${JSON.stringify(reviewKindSchema.options)}.includes(reviewKind)) return false;`,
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

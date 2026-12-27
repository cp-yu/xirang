import path from 'node:path';
import { z } from 'zod';
import { hookNames } from './hooks/registry.js';

const BuiltInSchemaIdSchema = z.enum(['semantic-model']);

export const GUIDANCE_FIELDS = ['decomposition', 'modelMaintenance', 'correctionReview', 'optimizationReview'] as const;

export const PROJECT_CONFIG_FUNCTIONAL_DEFAULTS = {
  decomposition: '.xirang/references/model/decomposition.md' as const,
  modelMaintenance: '.xirang/references/model/maintenance.md' as const,
  correctionReview: '.xirang/references/quality/review-after-corrections.md' as const,
  optimizationReview: '.xirang/references/quality/review-after-optimization.md' as const,
  architecture: {
    outline: {
      definitionDepth: 2,
    },
  },
  extensions: ['git'],
  git: {
    isolation: 'ask' as const,
    merge: {
      strategy: 'no-ff' as const,
    },
    branch: {
      deleteAfterArchive: false,
    },
  },
};

function isProjectRootRelativePath(value: string): boolean {
  const normalized = path.posix.normalize(value);
  return !path.posix.isAbsolute(value) && !path.win32.isAbsolute(value) && !value.includes('\\') &&
    !value.split('/').some(segment => /^[a-z]:/i.test(segment)) &&
    normalized !== '..' && !normalized.startsWith('../');
}

export const guidancePath = z.string().refine(value => {
  if (!value.trim() || /[\x00-\x1f]/.test(value)) return false;
  return path.posix.isAbsolute(value) || path.win32.isAbsolute(value) ||
    (isProjectRootRelativePath(value) && !value.split('/').includes('..'));
}, 'Expected an absolute or project-root relative file path');

/**
 * Zod schema for project configuration.
 *
 * Purpose:
 * 1. Documentation - clearly defines the config file structure
 * 2. Type safety - TypeScript infers ProjectConfig type from schema
 * 3. Runtime validation - uses safeParse() for resilient field-by-field validation
 *
 * Why Zod over manual validation:
 * - Helps understand Xirang's data interfaces at a glance
 * - Single source of truth for type and validation
 * - Consistent with other Xirang schemas
 */
export const ProjectConfigSchema = z.object({
  extensions: z.array(z.string().trim().min(1)).optional(),
  hooks: z.record(z.string().refine(name => hookNames.includes(name), 'Unknown hook point'), z.array(z.string().refine(value => !!value.trim(), 'Hook must be a nonempty string'))).optional(),
  schema: BuiltInSchemaIdSchema.optional().describe('The built-in workflow schema to use'),

  // Optional: natural-language prose language for Xirang artifacts
  proseLanguage: z
    .string()
    .min(1)
    .optional()
    .describe('Language for natural-language prose in Xirang artifacts'),
  docLanguage: z
    .string()
    .min(1)
    .optional()
    .describe('Deprecated alias for proseLanguage'),

  decomposition: guidancePath.optional(),
  modelMaintenance: guidancePath.optional(),
  correctionReview: guidancePath.optional(),
  optimizationReview: guidancePath.optional(),

  // Optional: project context (injected into all artifact instructions)
  // Max size: 50KB (enforced during parsing)
  context: z
    .string()
    .optional()
    .describe('Project context injected into all artifact instructions'),

  // Optional: Agent semantic-model outline projection
  architecture: z
    .object({
      outline: z
        .object({
          definitionDepth: z.number().int().min(0).optional().default(
            PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline.definitionDepth
          ),
        })
        .optional()
        .default({ ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline }),
    })
    .optional()
    .describe('Agent semantic-model outline projection settings'),

  // Optional: git archive/merge policy
  git: z
    .object({
      isolation: z.enum(['ask', 'branch', 'worktree', 'none']).optional(),
      commitGuide: guidancePath.optional(),
      merge: z
        .object({
          strategy: z.enum(['no-ff', 'ff-only', 'squash']).optional().default(
            PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.merge.strategy
          ),
        })
        .optional()
        .default({ ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.merge }),
      branch: z
        .object({
          deleteAfterArchive: z.boolean().optional().default(
            PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.branch.deleteAfterArchive
          ),
        })
        .optional()
        .default({ ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.branch }),
    })
    .optional()
    .describe('Git archive and merge policy'),

});

export const IGNORED_PROJECT_CONFIG_PATHS = [
  'profile', 'workflows', 'delivery', 'propose', 'optimization',
  'git.commitMessage.boundary', 'git.commitMessage.archive', 'git.commitMessage.merge',
  'git.autoCommit', 'git.archive.commitMessage.convention', 'git.merge.messageFrom', 'git.merge.commitMessage.convention',
] as const;

export const retiredReviewFields = new Map<string, typeof GUIDANCE_FIELDS[number]>([
  ['reassessment', 'correctionReview'], ['optReassessment', 'optimizationReview'],
]);
export const incompatibleFields = [...retiredReviewFields.keys(), 'stageRules', 'rules', 'apply.defaultIsolation'];
// Retired keys may not be reclaimed by an extension, including the former version key.
const reservedPrefixes = new Set(['configVersion', ...incompatibleFields, ...IGNORED_PROJECT_CONFIG_PATHS].map(field => field.split('.')[0]));

export function isExtensionConfigKey(key: string) {
  const [prefix] = key.split('.');
  return !reservedPrefixes.has(prefix) && !Object.hasOwn(ProjectConfigSchema.shape, prefix) && !(prefix in Object.prototype);
}

export function configValue(value: unknown, key: string): unknown {
  for (const part of key.split('.')) {
    if (!value || typeof value !== 'object' || !Object.hasOwn(value, part)) return undefined;
    value = (value as Record<string, unknown>)[part];
  }
  return value;
}

export function fieldDefault(key: string): unknown {
  return key === 'schema' ? 'semantic-model' : configValue(PROJECT_CONFIG_FUNCTIONAL_DEFAULTS, key);
}

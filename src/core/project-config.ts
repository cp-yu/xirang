import { extensionNamespaces } from './hooks/manifest.js';
import { diagnostic } from '../utils/output.js';
import { readFileSync } from 'fs';
import path from 'path';
import { parseDocument } from 'yaml';
import { z } from 'zod';
import { projectConfigPath } from './project-config-path.js';
import { hookNames } from './hooks/registry.js';

const BuiltInSchemaIdSchema = z.enum(['semantic-model']);

export const CURRENT_CONFIG_VERSION = 3;

export const GUIDANCE_FIELDS = ['decomposition', 'reach'] as const;

export const PROJECT_CONFIG_FUNCTIONAL_DEFAULTS = {
  configVersion: CURRENT_CONFIG_VERSION,
  decomposition: '.xirang/references/model/decomposition.md' as const,
  reach: '.xirang/references/quality/reach.md' as const,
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

const guidancePath = z.string().refine(value => {
  if (!value.trim() || /[\x00-\x1f]/.test(value)) return false;
  return path.posix.isAbsolute(value) || path.win32.isAbsolute(value) ||
    (isProjectRootRelativePath(value) && !value.split('/').includes('..'));
}, 'Expected an absolute or project-root relative file path');

const gitMergeStrategyField = z.enum(['no-ff', 'ff-only', 'squash']);
const gitDeleteAfterArchiveField = z.boolean();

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
  configVersion: z.number().int().min(1).optional(),
  // Required: which built-in workflow schema to use
  schema: BuiltInSchemaIdSchema.describe('The built-in workflow schema to use'),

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
  reach: guidancePath.optional(),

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
  'stageRules', 'rules', 'apply.defaultIsolation', 'git.commitMessage',
  'git.autoCommit', 'git.archive.commitMessage.convention', 'git.merge.messageFrom', 'git.merge.commitMessage.convention',
] as const;

export function isExtensionConfigKey(key: string) {
  const [prefix] = key.split('.');
  return !Object.hasOwn(ProjectConfigSchema.shape, prefix) && !(prefix in Object.prototype) &&
    !IGNORED_PROJECT_CONFIG_PATHS.some(path => path.split('.')[0] === prefix);
}

export const extensionConfigValues = Symbol('extensionConfigValues');
export type ProjectConfig = z.infer<typeof ProjectConfigSchema> & { [extensionConfigValues]?: Record<string, unknown> };

const emittedRuleWarnings = new Set<string>();

const MAX_CONTEXT_SIZE = 50 * 1024; // 50KB hard limit

type MaterializedProjectConfigDefaults = Pick<ProjectConfig, 'schema'> & { configVersion: number } &
  Partial<Pick<ProjectConfig, 'proseLanguage'>> & {
    decomposition: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition;
    architecture: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture;
    extensions: string[];
    git: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git;
  };

function cloneFunctionalDefaults() {
  return {
    configVersion: CURRENT_CONFIG_VERSION,
    decomposition: PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition,
    architecture: {
      outline: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline,
      },
    },
    extensions: [...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.extensions],
    git: {
      isolation: PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.isolation,
      merge: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.merge,
      },
      branch: {
        ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git.branch,
      },
    },
  };
}

export function materializeProjectConfigDefaults(
  config: Pick<ProjectConfig, 'schema'> & Partial<Pick<ProjectConfig, 'proseLanguage'>>
): MaterializedProjectConfigDefaults {
  const defaults = cloneFunctionalDefaults();
  return config.proseLanguage
    ? { schema: config.schema, proseLanguage: config.proseLanguage, ...defaults }
    : { schema: config.schema, ...defaults };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export { migrateProjectConfigDefaults } from './config-migration.js';

/**
 * Read and parse .xirang/config.yaml from project root.
 * Uses resilient parsing - validates each field independently using Zod safeParse.
 * Returns null if file doesn't exist.
 * Returns partial config if some fields are invalid (with warnings).
 *
 * Performance note (Jan 2025):
 * Benchmarks showed direct file reads are fast enough without caching:
 * - Typical config (1KB): ~0.5ms per read
 * - Large config (50KB): ~1.6ms per read
 * - Missing config: ~0.01ms per read
 * Config is read 1-2 times per command (schema resolution + instruction loading),
 * adding ~1-3ms total overhead. Caching would add complexity (mtime checks,
 * invalidation logic) for negligible benefit. Direct reads also ensure config
 * changes are reflected immediately without stale cache issues.
 *
 * @param projectRoot - The root directory of the project (where `.xirang/` lives)
 * @returns Parsed config or null if file doesn't exist
 */
export function readProjectConfig(projectRoot: string, warn: (message: string) => void = (message) => diagnostic(message, 'CONFIG_WARNING'), includeExtensionValues = false): ProjectConfig | null {
  const { path: configPath, present } = projectConfigPath(projectRoot);
  if (!present) return null;

  try {
    const { raw, warnings } = parseProjectConfigYaml(readFileSync(configPath, 'utf-8'));
    for (const warning of warnings) warn(warning.message);
    const config = interpretProjectConfig(raw, warn);
    if (includeExtensionValues && config) {
      addExtensionConfigValues(config, raw, extensionNamespaces(projectRoot, config.extensions ?? ['git']));
    }
    return config;
  } catch (error) {
    warn(`Failed to parse .xirang/config.yaml: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

/** Keep YAML library diagnostics in the caller's output channel. */
export function parseProjectConfigYaml(content: string) {
  // Report parse warnings explicitly. The YAML library's collection-key
  // conversion notice is not a project configuration diagnostic.
  const document = parseDocument(content, { logLevel: 'silent' });
  if (document.errors.length) throw new Error(document.errors.map(error => error.message).join('; '));
  return { raw: document.toJS() as unknown, warnings: document.warnings };
}

/** Validate independent fields from an already-read configuration snapshot. */
export function interpretProjectConfig(raw: unknown, warn: (message: string) => void): ProjectConfig | null {
  if (!isPlainRecord(raw)) {
    warn(`.xirang/config.yaml is not a valid YAML object`);
    return null;
  }

  const config: Partial<ProjectConfig> = {};
  if (Array.isArray(raw.extensions)) {
    config.extensions = raw.extensions.filter((v): v is string => typeof v === 'string' && !!v.trim());
    if (config.extensions.length !== raw.extensions.length) warn('extensions contains invalid entries; expected nonempty strings');
  } else if (raw.extensions !== undefined) warn('extensions must be a list');
  if (isPlainRecord(raw.hooks)) {
    config.hooks = {};
    for (const [name, values] of Object.entries(raw.hooks)) {
      if (!hookNames.includes(name)) {
        const message = 'Unknown hook ' + name + '. Valid points: ' + hookNames.join(', ');
        if (!emittedRuleWarnings.has(message)) { emittedRuleWarnings.add(message); warn(message); }
      } else if (!Array.isArray(values)) warn('hooks.' + name + ' must be an array of strings');
      else {
        const items = values.filter((v): v is string => typeof v === 'string' && !!v.trim());
        if (items.length !== values.length) warn('hooks.' + name + ' contains invalid or empty strings');
        config.hooks[name] = items;
      }
    }
  } else if (raw.hooks !== undefined) warn('hooks must be a mapping');
  const version = ProjectConfigSchema.shape.configVersion.safeParse(raw.configVersion);
  if (version.success && version.data !== undefined) config.configVersion = version.data;
  else if (raw.configVersion !== undefined) warn('Invalid configVersion: expected an integer >= 1');

  const schemaResult = BuiltInSchemaIdSchema.safeParse(raw.schema);
  if (schemaResult.success) {
    config.schema = schemaResult.data;
  } else if (raw.schema !== undefined) {
    const label = typeof raw.schema === 'string' ? ` '${raw.schema}'` : ' value';
    warn(`Unsupported schema${label} in .xirang/config.yaml. Available: semantic-model`);
  }

  // Parse proseLanguage field using Zod, with docLanguage as a legacy fallback.
  if (raw.proseLanguage !== undefined) {
    const proseLanguageField = z.string().min(1);
    const proseLanguageResult = proseLanguageField.safeParse(raw.proseLanguage);

    if (proseLanguageResult.success) {
      config.proseLanguage = proseLanguageResult.data;
    } else {
      warn(`Invalid 'proseLanguage' field in config (must be non-empty string)`);
    }
  } else if (raw.docLanguage !== undefined) {
    const proseLanguageField = z.string().min(1);
    const proseLanguageResult = proseLanguageField.safeParse(raw.docLanguage);

    if (proseLanguageResult.success) {
      config.proseLanguage = proseLanguageResult.data;
    } else {
      warn(`Invalid 'docLanguage' field in config (must be non-empty string)`);
    }
  }

  // Missing fields select the managed file; never substitute it for an invalid explicit path.
  for (const key of GUIDANCE_FIELDS) {
    const selected = guidancePath.safeParse(raw[key] === undefined ? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[key] : raw[key]);
    if (selected.success) config[key] = selected.data;
    else warn(`Invalid '${key}' field in config: expected an absolute or project-root relative file path`);
  }

  // Parse context field with size limit
  if (raw.context !== undefined) {
    const contextField = z.string();
    const contextResult = contextField.safeParse(raw.context);

    if (contextResult.success) {
      const contextSize = Buffer.byteLength(contextResult.data, 'utf-8');
      if (contextSize > MAX_CONTEXT_SIZE) {
        warn(
          `Context too large (${(contextSize / 1024).toFixed(1)}KB, limit: ${MAX_CONTEXT_SIZE / 1024}KB)`
        );
        warn(`Ignoring context field`);
      } else {
        config.context = contextResult.data;
      }
    } else {
      warn(`Invalid 'context' field in config (must be string)`);
    }
  }

  // Parse architecture outline projection settings using Zod
  if (raw.architecture !== undefined) {
    const architectureField = z.object({
      outline: z
        .object({
          definitionDepth: z
            .number()
            .int()
            .min(0)
            .optional()
            .default(PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline.definitionDepth),
        })
        .optional()
        .default({ ...PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture.outline }),
    });
    const architectureResult = architectureField.safeParse(raw.architecture);

    if (architectureResult.success) {
      config.architecture = architectureResult.data;
    } else {
      config.architecture = cloneFunctionalDefaults().architecture;
      warn(
        `Invalid 'architecture.outline.definitionDepth' field in config (must be a non-negative integer)`
      );
    }
  }

  for (const key of ['profile', 'workflows', 'delivery', 'optimization']) {
    if (raw[key] !== undefined) warn(`${key} is retired and ignored; remove it from project configuration`);
  }

  for (const key of ['stageRules', 'rules']) {
    if (raw[key] !== undefined) warn(key + ' is retired; run xirang update to migrate');
  }
  if (isPlainRecord(raw.apply) && raw.apply.defaultIsolation !== undefined) warn('apply.defaultIsolation is retired; run xirang update to migrate');

  config.git = cloneFunctionalDefaults().git;
  const gitConfig = config.git!;
  if (raw.git !== undefined) {
    if (!isPlainRecord(raw.git)) {
      warn(`Invalid 'git' field in config (must be an object)`);
    } else {
      const rawGit = raw.git;
      if (rawGit.commitGuide !== undefined) {
        const guide = guidancePath.safeParse(rawGit.commitGuide);
        if (guide.success) gitConfig.commitGuide = guide.data;
        else warn('git.commitGuide must be a nonempty file path');
      }
      const isolation = ProjectConfigSchema.shape.git.unwrap().shape.isolation.safeParse(rawGit.isolation);
      if (isolation.success) gitConfig.isolation = isolation.data ?? 'ask';
      else warn('git.isolation must be ask, branch, worktree or none');

      if (rawGit.autoCommit !== undefined) {
        warn(
          'git.autoCommit is deprecated and ignored; archive handoff is handled by the agent; use git.commitGuide for commit guidance'
        );
      }

      if (rawGit.commitMessage !== undefined) warn('git.commitMessage is retired; use git.commitGuide');
      if (rawGit.archive !== undefined) {
        if (isPlainRecord(rawGit.archive)) {
          const rawArchive = rawGit.archive;
          const rawCommitMessage = rawArchive.commitMessage;
          if (isPlainRecord(rawCommitMessage) && rawCommitMessage.convention !== undefined) {
            warn(
              'git.archive.commitMessage.convention is deprecated and ignored; use git.commitGuide'
            );
          }
        } else {
          warn(`Invalid 'git.archive' field in config (must be an object)`);
        }
      }

      if (rawGit.merge !== undefined) {
        if (isPlainRecord(rawGit.merge)) {
          const rawMerge = rawGit.merge;

          if (rawMerge.strategy !== undefined) {
            const strategyResult = gitMergeStrategyField.safeParse(rawMerge.strategy);
            if (strategyResult.success) {
              gitConfig.merge.strategy = strategyResult.data;
            } else {
              warn('git.merge.strategy must be one of: no-ff, ff-only, squash');
            }
          }

          const rawCommitMessage = rawMerge.commitMessage;
          if (isPlainRecord(rawCommitMessage) && rawCommitMessage.convention !== undefined) {
            warn(
              'git.merge.commitMessage.convention is deprecated and ignored; use git.commitGuide'
            );
          }
        } else {
          warn(`Invalid 'git.merge' field in config (must be an object)`);
        }
      }

      if (rawGit.branch !== undefined) {
        if (isPlainRecord(rawGit.branch)) {
          const rawBranch = rawGit.branch;

          if (rawBranch.deleteAfterArchive !== undefined) {
            const deleteAfterArchiveResult = gitDeleteAfterArchiveField.safeParse(rawBranch.deleteAfterArchive);
            if (deleteAfterArchiveResult.success) {
              gitConfig.branch.deleteAfterArchive = deleteAfterArchiveResult.data;
            } else {
              warn('git.branch.deleteAfterArchive must be boolean');
            }
          }
        } else {
          warn(`Invalid 'git.branch' field in config (must be an object)`);
        }
      }
    }
  }

  return Object.keys(config).length ? config as ProjectConfig : null;
}

export function addExtensionConfigValues(config: ProjectConfig, raw: unknown, namespaces: ReadonlySet<string>) {
  if (!isPlainRecord(raw)) return;
  for (const key of namespaces) {
    if (isExtensionConfigKey(key)) {
      (config[extensionConfigValues] ??= Object.create(null))[key] = Object.hasOwn(raw, key) ? raw[key] : undefined;
    }
  }
}

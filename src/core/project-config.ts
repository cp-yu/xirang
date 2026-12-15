import { diagnosticKey, yamlValue, yamlPosition } from './yaml-diagnostic.js';
import { artifactRepair, invalidUtf8Line, sourceLocation } from './artifact-repair.js';
import { extensionNamespaces } from './hooks/manifest.js';
import { reportDiagnostic, askConfig } from '../utils/output.js';
import { readFileSync } from 'fs';
import path from 'path';
import { parseDocument, type Document } from 'yaml';
import type { ArtifactRepair } from './artifact-repair.js';
import { z } from 'zod';
import { projectConfigPath } from './project-config-path.js';
import { hookNames } from './hooks/registry.js';

const BuiltInSchemaIdSchema = z.enum(['semantic-model']);

export const GUIDANCE_FIELDS = ['decomposition', 'reach', 'reassessment', 'optReassessment'] as const;

export const PROJECT_CONFIG_FUNCTIONAL_DEFAULTS = {
  decomposition: '.xirang/references/model/decomposition.md' as const,
  reach: '.xirang/references/quality/reach.md' as const,
  reassessment: '.xirang/references/quality/reassessment.md' as const,
  optReassessment: '.xirang/references/quality/opt-reassessment.md' as const,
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
  reach: guidancePath.optional(),
  reassessment: guidancePath.optional(),
  optReassessment: guidancePath.optional(),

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

const IGNORED_PROJECT_CONFIG_PATHS = [
  'profile', 'workflows', 'delivery', 'propose', 'optimization',
  'git.commitMessage.boundary', 'git.commitMessage.archive', 'git.commitMessage.merge',
  'git.autoCommit', 'git.archive.commitMessage.convention', 'git.merge.messageFrom', 'git.merge.commitMessage.convention',
] as const;

const incompatibleFields = ['stageRules', 'rules', 'apply.defaultIsolation'];
// Retired keys may not be reclaimed by an extension, including the former version key.
const reservedPrefixes = new Set(['configVersion', ...incompatibleFields, ...IGNORED_PROJECT_CONFIG_PATHS].map(field => field.split('.')[0]));

export function isExtensionConfigKey(key: string) {
  const [prefix] = key.split('.');
  return !reservedPrefixes.has(prefix) && !Object.hasOwn(ProjectConfigSchema.shape, prefix) && !(prefix in Object.prototype);
}

export const extensionConfigValues = Symbol('extensionConfigValues');
export type ProjectConfig = z.infer<typeof ProjectConfigSchema> & { [extensionConfigValues]?: Record<string, unknown> };

const MAX_CONTEXT_SIZE = 50 * 1024; // 50KB hard limit

type MaterializedProjectConfigDefaults = Pick<ProjectConfig, 'schema'> &
  Partial<Pick<ProjectConfig, 'proseLanguage'>> & {
    decomposition: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.decomposition;
    architecture: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.architecture;
    extensions: string[];
    git: typeof PROJECT_CONFIG_FUNCTIONAL_DEFAULTS.git;
  };

function cloneFunctionalDefaults() {
  return {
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
  return typeof value === 'object' && value !== null && Object.getPrototypeOf(value) === Object.prototype;
}

export function addExtensionConfigValues(config: ProjectConfig, raw: unknown, namespaces: ReadonlySet<string>) {
  if (!isPlainRecord(raw)) return;
  for (const key of namespaces) {
    if (isExtensionConfigKey(key)) {
      (config[extensionConfigValues] ??= Object.create(null))[key] = Object.hasOwn(raw, key) ? raw[key] : undefined;
    }
  }
}

export interface ConfigIssue {
  severity: 'error' | 'warning';
  code: string;
  field: string;
  message: string;
  suggestion: string;
  repair?: ArtifactRepair;
}

/** Keep individual valid fields even when an adjacent value is malformed. */
function interpretProjectConfig(raw: Record<string, unknown>): ProjectConfig {
  const fields = ProjectConfigSchema.shape;
  const config: ProjectConfig = {};
  const schema = fields.schema.safeParse(raw.schema);
  if (schema.success && schema.data !== undefined) config.schema = schema.data;
  const language = fields.proseLanguage.safeParse(raw.proseLanguage === undefined ? raw.docLanguage : raw.proseLanguage);
  if (language.success && language.data !== undefined) config.proseLanguage = language.data;
  if (typeof raw.context === 'string' && Buffer.byteLength(raw.context) <= MAX_CONTEXT_SIZE) config.context = raw.context;
  if (Array.isArray(raw.extensions)) {
    config.extensions = raw.extensions.filter((v): v is string => typeof v === 'string' && !!v.trim());
  }
  if (isPlainRecord(raw.hooks)) {
    config.hooks = {};
    for (const [name, values] of Object.entries(raw.hooks)) {
      if (hookNames.includes(name) && Array.isArray(values)) {
        config.hooks[name] = values.filter((v): v is string => typeof v === 'string' && !!v.trim());
      }
    }
  }
  for (const key of GUIDANCE_FIELDS) {
    const selected = guidancePath.safeParse(raw[key] === undefined ? PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[key] : raw[key]);
    if (selected.success) config[key] = selected.data;
  }
  const defaults = cloneFunctionalDefaults();
  if (raw.architecture !== undefined) {
    config.architecture = fields.architecture.safeParse(raw.architecture).data ?? defaults.architecture;
  }
  const git: NonNullable<ProjectConfig['git']> = defaults.git;
  config.git = git;
  if (isPlainRecord(raw.git)) {
    const shape = fields.git.unwrap().shape;
    const guide = shape.commitGuide.safeParse(raw.git.commitGuide);
    if (guide.success && guide.data !== undefined) git.commitGuide = guide.data;
    git.isolation = shape.isolation.safeParse(raw.git.isolation).data ?? defaults.git.isolation;
    git.merge = shape.merge.safeParse(raw.git.merge).data ?? defaults.git.merge;
    git.branch = shape.branch.safeParse(raw.git.branch).data ?? defaults.git.branch;
  }
  return config;
}

function projectRepair(location?: ArtifactRepair['location'], field?: PropertyKey[]) {
  return { ...artifactRepair('project.yaml', undefined, field, location),
    agentPrompt: `${askConfig} Preserve unrelated values, comments and layout. Run xirang config check after the authorized repair and report the changes and result.` };
}

export function readProjectConfigFile(projectRoot: string) {
  const file = projectConfigPath(projectRoot);
  const issues: ConfigIssue[] = [];
  let source: string | undefined;
  let document: Document | undefined;
  let raw: unknown;
  try {
    if (file.pathError) throw file.pathError;
    const bytes = readFileSync(file.path);
    const invalid = invalidUtf8Line(bytes);
    if (invalid) {
      issues.push({ severity: 'error', code: 'CONFIG_UNREADABLE', field: '', message: 'Expected UTF-8 at line ' + invalid.line,
        suggestion: 'Check the active configuration file.', repair: projectRepair() });
      return { ...file, config: null, raw, document, source, issues };
    }
    source = bytes.toString('utf8');
    // The library's pretty errors include adjacent, potentially unrelated settings.
    document = parseDocument(source, { logLevel: 'error', prettyErrors: false, keepSourceTokens: true });
    if (document.errors.length) throw document.errors[0];
    raw = yamlValue(document);
    for (const warning of document.warnings) issues.push({
      severity: 'warning', code: 'CONFIG_WARNING', field: '', message: warning.message,
      suggestion: 'Check the YAML syntax and tags in the project configuration.',
    });
  } catch (error) {
    const offset = document?.errors[0]?.pos[0];
    const location = source !== undefined && offset !== undefined ? sourceLocation(source, offset) : undefined;
    const reason = error instanceof Error ? error.message : String(error);
    issues.push({ severity: 'error', code: 'CONFIG_UNREADABLE', field: '',
      message: location ? reason + ' at line ' + location.line : reason,
      suggestion: file.present ? 'Check the active configuration file.' : 'Use xirang setup to create the project configuration.',
      repair: source !== undefined ? projectRepair(location) : undefined });
  }
  const config = isPlainRecord(raw) ? interpretProjectConfig(raw) : null;
  return { ...file, config, raw, document, source, issues };
}

const legacyContainers: Record<string, z.ZodType> = {
  apply: z.object({}),
  'git.commitMessage': z.object({}),
  'git.archive': z.object({ commitMessage: z.object({ convention: z.unknown() }) }),
  'git.merge.commitMessage': z.object({ convention: z.unknown() }),
};

export function inspectConfigValues(snapshot: ReturnType<typeof readProjectConfigFile>, namespaces?: ReadonlySet<string>, check = false) {
  const { raw, document, source, issues } = snapshot;
  const invalidPaths: PropertyKey[][] = [];
  const incompatible = new Set<ConfigIssue>();
  const result = { invalidPaths, incompatible };
  if (!document || source === undefined || raw === undefined) return result;
  const refs = snapshot.config?.extensions;
  // Core queries and managed refreshes do not open extension manifests.
  const deferExtensionFields = !namespaces && refs?.some(ref => ref !== 'git');
  const ignoredAncestors = new WeakSet<object>();
  function ignored(value: unknown, field: string) {
    if (!check && field === 'propose') return;
    const replacement = field.startsWith('git.') && field !== 'git.merge.messageFrom' ? ' Use git.commitGuide for commit guidance.' : '';
    issues.push({ field, severity: 'warning', code: 'IGNORED_CONFIG', message: 'Retired field, ignored', suggestion: `Remove ${field}.${replacement}` });
    if (!check || !value || typeof value !== 'object' || ignoredAncestors.has(value)) return;
    ignoredAncestors.add(value);
    for (const [key, child] of Object.entries(value)) ignored(child, `${field}.${diagnosticKey(value, key)}`);
    ignoredAncestors.delete(value);
  }
  const invalid = (parts: PropertyKey[], reason: string | ((path: PropertyKey[]) => string), code = 'INVALID_CONFIG') => {
    let owner: unknown = raw;
    const path = parts.map(key => {
      const label = typeof key === 'string' ? diagnosticKey(owner, key) : key;
      owner = owner && typeof owner === 'object' ? (owner as Record<PropertyKey, unknown>)[key] : undefined;
      return label;
    });
    const field = path.join('.');
    const message = typeof reason === 'string' ? reason : reason(path);
    const location = path.some((key, i) => key !== parts[i]) ? yamlPosition(source, path.map(String)).location : undefined;
    const issue: ConfigIssue = { field, message, severity: 'error', code,
      suggestion: 'Check the spelling and supported values with xirang config.',
      repair: projectRepair(location, path) };
    invalidPaths.push(parts);
    issues.push(issue);
    return issue;
  };
  function visit(value: unknown, schema: z.ZodType, parts: PropertyKey[]) {
    while (schema instanceof z.ZodOptional || schema instanceof z.ZodDefault) schema = schema.unwrap() as z.ZodType;
    if (schema instanceof z.ZodObject && isPlainRecord(value)) {
      for (const [key, child] of Object.entries(value)) {
        const path = [...parts, key];
        const field = path.join('.');
        // Registered paths use dots only between keys. Literal dots belong to the YAML key.
        const registered = path.every(part => !String(part).includes('.'));
        if (registered && incompatibleFields.includes(field)) incompatible.add(invalid(path, 'Incompatible configuration field'));
        else if (registered && IGNORED_PROJECT_CONFIG_PATHS.some(item => item === field)) ignored(child, field);
        else if (registered && Object.hasOwn(legacyContainers, field)) visit(child, legacyContainers[field], path);
        else if (!parts.length && isExtensionConfigKey(key) && (deferExtensionFields || namespaces?.has(key))) continue;
        else if (!Object.hasOwn(schema.shape, key)) invalid(path, keys => `Unknown field ${keys.join('.')}, possible spelling mistake`);
        else visit(child, schema.shape[key], path);
      }
    } else {
      const result = schema.safeParse(value);
      if (!result.success) for (const error of result.error.issues) {
        if (parts[0] === 'hooks' && error.code === 'invalid_key') {
          const message = (keys: PropertyKey[]) => `Unknown hook ${String(keys[parts.length])}. Valid points: ${hookNames.join(', ')}`;
          invalid([...parts, ...error.path], message, check ? 'INVALID_CONFIG' : 'UNKNOWN_HOOK');
        } else if (parts[0] === 'schema' && typeof value === 'string') {
          invalid(parts, 'Unsupported schema. Available: semantic-model');
        } else invalid([...parts, ...error.path], error.message);
      }
    }
  }
  if (!isPlainRecord(raw)) {
    invalid([], 'Configuration must be a YAML object');
    return result;
  }
  visit(raw, ProjectConfigSchema, []);
  if (typeof raw.context === 'string' && Buffer.byteLength(raw.context) > MAX_CONTEXT_SIZE) {
    invalid(['context'], `Ignoring context (${Buffer.byteLength(raw.context)} bytes, limit: ${MAX_CONTEXT_SIZE} bytes)`);
  }
  return result;
}

export function reportConfigIssue(issue: ConfigIssue, path: string, json?: boolean) {
  const message = [path, issue.field, issue.message].filter(Boolean).join(': ');
  reportDiagnostic({ ...issue, path, message: issue.code === 'CONFIG_WARNING' ? message : issue.message, suggestion: `${askConfig} ${issue.suggestion}` }, json, message);
}

/** Missing files alone permit callers to select defaults. */
export function loadProjectConfig(projectRoot: string, options: {
  includeExtensionValues?: boolean;
  reportMissing?: boolean;
  json?: boolean;
} = {}) {
  const { includeExtensionValues, reportMissing, json } = options;
  const snapshot = readProjectConfigFile(projectRoot);
  const { config, raw, issues } = snapshot;
  const namespaces = includeExtensionValues && config ? extensionNamespaces(projectRoot, config.extensions ?? ['git']) : undefined;
  if (namespaces && config) addExtensionConfigValues(config, raw, namespaces);
  const { incompatible } = inspectConfigValues(snapshot, namespaces);
  for (const issue of issues) {
    if (!snapshot.present && !reportMissing) continue;
    const code = issue.code === 'CONFIG_UNREADABLE' || incompatible.has(issue) ? issue.code : 'CONFIG_WARNING';
    reportConfigIssue({ ...issue, code, severity: code === 'CONFIG_WARNING' ? 'warning' : 'error' }, snapshot.path, json);
  }
  return { ...snapshot, incompatible: incompatible.size > 0 };
}

export function readProjectConfig(projectRoot: string, options: { requireCompatibleRules?: boolean } = {}): ProjectConfig | null {
  const { config, path, present, incompatible } = loadProjectConfig(projectRoot);
  if (!present) return null;
  if (!config || (options.requireCompatibleRules && incompatible)) throw new Error(`Cannot use project configuration at ${path}`);
  return config;
}

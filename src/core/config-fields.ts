import { z } from 'zod';
import { hookNames } from './hooks/registry.js';
import { ProjectConfigSchema, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from './project-config.js';

export interface ProjectConfigField {
  path: string;
  description: string;
  scope: string;
  example?: unknown;
  reference?: boolean;
}

export const PROJECT_CONFIG_FIELDS: readonly ProjectConfigField[] = [
  { path: 'schema', description: 'Built-in workflow schema.', scope: 'artifact workflow', example: 'semantic-model' },
  { path: 'proseLanguage', description: 'Language of authored prose; preserve canonical headings, IDs, keys, paths and code tokens.', scope: 'all applicable artifacts', example: 'zh-CN' },
  { path: 'docLanguage', description: 'Read alias used only when proseLanguage is absent.', scope: 'all applicable artifacts', example: 'zh-CN' },
  { path: 'decomposition', description: 'Absolute or project-root relative path to the decomposition guidance file.', scope: 'structural work', reference: true },
  { path: 'reach', description: 'Absolute or project-root relative guidance path. To customize, copy .xirang/references/quality/reach.md and state which cases a guarantee covers.', scope: 'guarantee reach', example: 'docs/guarantee-reach.md', reference: true },
  { path: 'reassessment', description: 'Absolute or project-root relative guidance path. Copy .xirang/references/quality/reassessment.md to customize when corrections need independent reassessment.', scope: 'after handling a round of findings', example: 'docs/reassessment.md', reference: true },
  { path: 'optReassessment', description: 'Absolute or project-root relative guidance path. Copy .xirang/references/quality/opt-reassessment.md to customize when retained improvements need independent reassessment.', scope: 'after Opt', example: 'docs/opt review.md', reference: true },
  { path: 'context', description: 'Project background, preserved verbatim; maximum 50KB.', scope: 'all applicable artifacts', example: 'Tech stack: TypeScript, Node.js' },
  { path: 'architecture.outline.definitionDepth', description: 'Non-negative Definition loading depth; does not crop the tree or control browser expansion. --definition-depth overrides one query.', scope: 'arch outline' },
  { path: 'git.isolation', description: 'Implementation checkout selection.', scope: 'Git extension' },
  { path: 'git.commitGuide', description: 'Optional project-relative, home-relative (~/), or absolute commit guidance file.', scope: 'commit messages', reference: true, example: 'docs/commit-guide.md' },
  { path: 'git.merge.strategy', description: 'Merge strategy.', scope: 'Archive' },
  { path: 'git.branch.deleteAfterArchive', description: 'Whether to delete the completed change branch.', scope: 'Archive' },
  { path: 'extensions', description: 'Ordered extension names or directories; see .xirang/hooks.md.', scope: 'hook delivery' },
  { path: 'hooks', description: 'Project guidance appended after enabled extensions. Each point applies only to its own consumer; an empty list adds no guidance.', scope: 'matching hook point only', example: { 'proposal.before': ['State the verification method'] } },
];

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

export function allowedConfigValues(key: string): readonly unknown[] | undefined {
  if (key === 'hooks') return hookNames;
  let schema: z.ZodType = ProjectConfigSchema;
  for (const part of key.split('.')) {
    while (schema instanceof z.ZodOptional || schema instanceof z.ZodDefault) schema = schema.unwrap() as z.ZodType;
    if (!(schema instanceof z.ZodObject)) return undefined;
    schema = schema.shape[part];
  }
  while (schema instanceof z.ZodOptional || schema instanceof z.ZodDefault) schema = schema.unwrap() as z.ZodType;
  return schema instanceof z.ZodEnum ? schema.options : schema instanceof z.ZodBoolean ? [true, false] : undefined;
}

export function describeProjectConfig(): string {
  return [
    'Project configuration: .xirang/config.yaml (.yml fallback; .yaml takes precedence).',
    'xirang config: documentation; xirang config project: effective values; xirang config check: detailed read-only validation.',
    'Global tool settings: config path/list/get/set/unset/reset/edit (--scope global).',
    '',
    ...PROJECT_CONFIG_FIELDS.map(field => {
      const value = fieldDefault(field.path);
      const allowed = allowedConfigValues(field.path);
      return `${field.path} — ${field.description}${allowed ? ` Allowed: ${allowed.join(", ")}.` : ""}\n  Scope: ${field.scope}. ${value === undefined ? `Optional; example: ${JSON.stringify(field.example)}` : `Default: ${JSON.stringify(value)}`}`;
    }),
  ].join('\n');
}

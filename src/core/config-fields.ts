import { cliLiteral } from '../utils/cli-text.js';
import { z } from 'zod';
import { builtInExtensions, hookNames } from './hooks/registry.js';
import { ProjectConfigSchema, fieldDefault } from './project-config-schema.js';

export interface ProjectConfigField {
  path: string;
  description: string;
  scope: string;
  example?: unknown;
  reference?: boolean;
}

export const PROJECT_CONFIG_FIELDS: readonly ProjectConfigField[] = [
  { path: 'schema', description: 'Select the format of the Semantic Model and Change artifacts.', scope: 'Semantic Model and Change artifacts', example: 'semantic-model' },
  { path: 'proseLanguage', description: 'Language of authored prose; preserve canonical headings, identities, keys, paths and code tokens.', scope: 'all applicable artifacts', example: 'zh-CN' },
  { path: 'docLanguage', description: 'Read alias used only when `proseLanguage` is absent.', scope: 'all applicable artifacts', example: 'zh-CN' },
  { path: 'decomposition', description: 'Path to decomposition guidance, absolute or relative to the project root directory. To customize it, select a separate project file.', scope: 'forming or reorganizing a hierarchy and assessing how a Change affects the existing Semantic Model', reference: true },
  { path: 'modelMaintenance', description: 'Path to Semantic Model maintenance guidance, absolute or relative to the project root directory. To replace the default policy, copy it to a separate project file and select that file.', scope: 'deciding whether and how to revise the existing Semantic Model for a Change, alongside decomposition guidance', reference: true },
  { path: 'correctionReview', description: 'Absolute guidance path or path relative to the project root directory. Copy `.xirang/references/quality/review-after-corrections.md` to customize when corrections need independent Follow-up Review.', scope: 'after handling a round of findings', example: 'docs/review-after-corrections.md', reference: true },
  { path: 'optimizationReview', description: 'Absolute guidance path or path relative to the project root directory. Copy `.xirang/references/quality/review-after-optimization.md` to customize when retained improvements need independent Follow-up Review.', scope: 'after Optimization', example: 'docs/opt review.md', reference: true },
  { path: 'context', description: 'Project background, preserved verbatim; maximum 50 KB.', scope: 'all applicable artifacts', example: 'Tech stack: TypeScript, Node.js' },
  { path: 'model.outline.depth', description: 'Set how many levels below the starting Element `xirang model show-outline` displays from either model source. Use `--depth` or `--all-descendants` to override it for one invocation.', scope: 'model show-outline' },
  { path: 'git.isolation', description: 'Select whether Apply uses the current checkout or an isolated checkout.', scope: 'Git extension' },
  { path: 'git.commitGuide', description: 'Optional path to commit message guidance, relative to the project root directory, relative to the home directory (`~/`), or absolute.', scope: 'commit messages', reference: true, example: 'docs/commit-guide.md' },
  { path: 'git.merge.strategy', description: 'Select how Archive merges an isolated implementation checkout.', scope: 'Archive' },
  { path: 'git.branch.deleteAfterArchive', description: 'Select whether Archive deletes the completed Change branch.', scope: 'Archive' },
  { path: 'extensions', description: `Ordered names or directories. Enable all built-ins with [${builtInExtensions.join(', ')}]. The list replaces [git]; omitting git disables it. See \`.xirang/hooks.md\`.`, scope: 'hook delivery' },
  { path: 'hooks', description: 'Project guidance appended after enabled extensions. Each point applies only to its own consumer; an empty list adds no guidance.', scope: 'matching hook point only', example: { 'proposal.before': ['State the verification method'] } },
];

export { configValue, fieldDefault } from './project-config-schema.js';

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
    'Project configuration: `.xirang/config.yaml` (`.xirang/config.yml` is the fallback).',
    'Use `xirang config` for documentation, `xirang config project` for effective values, or `xirang config check` for a read-only check.',
    'Use `xirang config path` to locate the global configuration, or the `list`, `get`, `set`, `unset`, `reset` and `edit` subcommands to manage it.',
    '',
    ...PROJECT_CONFIG_FIELDS.map(field => {
      const value = fieldDefault(field.path);
      const allowed = allowedConfigValues(field.path);
      const detail = value !== undefined ? `Default: ${cliLiteral(JSON.stringify(value))}.`
        : field.example === undefined ? 'Optional.' : `Optional; example: ${cliLiteral(JSON.stringify(field.example))}.`;
      return `${cliLiteral(field.path)} — ${field.description}${allowed ? ` Allowed values: ${allowed.map(value => cliLiteral(String(value))).join(', ')}.` : ''}\n  Scope: ${field.scope}. ${detail}`;
    }),
  ].join('\n');
}

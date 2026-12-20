import fs from 'node:fs';
import { cliLiteral } from '../utils/cli-text.js';
import { checkExtensions } from './hooks/load.js';
import { isExtensionError } from './hooks/manifest.js';
import { addExtensionConfigValues, inspectConfigValues, isExtensionConfigKey, readProjectConfigFile } from './project-config.js';
import { normalizeProjectConfig } from './config-projection.js';
import { allowedConfigValues, PROJECT_CONFIG_FIELDS, type ProjectConfigField } from './config-fields.js';
import { configValue, fieldDefault } from './project-config-schema.js';
import { resolveConfigReference } from './project-config-path.js';

type FieldSource = 'explicit' | 'default' | 'absent' | 'fallback' | 'ignored' | 'alias:docLanguage';
type CheckedField = Omit<ProjectConfigField, 'reference'> & {
  source: FieldSource;
  value: unknown;
  allowedValues?: readonly unknown[];
};

/**
 * Check the project configuration. Each field appears once in `fields`; problems are returned
 * separately so the caller reports each exactly once.
 */
export async function checkProjectConfig(projectRoot: string) {
  const snapshot = readProjectConfigFile(projectRoot);
  const { path: configPath, unusedFiles, present, raw, issues, config: core } = snapshot;
  const parsed = core !== null;
  const workspace = parsed ? await checkExtensions(projectRoot, core) : undefined;
  const rejected = workspace ? addExtensionConfigValues(snapshot, workspace.namespaces) : undefined;
  const { invalidPaths } = inspectConfigValues(snapshot, workspace, true);
  const effective = parsed ? normalizeProjectConfig(core) : undefined;
  const fields: CheckedField[] = parsed ? PROJECT_CONFIG_FIELDS.filter(field => field.path !== 'docLanguage').map(field => {
    const value = configValue(effective, field.path);
    const fallback = fieldDefault(field.path);
    const languageAlias = field.path === 'proseLanguage' && configValue(raw, 'proseLanguage') === undefined && configValue(raw, 'docLanguage') !== undefined;
    let source: FieldSource = languageAlias ? 'alias:docLanguage'
      : configValue(raw, field.path) !== undefined ? 'explicit'
      : value !== undefined && fallback !== undefined ? 'default' : 'absent';
    const parts = (languageAlias ? 'docLanguage' : field.path).split('.');
    if (invalidPaths.some(path => path.length && parts.every((key, i) => i >= path.length || path[i] === key))) {
      source = value !== undefined && fallback !== undefined ? 'fallback' : 'ignored';
    }
    const { reference: _reference, ...description } = field;
    return { ...description, allowedValues: allowedConfigValues(field.path), value, source };
  }) : [];
  if (effective && workspace) {
    for (const key of workspace.namespaces) {
      const ignored = rejected?.has(key);
      if (!isExtensionConfigKey(key) || (!ignored && !Object.hasOwn(effective, key))) continue;
      fields.push({ path: key, description: `Configuration declared by ${key}`, scope: `extension ${key}`,
        allowedValues: undefined, value: (effective as unknown as Record<string, unknown>)[key], source: ignored ? 'ignored' : 'explicit' });
    }
  }
  for (const field of PROJECT_CONFIG_FIELDS.filter(field => field.reference)) {
    const value = configValue(effective, field.path);
    if (typeof value !== 'string') continue;
    const target = resolveConfigReference(projectRoot, field.path, value);
    try {
      fs.accessSync(target, fs.constants.R_OK);
      if (!fs.statSync(target).isFile()) throw new Error('not a readable file');
    } catch (error) {
      issues.push({ level: field.path === 'git.commitGuide' ? 'warning' : 'error', code: 'CONFIG_REFERENCE_UNREADABLE', field: field.path, message: `Cannot read ${cliLiteral(field.path)} at ${cliLiteral(target)} (${cliLiteral(error instanceof Error ? error.message : String(error))}).`, suggestion: 'Correct the reference or make the configured guidance readable.' });
    }
  }
  const problems = workspace?.problems ?? [];
  const unique = [...new Map(issues.map(issue => [JSON.stringify([issue.code, issue.repair?.field ?? issue.field, issue.line, issue.message]), issue])).values()];
  const extensionErrors = problems.filter(isExtensionError).length;
  const errors = unique.filter(issue => issue.level === 'error').length + extensionErrors;
  return {
    config: core, issues: unique, problems,
    counts: { errors, warnings: unique.filter(issue => issue.level === 'warning').length + problems.length - extensionErrors },
    data: { file: { path: configPath, present, unusedFiles }, valid: !errors, checkable: parsed, fields },
  };
}

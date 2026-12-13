import fs from 'node:fs';
import { checkHookWorkspace } from './hooks/load.js';
import { addExtensionConfigValues, inspectConfigValues, isExtensionConfigKey, readProjectConfigFile } from './project-config.js';
import { normalizeProjectConfig } from './config-projection.js';
import { configValue, fieldDefault, allowedConfigValues, PROJECT_CONFIG_FIELDS } from './config-fields.js';
import { resolveConfigReference } from './project-config-path.js';

export async function checkProjectConfig(projectRoot: string) {
  const snapshot = readProjectConfigFile(projectRoot);
  const { path: configPath, ignoredPaths, raw, issues, config: core } = snapshot;
  const parsed = core !== null;
  const workspace = parsed ? await checkHookWorkspace(projectRoot, core) : undefined;
  if (core && workspace) addExtensionConfigValues(core, raw, workspace.namespaces);
  const { invalidPaths } = inspectConfigValues(snapshot, workspace?.namespaces, true);
  const runtimeWarnings = issues
    .filter(issue => issue.code === 'INVALID_CONFIG' || (issue.code === 'IGNORED_CONFIG' && issue.field.split('.')[0] !== 'propose'))
    .map(issue => [issue.field, issue.message].filter(Boolean).join(': '));
  const effective = parsed ? normalizeProjectConfig(core) : undefined;
  const fields = PROJECT_CONFIG_FIELDS.filter(field => field.path !== 'docLanguage').map(field => {
    const value = configValue(effective, field.path);
    let source = configValue(raw, field.path) !== undefined ? 'explicit' : value !== undefined && fieldDefault(field.path) !== undefined ? 'default' : 'absent';
    if (field.path === 'proseLanguage' && configValue(raw, 'proseLanguage') === undefined && configValue(raw, 'docLanguage') !== undefined) source = 'docLanguage';
    const parts = field.path.split('.');
    if (invalidPaths.some(path => path.length && parts.every((key, i) => i >= path.length || path[i] === key))) {
      source = value === undefined ? 'ignored' : 'fallback';
    }
    return { ...field, allowedValues: allowedConfigValues(field.path), value, source, checkable: parsed };
  });
  if (effective && workspace) {
    for (const key of workspace.namespaces) {
      if (!isExtensionConfigKey(key) || !Object.hasOwn(effective, key)) continue;
      fields.push({ path: key, description: `Configuration declared by ${key}`, scope: `extension ${key}`,
        value: (effective as unknown as Record<string, unknown>)[key], source: 'explicit', allowedValues: undefined, checkable: true });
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
      issues.push({ severity: field.path === 'git.commitGuide' ? 'warning' : 'error', code: 'CONFIG_REFERENCE_UNREADABLE', field: field.path, message: `${target}: ${error instanceof Error ? error.message : String(error)}`, suggestion: 'Correct the reference or provide a readable guidance file.' });
    }
  }
  if (workspace) {
    for (const error of workspace.errors) {
      issues.push({ severity: 'error', code: 'HOOK_WORKSPACE_UNREADABLE', field: 'extensions', message: error.message, suggestion: 'Check the extension manifest and knowledge file paths.' });
    }
  }
  return { path: configPath, ignoredPaths, effective, fields, runtimeWarnings, checkable: parsed, valid: !issues.some(issue => issue.severity === 'error'), issues };
}

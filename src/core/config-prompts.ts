import { stringify } from 'yaml';
import { materializeProjectConfigDefaults, type ProjectConfig } from './project-config.js';
import { PROJECT_CONFIG_FIELDS, configValue, fieldDefault, allowedConfigValues } from './config-fields.js';

export function serializeConfig(config: Partial<ProjectConfig>): string {
  const values = config.schema ? { ...materializeProjectConfigDefaults(config as ProjectConfig), ...config } : config;
  const lines: string[] = [];
  let previous: string[] = [];
  for (const field of PROJECT_CONFIG_FIELDS) {
    if (field.path === 'docLanguage') continue;
    const parts = field.path.split('.');
    const key = parts.pop()!;
    for (let depth = 0; depth < parts.length; depth++) {
      if (parts.slice(0, depth + 1).some((name, index) => name !== previous[index])) {
        lines.push('  '.repeat(depth) + parts[depth] + ':');
      }
    }
    previous = parts;
    const indent = '  '.repeat(parts.length);
    const value = configValue(values, field.path);
    const fallback = fieldDefault(field.path);
    const allowed = allowedConfigValues(field.path);
    lines.push(`${indent}# ${field.path}: ${field.description}${allowed ? ` Allowed: ${allowed.join(', ')}.` : ''}`,
      `${indent}# Scope: ${field.scope}. ${fallback === undefined ? 'Optional; no additional requirement when absent.' : `Default: ${JSON.stringify(fallback)}.`}`);
    const yaml = stringify({ [key]: value ?? field.example }).trimEnd();
    lines.push(...yaml.split('\n').map(line => indent + (value === undefined ? '# ' : '') + line), '');
  }
  return lines.join('\n') + '\n';
}

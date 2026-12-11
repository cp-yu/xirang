import { Command, Option } from 'commander';
import path from 'node:path';
import { diagnostic } from '../utils/output.js';
import { z } from 'zod';
import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import {
  getGlobalConfigPath,
  getGlobalConfig,
  saveGlobalConfig,
  GlobalConfig,
} from '../core/global-config.js';
import {
  getNestedValue,
  setNestedValue,
  deleteNestedValue,
  coerceValue,
  formatValueYaml,
  validateConfigKeyPath,
  validateConfig,
  DEFAULT_CONFIG,
} from '../core/config-schema.js';
import { readProjectConfig, extensionConfigValues, isExtensionConfigKey, ProjectConfigSchema, GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../core/project-config.js';
import { hookNames } from '../core/hooks/registry.js';
import { normalizeProjectConfig } from '../core/config-projection.js';

import { describeProjectConfig } from '../core/config-fields.js';
import { resolveConfigReference } from '../core/project-config-path.js';
import { checkProjectConfig } from '../core/config-check.js';
import { configRepairHint, formatConfigRepairHint } from '../core/config-repair.js';

function isProjectSelection(key: string): boolean {
  const parts = key.split('.');
  if (parts.some(part => !part || part in Object.prototype || part === 'prototype')) return false;
  if (parts[0] === 'hooks') return parts.length === 1 || hookNames.includes(parts.slice(1).join('.'));
  if (parts[0] === 'docLanguage') return false;
  let field: z.ZodType = ProjectConfigSchema;
  for (const part of parts) {
    while (field instanceof z.ZodOptional || field instanceof z.ZodDefault) field = field.unwrap() as z.ZodType;
    if (!(field instanceof z.ZodObject) || !Object.hasOwn(field.shape, part)) return false;
    field = field.shape[part];
  }
  return true;
}

/** Preserve source container types and array positions for repeated selections. */
function projectExtensionPath(result: Record<string, unknown>, namespace: string, root: unknown, parts: string[]): boolean {
  let source = root;
  let target = result;
  let key = namespace;
  for (const part of parts) {
    if (!part || part === 'prototype' || part in Object.prototype || !source || typeof source !== 'object' || !Object.hasOwn(source, part)) return false;
    if (Array.isArray(source) && !/^(0|[1-9]\d*)$/.test(part)) return false;
    target = (target[key] ??= Array.isArray(source) ? [] : {}) as Record<string, unknown>;
    source = (source as Record<string, unknown>)[part];
    key = part;
  }
  target[key] = structuredClone(source);
  return true;
}

function isPromptCancellationError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === 'ExitPromptError' || error.message.includes('force closed the prompt with SIGINT'))
  );
}

/**
 * Register the config command and all its subcommands.
 *
 * @param program - The Commander program instance
 */
export function registerConfigCommand(program: Command): void {
  const configCmd = program
    .command('config')
    .description('Project configuration documentation (config), effective values (project), validation (check); global tool settings via path/list/get/set/unset/reset/edit')
    .action(() => console.log(describeProjectConfig()))
    .option('--scope <scope>', 'Config scope (only "global" supported currently)')
    .hook('preAction', (thisCommand) => {
      const opts = thisCommand.opts();
      if (opts.scope && opts.scope !== 'global') {
        diagnostic('Global management supports only --scope global; use config project/check for project configuration.');
        process.exit(1);
      }
    });

  // config path
  configCmd
    .command('path')
    .description('Show config file location')
    .option('--json', 'Output as JSON')
    .action((options: { json?: boolean }) => {
      console.log(options.json ? JSON.stringify(getGlobalConfigPath()) : getGlobalConfigPath());
    });

  // config list
  configCmd
    .command('list')
    .description('Show all current settings')
    .option('--json', 'Output as JSON')
    .action((options: { json?: boolean }) => {
      const config = getGlobalConfig();

      if (options.json) {
        console.log(JSON.stringify(config));
      } else {
        console.log(formatValueYaml(config));
      }
    });

  // config project
  configCmd
    .command('project')
    .description('Show normalized project-level configuration')
    .option('--json', 'Output as JSON')
    .option('--select <key>', 'Select an effective config field (repeatable)', (value: string, previous: string[]) => [...previous, value], [])
    .addOption(new Option('--read <field>', 'Print source path and complete guidance file').choices([...GUIDANCE_FIELDS, 'git.commitGuide']).conflicts(['json', 'select']))
    .action((options: { json?: boolean; select: string[]; read?: typeof GUIDANCE_FIELDS[number] | 'git.commitGuide' }) => {
      const report = (message: string, code: string) => console.error(options.json
        ? JSON.stringify({ code, message }) : message);
      const includeExtensions = !options.read && (!options.select.length || options.select.some(isExtensionConfigKey));
      const config = readProjectConfig(process.cwd(), message => report(message, 'CONFIG_WARNING'), includeExtensions);
      const normalized = normalizeProjectConfig(config);
      const extensionFields = config?.[extensionConfigValues] ?? {};
      if (options.read) {
        const key = options.read;
        const file = key === 'git.commitGuide' ? normalized.git.commitGuide : normalized[key];
        if (key === 'git.commitGuide' && !file) return;
        try {
          if (!file) throw new Error('No valid guidance path in project configuration');
          const target = resolveConfigReference(process.cwd(), key, file);
          if (!fs.statSync(target).isFile()) throw new Error('Not a regular file');
          const body = fs.readFileSync(target, 'utf8');
          process.stdout.write(`# ${key}: ${file}\n${body}`);
        } catch (error) {
          if (key === 'git.commitGuide') {
            report('Cannot read git.commitGuide (' + file + '): ' + (error as Error).message, 'CONFIG_WARNING');
            return;
          }
          const actions = ['report-to-user', 'stop-dependent-work', 'do-not-substitute-policy'];
          if (file && !/[\\/]/.test(file)) actions.push('replace-bare-name-with-file-path');
          const hint = file === PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[key] ? ' Run xirang update to restore the default file.' : '';
          report(`Cannot read ${key}${file ? ` (${file})` : ''}: ${error instanceof Error ? error.message : error}.${hint}\nAgent actions: ${actions.join(', ')}`, 'CONFIG_REFERENCE_UNREADABLE');
          process.exitCode = 1;
        }
        return;
      }
      let result: Record<string, unknown> = normalized as unknown as Record<string, unknown>;
      if (options.select.length) {
        result = {};
        for (const key of options.select) {
          const namespace = Object.keys(extensionFields).filter(name => key === name || key.startsWith(name + '.'))
            .sort((a, b) => b.length - a.length)[0];
          if (namespace) {
            const suffix = key.slice(namespace.length + 1);
            if (!suffix && key === namespace) {
              if (extensionFields[namespace] !== undefined) result[namespace] = structuredClone(extensionFields[namespace]);
              continue;
            }
            if (suffix && projectExtensionPath(result, namespace, extensionFields[namespace], suffix.split('.'))) continue;
          }
          if (!isProjectSelection(key)) {
            report(`Invalid effective configuration field '${key}'`, 'INVALID_CONFIG_SELECTION');
            process.exitCode = 1;
            return;
          }
          if (key.startsWith('hooks.')) {
            const name = key.slice(6);
            if (Object.hasOwn(normalized.hooks, name)) result.hooks = { ...(result.hooks as Record<string, string[]>), [name]: normalized.hooks[name] };
            continue;
          }
          const value = getNestedValue(normalized as unknown as Record<string, unknown>, key);
          if (value !== undefined) setNestedValue(result, key, value);
        }
      }
      console.log(options.json ? JSON.stringify(result) : formatValueYaml(result));
    });

  configCmd
    .command('check')
    .description('Read-only detailed project configuration validation, effective values, sources and scopes')
    .option('--json', 'Output as JSON')
    .action(async (options: { json?: boolean }) => {
      const { issues, ...report } = await checkProjectConfig(process.cwd());
      console.log(options.json ? JSON.stringify(report) : formatValueYaml(report));
      for (const [index, issue] of issues.entries()) {
        const hint = !report.valid && index === issues.length - 1 ? configRepairHint(report.path) : undefined;
        console.error(options.json ? JSON.stringify({ ...issue, path: report.path, ...hint }) :
          [report.path + ': ' + issue.severity + ': ' + [issue.field, issue.message].filter(Boolean).join(': ') + '. ' + issue.suggestion,
            ...(hint ? [formatConfigRepairHint(hint)] : [])].join('\n'));
      }
      if (!report.valid) process.exitCode = 1;
    });

  // config get
  configCmd
    .command('get <key>')
    .description('Get a specific value (raw, scriptable)')
    .option('--json', 'Output as JSON')
    .action((key: string, options: { json?: boolean }) => {
      const config = getGlobalConfig();
      const value = getNestedValue(config as Record<string, unknown>, key);

      if (value === undefined) {
        diagnostic(`Configuration key "${key}" is not set`, 'CONFIG_KEY_NOT_FOUND');
        process.exitCode = 1;
        return;
      }

      if (options.json || (typeof value === 'object' && value !== null)) {
        console.log(JSON.stringify(value));
      } else {
        console.log(String(value));
      }
    });

  // config set
  configCmd
    .command('set <key> <value>')
    .description('Set a value (auto-coerce types)')
    .option('--string', 'Force value to be stored as string')
    .option('--allow-unknown', 'Allow setting unknown keys')
    .action((key: string, value: string, options: { string?: boolean; allowUnknown?: boolean }) => {
      const allowUnknown = Boolean(options.allowUnknown);
      const keyValidation = validateConfigKeyPath(key);
      if (!keyValidation.valid && (keyValidation.retired || !allowUnknown)) {
        const reason = keyValidation.reason ? ` ${keyValidation.reason}.` : '';
        diagnostic(`Error: Invalid configuration key "${key}".${reason}`);
        diagnostic('Use "xirang config list" to see available keys.');
        if (!keyValidation.retired) {
          diagnostic('Pass --allow-unknown to bypass this check.');
        }
        process.exitCode = 1;
        return;
      }

      const config = getGlobalConfig() as Record<string, unknown>;
      const coercedValue = coerceValue(value, options.string || false);

      // Create a copy to validate before saving
      const newConfig = JSON.parse(JSON.stringify(config));
      setNestedValue(newConfig, key, coercedValue);

      // Validate the new config
      const validation = validateConfig(newConfig);
      if (!validation.success) {
        diagnostic(`Error: Invalid configuration - ${validation.error}`);
        process.exitCode = 1;
        return;
      }

      // Apply changes and save
      setNestedValue(config, key, coercedValue);
      saveGlobalConfig(config as GlobalConfig);


    });

  // config unset
  configCmd
    .command('unset <key>')
    .description('Remove a key (revert to default)')
    .action((key: string) => {
      const config = getGlobalConfig() as Record<string, unknown>;
      const existed = deleteNestedValue(config, key);

      if (existed) {
        saveGlobalConfig(config as GlobalConfig);

      }
    });

  // config reset
  configCmd
    .command('reset')
    .description('Reset configuration to defaults')
    .option('--all', 'Reset all configuration (required)')
    .option('-y, --yes', 'Skip confirmation prompts')
    .action(async (options: { all?: boolean; yes?: boolean }) => {
      if (!options.all) {
        diagnostic('Error: --all flag is required for reset');
        diagnostic('Usage: xirang config reset --all [-y]');
        process.exitCode = 1;
        return;
      }

      if (!options.yes) {
        const { confirm } = await import('@inquirer/prompts');
        let confirmed: boolean;
        try {
          confirmed = await confirm({
            message: 'Reset all configuration to defaults?',
            default: false,
          });
        } catch (error) {
          if (isPromptCancellationError(error)) {
            diagnostic('Reset cancelled.', 'CANCELLED');
            process.exitCode = 130;
            return;
          }
          throw error;
        }

        if (!confirmed) {
          diagnostic('Reset cancelled.', 'CANCELLED');
          return;
        }
      }

      saveGlobalConfig({ ...DEFAULT_CONFIG });

    });

  // config edit
  configCmd
    .command('edit')
    .description('Open config in $EDITOR')
    .action(async () => {
      const editor = process.env.EDITOR || process.env.VISUAL;

      if (!editor) {
        diagnostic('Error: No editor configured');
        diagnostic('Set the EDITOR or VISUAL environment variable to your preferred editor');
        diagnostic('Example: export EDITOR=vim');
        process.exitCode = 1;
        return;
      }

      const configPath = getGlobalConfigPath();

      // Ensure config file exists with defaults
      if (!fs.existsSync(configPath)) {
        saveGlobalConfig({ ...DEFAULT_CONFIG });
      }

      // Spawn editor and wait for it to close
      // Avoid shell parsing to correctly handle paths with spaces in both
      // the editor path and config path
      const child = spawn(editor, [configPath], {
        stdio: 'inherit',
        shell: false,
      });

      await new Promise<void>((resolve, reject) => {
        child.on('close', (code) => {
          if (code === 0) {
            resolve();
          } else {
            reject(new Error(`Editor exited with code ${code}`));
          }
        });
        child.on('error', reject);
      });

      try {
        const rawConfig = fs.readFileSync(configPath, 'utf-8');
        const parsedConfig = JSON.parse(rawConfig);
        const validation = validateConfig(parsedConfig);

        if (!validation.success) {
          diagnostic(`Error: Invalid configuration - ${validation.error}`);
          process.exitCode = 1;
        }
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
          diagnostic(`Error: Config file not found at ${configPath}`);
        } else if (error instanceof SyntaxError) {
          diagnostic(`Error: Invalid JSON in ${configPath}`);
          diagnostic(error.message);
        } else {
          diagnostic(`Error: Unable to validate configuration - ${error instanceof Error ? error.message : String(error)}`);
        }
        process.exitCode = 1;
      }
    });
}

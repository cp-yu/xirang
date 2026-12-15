import { Command, Option } from 'commander';
import { diagnostic, reportDiagnostic, resultData, isJsonOutput, setExitCode } from '../utils/output.js';
import { z } from 'zod';
import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import {
  getGlobalConfigPath,
  getGlobalConfig,
  readGlobalConfigFile,
  saveGlobalConfig,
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
import { loadProjectConfig, reportConfigIssue, extensionConfigValues, isExtensionConfigKey, ProjectConfigSchema, GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../core/project-config.js';
import { hookNames } from '../core/hooks/registry.js';
import { normalizeProjectConfig } from '../core/config-projection.js';

import { describeProjectConfig } from '../core/config-fields.js';
import { resolveConfigReference } from '../core/project-config-path.js';
import { checkProjectConfig } from '../core/config-check.js';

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
        throw new Error('Global management supports only --scope global; use config project/check for project configuration.');
      }
    });

  // config path
  configCmd
    .command('path')
    .description('Show config file location')
    .option('--json', 'Output as JSON')
    .action((options: { json?: boolean }) => {
      if (options.json) resultData(getGlobalConfigPath());
      else console.log(getGlobalConfigPath());
    });

  // config list
  configCmd
    .command('list')
    .description('Show all current settings')
    .option('--json', 'Output as JSON')
    .action((options: { json?: boolean }) => {
      const config = getGlobalConfig();

      if (options.json) {
        resultData(config);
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
      const report = (message: string, code: string) => diagnostic(message, code, options.json);
      const includeExtensions = !options.read && (!options.select.length || options.select.some(isExtensionConfigKey));
      const { config, present, incompatible } = loadProjectConfig(process.cwd(), { includeExtensionValues: includeExtensions, json: options.json });
      if (present && !config) {
        setExitCode(1);
        return;
      }
      if (incompatible) setExitCode(1);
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
          setExitCode(1);
        }
        return;
      }
      let result: Record<string, unknown> = normalized as unknown as Record<string, unknown>;
      if (options.select.length) {
        result = {};
        for (const key of options.select) {
          const [namespace, ...parts] = key.split('.');
          if (Object.hasOwn(extensionFields, namespace)) {
            if (parts.length === 0) {
              if (extensionFields[namespace] !== undefined) result[namespace] = structuredClone(extensionFields[namespace]);
              continue;
            }
            if (projectExtensionPath(result, namespace, extensionFields[namespace], parts)) continue;
          }
          if (!isProjectSelection(key)) {
            report(`Invalid effective configuration field '${key}'`, 'INVALID_CONFIG_SELECTION');
            setExitCode(1);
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
      if (options.json) resultData(result);
      else console.log(formatValueYaml(result));
    });

  configCmd
    .command('check')
    .description('Read-only detailed project configuration validation, effective values, sources and scopes')
    .option('--json', 'Output as JSON')
    .action(async (options: { json?: boolean }) => {
      const { issues, ...report } = await checkProjectConfig(process.cwd());
      if (options.json) resultData(report);
      else console.log(formatValueYaml(report));
      for (const issue of issues) {
        reportConfigIssue(issue, report.path, options.json);
      }
      if (!report.valid) setExitCode(1);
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
        setExitCode(1);
        return;
      }

      if (options.json || (typeof value === 'object' && value !== null)) {
        resultData(value);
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
        reportDiagnostic({ code: 'INVALID_CONFIG_KEY', message: 'Invalid configuration key "' + key + '".' + reason,
          suggestion: 'Use "xirang config list" to see available keys.' + (keyValidation.retired ? '' : ' For an intentional custom key, use --allow-unknown.') });
        setExitCode(1);
        return;
      }

      const { config, valid } = readGlobalConfigFile();
      if (!valid) {
        setExitCode(1);
        return;
      }
      const coercedValue = coerceValue(value, options.string || false);

      setNestedValue(config, key, coercedValue);
      const validation = validateConfig(config);
      if (!validation.success) {
        diagnostic(`Error: Invalid configuration - ${validation.error}`);
        setExitCode(1);
        return;
      }

      saveGlobalConfig(config);
    });

  // config unset
  configCmd
    .command('unset <key>')
    .description('Remove a key (revert to default)')
    .action((key: string) => {
      const { config, valid } = readGlobalConfigFile();
      if (!valid) {
        setExitCode(1);
        return;
      }
      if (deleteNestedValue(config, key)) saveGlobalConfig(config);
    });

  // config reset
  configCmd
    .command('reset')
    .description('Reset configuration to defaults')
    .option('--all', 'Reset all configuration (required)')
    .option('-y, --yes', 'Skip confirmation prompts')
    .action(async (options: { all?: boolean; yes?: boolean }) => {
      if (!options.all) {
        reportDiagnostic({ code: 'INVALID_ARGUMENT', message: '--all flag is required for reset', suggestion: 'Confirm the reset scope with the user before running xirang config reset --all.' });
        setExitCode(1);
        return;
      }

      if (!options.yes && isJsonOutput()) {
        diagnostic('Resetting global configuration requires confirmation.', 'CONFIRMATION_REQUIRED');
        setExitCode(1);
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
            setExitCode(130);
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
      if (isJsonOutput()) {
        reportDiagnostic({ code: 'INTERACTIVE_ONLY', message: 'Editing requires an interactive editor.', suggestion: 'Run xirang config edit without --json, or use config set for a specific authorized change.' });
        setExitCode(1);
        return;
      }
      const editor = process.env.EDITOR || process.env.VISUAL;

      if (!editor) {
        reportDiagnostic({ code: 'EDITOR_REQUIRED', message: 'No editor configured', suggestion: 'Set EDITOR or VISUAL to your preferred editor before running xirang config edit.' });
        setExitCode(1);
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

      if (!readGlobalConfigFile({ required: true }).valid) setExitCode(1);
    });
}

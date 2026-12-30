import { Command, InvalidArgumentError, Option } from 'commander';
import { askConfig, diagnostic, reportDiagnostic, resultData, isJsonOutput, setExitCode } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import { CliError } from '../utils/diagnostic-registry.js';
import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import {
  getGlobalConfigPath,
  getGlobalConfig,
  readGlobalConfigFile,
  resetGlobalConfig,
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
  listConfigKeys,
} from '../core/config-schema.js';
import { loadProjectConfig, projectExtensionPath, reportConfigIssues, extensionConfigValues, isExtensionConfigKey, GUIDANCE_FIELDS, PROJECT_CONFIG_FUNCTIONAL_DEFAULTS } from '../core/project-config.js';
import { hookNames } from '../core/hooks/registry.js';
import { normalizeProjectConfig } from '../core/config-projection.js';

import { extensionDiagnostic } from '../core/hooks/manifest.js';
import { describeProjectConfig, PROJECT_CONFIG_FIELDS } from '../core/config-fields.js';
import { resolveConfigReference } from '../core/project-config-path.js';
import { checkProjectConfig } from '../core/config-check.js';
import { isInteractive } from '../utils/interactive.js';

const projectSelections = new Set([
  ...PROJECT_CONFIG_FIELDS.filter(field => field.path !== 'docLanguage').flatMap(({ path }) => {
    const parts = path.split('.');
    return parts.map((_, i) => parts.slice(0, i + 1).join('.'));
  }),
  ...hookNames.map(point => `hooks.${point}`),
]);

function isPromptCancellationError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === 'ExitPromptError' || error.message.includes('force closed the prompt with SIGINT'))
  );
}

/** Required guidance could not be delivered: how to recover, and what the Agent does until then. */
function stopGuidedWork(remedy?: string, extraActions: readonly string[] = []) {
  const actions = ['report-to-user', 'stop-dependent-work', 'do-not-substitute-policy', ...extraActions];
  return `${remedy ? `${askConfig} ${remedy}` : askConfig}\nAgent actions: ${actions.map(cliLiteral).join(', ')}.`;
}

/**
 * Register the config command and all its subcommands.
 *
 * @param program - The Commander program instance
 */
export function registerConfigCommand(program: Command): void {
  const configCmd = program
    .command('config')
    .description('Read project configuration documentation, check project configuration, or manage global configuration.')
    .action(() => console.log(describeProjectConfig()));

  // config path
  configCmd
    .command('path')
    .description('Show the global configuration file path.')
    .option('--json', 'Output as JSON.')
    .action((options: { json?: boolean }) => {
      const file = getGlobalConfigPath();
      if (options.json) resultData({ path: file, exists: fs.existsSync(file) });
      else console.log(file);
    });

  // config list
  configCmd
    .command('list')
    .description('Show all global configuration values.')
    .option('--json', 'Output as JSON.')
    .action((options: { json?: boolean }) => {
      const config = getGlobalConfig();

      if (options.json) {
        resultData(config);
      } else {
        console.log(formatValueYaml(config));
      }
    });

  // config project
  const read = new Option('--read <field>', 'Read the source path and full contents of one reference.')
    .choices([...GUIDANCE_FIELDS, 'git.commitGuide']).conflicts(['json', 'select']);
  const parseField = read.parseArg!;
  read.argParser<string>((value, previous) => {
    if (previous !== undefined) throw new InvalidArgumentError('Use --read only once per invocation.');
    return parseField(value, previous);
  });
  configCmd
    .command('project')
    .description('Show effective project configuration values.')
    .option('--json', 'Output as JSON.')
    .option('--select <key>', 'Read one effective configuration field (repeatable).', (value: string, previous: string[]) => [...previous, value], [])
    .addOption(read)
    .action((options: { json?: boolean; select: string[]; read?: typeof GUIDANCE_FIELDS[number] | 'git.commitGuide' }) => {
      const includeExtensions = !options.read && (!options.select.length || options.select.some(isExtensionConfigKey));
      const select = options.read ? [options.read] : options.select;
      const { config, path: configFile, present, issues, incompatible, rejectedSelection, causes } = loadProjectConfig(process.cwd(), {
        includeExtensionValues: includeExtensions, json: options.json, select, affects: !options.read,
      });
      if ((present && !config) || rejectedSelection || (options.read && incompatible)) {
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
        if (!present) {
          // Without a configuration no guidance is selected; report that cause instead of an unreadable reference.
          const [{ code, message, suggestion }] = issues;
          reportDiagnostic({ code, level: 'error', scope: { kind: 'config', ref: key, file: configFile }, message, suggestion: stopGuidedWork(suggestion) });
          setExitCode(1);
          return;
        }
        try {
          if (!file) throw new Error('No valid guidance path in project configuration');
          const target = resolveConfigReference(process.cwd(), key, file);
          if (!fs.statSync(target).isFile()) throw new Error('Not a regular file');
          const body = fs.readFileSync(target, 'utf8');
          process.stdout.write(`# ${key}: ${file}\n${body}`);
        } catch (error) {
          const target = file ? resolveConfigReference(process.cwd(), key, file) : undefined;
          const scope = { kind: 'config', ref: key, ...(target && { file: target }) };
          const reason = error instanceof Error ? error.message : String(error);
          if (key === 'git.commitGuide') {
            reportDiagnostic({ code: 'CONFIG_REFERENCE_UNREADABLE', level: 'warning', scope, message: `Cannot read \`git.commitGuide\` at ${cliLiteral(file!)} (${cliLiteral(reason)}).` });
            return;
          }
          const bareName = !!file && !/[\\/]/.test(file);
          const restore = file === PROJECT_CONFIG_FUNCTIONAL_DEFAULTS[key] ? 'Run `xirang update` to restore the default file.' : undefined;
          reportDiagnostic({ code: 'CONFIG_REFERENCE_UNREADABLE', level: 'error', scope,
            message: `Cannot read ${cliLiteral(key)}${file ? ` at ${cliLiteral(file)}` : ''} (${cliLiteral(reason)}).`,
            suggestion: stopGuidedWork(restore, bareName ? ['replace-bare-name-with-file-path'] : []),
            ...(!file && { cause: 'CONFIG_VALUE_INVALID' }) });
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
          if (!projectSelections.has(key)) {
            const candidates = [...projectSelections, ...Object.keys(extensionFields)];
            reportDiagnostic({ code: 'CONFIG_SELECTION_INVALID', scope: { kind: 'config-field', ref: key }, candidates, cause: causes.get(key),
              message: `Invalid effective configuration field ${cliLiteral(key)}; expected one of ${candidates.map(cliLiteral).join(', ')}.` });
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
      if (Object.hasOwn(result, 'hooks')) {
        reportDiagnostic({ code: 'HOOK_SCOPE_PROJECT_ONLY', level: 'info', scope: { kind: 'config-field', ref: 'hooks' },
          message: 'The `hooks` field includes only project configuration guidance, not guidance from enabled extensions.',
          suggestion: 'Read the complete guidance for a hook point with `xirang hooks --read <point>`.' });
      }
      if (options.json) resultData(result);
      else console.log(formatValueYaml(result));
    });

  configCmd
    .command('check')
    .description('Check project configuration and show effective values, sources and scopes.')
    .option('--json', 'Output as JSON.')
    .action(async (options: { json?: boolean }) => {
      const { config, issues, problems, counts, data } = await checkProjectConfig(process.cwd());
      const { file, valid } = data;
      if (options.json) resultData(data);
      else {
        const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`;
        const unused = file.unusedFiles.length ? `; not used: ${file.unusedFiles.join(', ')}` : '';
        console.log(`Project configuration ${file.path}: ${valid ? 'valid' : 'invalid'} (${plural(counts.errors, 'error')}, ${plural(counts.warnings, 'warning')})${unused}`);
        console.log(formatValueYaml(data));
      }
      reportConfigIssues(issues, { path: file.path, config, level: issue => issue.level, json: options.json });
      for (const problem of problems) reportDiagnostic(extensionDiagnostic(problem), options.json);
      if (!valid) setExitCode(1);
    });

  // config get
  configCmd
    .command('get <key>')
    .description('Read a global configuration value.')
    .option('--json', 'Output as JSON.')
    .action((key: string, options: { json?: boolean }) => {
      const config = getGlobalConfig();
      const validation = validateConfigKeyPath(key);
      if (!validation.valid && validation.reason !== 'unknown') {
        reportDiagnostic({ code: 'CONFIG_KEY_INVALID', scope: { kind: 'config-key', ref: key },
          message: `Invalid configuration key ${cliLiteral(key)} (${validation.detail}).` });
        setExitCode(1);
        return;
      }
      const value = getNestedValue(config as Record<string, unknown>, key);
      if (value === undefined) {
        const scope = { kind: 'config-key', ref: key };
        if (validation.valid) {
          const fallback = getNestedValue(DEFAULT_CONFIG as Record<string, unknown>, key);
          reportDiagnostic({ code: 'CONFIG_KEY_UNSET', scope, ...(fallback !== undefined && { default: fallback }),
            message: `Configuration key ${cliLiteral(key)} is unset; ${fallback === undefined ? 'there is no default' : `the default is ${cliLiteral(JSON.stringify(fallback))}`}.` });
        } else {
          const candidates = listConfigKeys(config);
          reportDiagnostic({ code: 'CONFIG_KEY_UNKNOWN', scope, candidates,
            message: `Unknown configuration key ${cliLiteral(key)}; expected one of ${candidates.map(cliLiteral).join(', ')}.` });
        }
        setExitCode(1);
        return;
      }

      if (options.json) resultData(value);
      else console.log(value !== null && typeof value === 'object' ? JSON.stringify(value) : String(value));
    });

  // config set
  configCmd
    .command('set <key> <value>')
    .description('Set a global configuration value, interpreting its type.')
    .option('--string', 'Store the value as a string.')
    .option('--allow-unknown', 'Allow unknown configuration keys.')
    .action((key: string, value: string, options: { string?: boolean; allowUnknown?: boolean }) => {
      const keyValidation = validateConfigKeyPath(key);
      if (!keyValidation.valid && (keyValidation.reason !== 'unknown' || !options.allowUnknown)) {
        const unknown = keyValidation.reason === 'unknown';
        reportDiagnostic({ code: unknown ? 'CONFIG_KEY_UNKNOWN' : 'CONFIG_KEY_INVALID', scope: { kind: 'config-key', ref: key },
          message: `${unknown ? 'Unknown' : 'Invalid'} configuration key ${cliLiteral(key)} (${keyValidation.detail}).`,
          ...(unknown && { suggestion: 'Use `xirang config list` to see available keys, or `--allow-unknown` for an intentional custom key.' }) });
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
        reportDiagnostic({ code: 'CONFIG_VALUE_INVALID', level: 'error', scope: { kind: 'config-key', ref: key }, message: `Invalid value for configuration key ${cliLiteral(key)} (${cliLiteral(validation.error ?? "Does not match the configuration schema")}).` });
        setExitCode(1);
        return;
      }

      saveGlobalConfig(config);
    });

  // config unset
  configCmd
    .command('unset <key>')
    .description('Remove a key (revert to default).')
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
    .description('Reset configuration to defaults.')
    .option('-y, --yes', 'Skip confirmation prompts.')
    .action(async (options: { yes?: boolean }) => {
      if (!options.yes && !isInteractive()) {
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
            diagnostic('Reset cancelled.', 'OPERATION_CANCELLED');
            setExitCode(130);
            return;
          }
          throw error;
        }

        if (!confirmed) {
          diagnostic('Reset cancelled.', 'OPERATION_CANCELLED');
          return;
        }
      }

      resetGlobalConfig();
    });

  // config edit
  configCmd
    .command('edit')
    .description('Open global configuration in `$EDITOR`.')
    .action(async () => {
      if (isJsonOutput()) {
        reportDiagnostic({ code: 'TERMINAL_INTERACTIVE_REQUIRED', message: 'Editing requires an interactive editor.', suggestion: 'Run `xirang config edit` without `--json`, or use `xirang config set` for a specific authorized change.' });
        setExitCode(1);
        return;
      }
      const editor = process.env.EDITOR || process.env.VISUAL;

      if (!editor) {
        reportDiagnostic({ code: 'EDITOR_REQUIRED', message: 'No editor is configured.', suggestion: 'Set `EDITOR` or `VISUAL` before running `xirang config edit`.' });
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
            reject(new CliError('EDITOR_FAILED', `Editor exited with code ${code}`));
          }
        });
        child.on('error', reject);
      });

      if (!readGlobalConfigFile({ required: true }).valid) setExitCode(1);
    });
}

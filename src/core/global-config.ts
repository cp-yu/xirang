import { diagnostic, reportDiagnostic } from '../utils/output.js';
import { cliLiteral } from '../utils/cli-text.js';
import { DEFAULT_CONFIG, GlobalConfigSchema, type GlobalConfigType } from './config-schema.js';
import { artifactRepair, invalidUtf8Line } from './artifact-repair.js';
import { parseTree, printParseErrorCode, type ParseError } from 'jsonc-parser';
import * as fs from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import * as path from 'node:path';
import * as os from 'node:os';

// Constants
export const GLOBAL_CONFIG_DIR_NAME = 'xirang';
export const GLOBAL_CONFIG_FILE_NAME = 'config.json';
export const GLOBAL_DATA_DIR_NAME = 'xirang';

// TypeScript interfaces
export interface GlobalConfig {
  featureFlags?: Record<string, boolean>;
}

/**
 * Gets the global configuration directory path following XDG Base Directory Specification.
 *
 * - All platforms: $XDG_CONFIG_HOME/xirang/ if XDG_CONFIG_HOME is set
 * - Unix/macOS fallback: ~/.config/xirang/
 * - Windows fallback: %APPDATA%/xirang/
 */
export function getGlobalConfigDir(): string {
  // XDG_CONFIG_HOME takes precedence on all platforms when explicitly set
  const xdgConfigHome = process.env.XDG_CONFIG_HOME;
  if (xdgConfigHome) {
    return path.join(xdgConfigHome, GLOBAL_CONFIG_DIR_NAME);
  }

  const platform = os.platform();

  if (platform === 'win32') {
    // Windows: use %APPDATA%
    const appData = process.env.APPDATA;
    if (appData) {
      return path.join(appData, GLOBAL_CONFIG_DIR_NAME);
    }
    // Fallback for Windows if APPDATA is not set
    return path.join(os.homedir(), 'AppData', 'Roaming', GLOBAL_CONFIG_DIR_NAME);
  }

  // Unix/macOS fallback: ~/.config
  return path.join(os.homedir(), '.config', GLOBAL_CONFIG_DIR_NAME);
}

/**
 * Gets the global data directory path following XDG Base Directory Specification.
 * Used for user data like schema overrides.
 *
 * - All platforms: $XDG_DATA_HOME/xirang/ if XDG_DATA_HOME is set
 * - Unix/macOS fallback: ~/.local/share/xirang/
 * - Windows fallback: %LOCALAPPDATA%/xirang/
 */
export function getGlobalDataDir(): string {
  // XDG_DATA_HOME takes precedence on all platforms when explicitly set
  const xdgDataHome = process.env.XDG_DATA_HOME;
  if (xdgDataHome) {
    return path.join(xdgDataHome, GLOBAL_DATA_DIR_NAME);
  }

  const platform = os.platform();

  if (platform === 'win32') {
    // Windows: use %LOCALAPPDATA%
    const localAppData = process.env.LOCALAPPDATA;
    if (localAppData) {
      return path.join(localAppData, GLOBAL_DATA_DIR_NAME);
    }
    // Fallback for Windows if LOCALAPPDATA is not set
    return path.join(os.homedir(), 'AppData', 'Local', GLOBAL_DATA_DIR_NAME);
  }

  // Unix/macOS fallback: ~/.local/share
  return path.join(os.homedir(), '.local', 'share', GLOBAL_DATA_DIR_NAME);
}

/**
 * Gets the path to the global config file.
 */
export function getGlobalConfigPath(): string {
  return path.join(getGlobalConfigDir(), GLOBAL_CONFIG_FILE_NAME);
}

interface GlobalConfigFile {
  valid: boolean;
  config: GlobalConfigType;
  raw?: Record<string, unknown>;
}

/** Writers must check valid before using the effective values. */
export function readGlobalConfigFile({ required = false, cleanup = false } = {}): GlobalConfigFile {
  const file = getGlobalConfigPath();
  const defaults = structuredClone(DEFAULT_CONFIG);
  const invalid = (reason: string, field?: PropertyKey[]) => diagnostic(file + ': ' + reason, 'GLOBAL_CONFIG_WARNING', undefined,
    artifactRepair('global.json', 'Verify user authorization and use xirang config edit. Preserve unrelated settings, then verify with xirang config list.', field));
  let source: string;
  try {
    const bytes = fs.readFileSync(file);
    const bad = invalidUtf8Line(bytes);
    if (bad) {
      invalid('Expected UTF-8 at line ' + bad.line);
      return { valid: false, config: defaults };
    }
    source = bytes.toString('utf8');
  } catch (error) {
    if (!required && (error as NodeJS.ErrnoException).code === 'ENOENT' && !fs.lstatSync(file, { throwIfNoEntry: false })) {
      return { valid: true, config: defaults };
    }
    reportDiagnostic({ code: 'GLOBAL_CONFIG_WARNING', message: `Cannot read global configuration ${cliLiteral(file)} (${cliLiteral((error as Error).message)}).`,
      path: file, suggestion: 'Restore access to the regular configuration file before writing global settings.' });
    return { valid: false, config: defaults };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch {
    const errors: ParseError[] = [];
    parseTree(source, errors, { disallowComments: true, allowTrailingComma: false });
    const first = errors[0];
    invalid(first ? 'Invalid JSON: ' + printParseErrorCode(first.error) + ' at offset ' + first.offset : 'Invalid JSON');
    return { valid: false, config: defaults };
  }
  const result = GlobalConfigSchema.safeParse(raw);
  if (!result.success) {
    for (const issue of result.error.issues) {
      invalid(`${issue.path.join('.')}: ${issue.message}`, issue.path);
    }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { valid: false, config: defaults };
    const flags = (raw as GlobalConfig).featureFlags;
    const featureFlags = flags && typeof flags === 'object' && !Array.isArray(flags)
      ? Object.fromEntries(Object.entries(flags).filter(([, value]) => typeof value === 'boolean')) : {};
    return { valid: false, config: GlobalConfigSchema.parse({ ...raw, featureFlags }) };
  }
  const fields = raw as Record<string, unknown>;
  if (!cleanup) {
    if ('optimization' in fields) diagnostic(`Configuration key \`optimization\` in ${cliLiteral(file)} is retired and was ignored.`, 'GLOBAL_CONFIG_WARNING');
    if ('profile' in fields || 'workflows' in fields || 'delivery' in fields) {
      const retired = ['profile', 'workflows', 'delivery'].filter(key => Object.hasOwn(fields, key)).map(cliLiteral).join(', ');
      const message = `Global configuration ${cliLiteral(file)} contains retired keys: ${retired}.`;
      reportDiagnostic({ code: 'GLOBAL_CONFIG_WARNING', message, suggestion: 'Run `xirang update` to remove retired configuration keys.' }, undefined, message);
    }
  }
  return { valid: true, config: result.data, raw: fields };
}

export function getGlobalConfig(): GlobalConfig {
  return readGlobalConfigFile().config;
}

/** After confirmation the old file is only relevant for detecting a no-op, not for repair. */
export function resetGlobalConfig(): void {
  const file = getGlobalConfigPath();
  if (!fs.lstatSync(file, { throwIfNoEntry: false })) return;
  try {
    if (isDeepStrictEqual(JSON.parse(fs.readFileSync(file, 'utf8')), DEFAULT_CONFIG)) return;
  } catch {
    // Unreadable or invalid contents cannot establish a no-op. Report failures of the write itself.
  }
  saveGlobalConfig(DEFAULT_CONFIG);
}

/**
 * Saves the global configuration to disk.
 * Creates the config directory if it doesn't exist.
 */
export function saveGlobalConfig(config: GlobalConfig): void {
  const configDir = getGlobalConfigDir();
  const configPath = getGlobalConfigPath();

  // Create directory if it doesn't exist
  if (!fs.existsSync(configDir)) {
    fs.mkdirSync(configDir, { recursive: true });
  }

  fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + '\n', 'utf-8');
}

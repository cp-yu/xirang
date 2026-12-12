import { diagnostic } from '../utils/output.js';
import { DEFAULT_CONFIG, GlobalConfigSchema, type GlobalConfigType } from './config-schema.js';
import { artifactRepair, invalidUtf8Line } from './artifact-repair.js';
import { failureFragment, fieldFragment } from './config-repair.js';
import { parseDocument } from 'yaml';
import * as fs from 'node:fs';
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

/** V8 may quote adjacent settings instead of reporting a position. Never relay that excerpt. */
function jsonFailure(source: string, message: string) {
  const position = message.match(/ at position (\d+)/);
  const token = message.match(/^Unexpected token '[\s\S]', (\.\.\.)?"([\s\S]+)"(?:\.\.\.)? is not valid JSON$/);
  const excerpt = token ? source.indexOf(token[2]) : -1;
  const offset = position ? Number(position[1]) : token && excerpt >= 0 && excerpt === source.lastIndexOf(token[2])
    ? excerpt + (token[1] ? 10 : 0) : undefined;
  const reason = token ? 'Unexpected JSON token' : message.split(', "')[0];
  if (offset === undefined || offset >= source.length) return { reason };
  const document = parseDocument(source, { logLevel: 'silent', prettyErrors: false, uniqueKeys: false });
  // Structural errors point at delimiters. An enclosing mapping can contain unrelated settings.
  const tokenAt = source[offset];
  if ('}]'.includes(tokenAt) && source.slice(0, offset).trimEnd().endsWith(',')) return { reason, fragment: ',' };
  if ('{}[],:'.includes(tokenAt)) return { reason, fragment: tokenAt };
  const word = source.slice(offset).match(/^[^\s"{}[\],:]+/)?.[0];
  return { reason, fragment: failureFragment(source, document, offset) ?? word };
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
  const invalid = (reason: string, fragment?: string, scope?: 'base64' | 'uncertain') => diagnostic(`${file}: ${reason}`, 'GLOBAL_CONFIG_WARNING', undefined,
    artifactRepair(fragment, JSON.stringify(DEFAULT_CONFIG, null, 2), 'Verify user authorization and use xirang config edit. Preserve unrelated settings, then verify with xirang config list.', scope));
  let source: string;
  try {
    const bytes = fs.readFileSync(file);
    const bad = invalidUtf8Line(bytes);
    if (bad) {
      invalid('Expected UTF-8 at line ' + bad.line, bad.base64, 'base64');
      return { valid: false, config: defaults };
    }
    source = bytes.toString('utf8');
  } catch (error) {
    if (!required && (error as NodeJS.ErrnoException).code === 'ENOENT' && !fs.lstatSync(file, { throwIfNoEntry: false })) {
      return { valid: true, config: defaults };
    }
    diagnostic(`${file}: ${(error as Error).message}`, 'GLOBAL_CONFIG_WARNING');
    return { valid: false, config: defaults };
  }
  let raw: unknown;
  try {
    raw = JSON.parse(source);
  } catch (error) {
    const { reason, fragment } = jsonFailure(source, (error as Error).message);
    invalid('Invalid JSON: ' + reason, fragment);
    return { valid: false, config: defaults };
  }
  const result = GlobalConfigSchema.safeParse(raw);
  if (!result.success) {
    // JSON is already parsed. Use YAML node ranges solely for the original failing field.
    const document = parseDocument(source, { logLevel: 'silent', prettyErrors: false, uniqueKeys: false });
    for (const issue of result.error.issues) {
      invalid(`${issue.path.join('.')}: ${issue.message}`, fieldFragment(source, document, issue.path));
    }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { valid: false, config: defaults };
    const flags = (raw as GlobalConfig).featureFlags;
    const featureFlags = flags && typeof flags === 'object' && !Array.isArray(flags)
      ? Object.fromEntries(Object.entries(flags).filter(([, value]) => typeof value === 'boolean')) : {};
    return { valid: false, config: GlobalConfigSchema.parse({ ...raw, featureFlags }) };
  }
  const fields = raw as Record<string, unknown>;
  if (!cleanup) {
    if ('optimization' in fields) diagnostic(`Warning: ${file}: optimization is retired and ignored.`, 'GLOBAL_CONFIG_WARNING');
    if ('profile' in fields || 'workflows' in fields || 'delivery' in fields) {
      diagnostic('Warning: obsolete config fields detected (profile/workflows/delivery). Run "xirang update" to clean up these fields.', 'GLOBAL_CONFIG_WARNING');
    }
  }
  return { valid: true, config: result.data, raw: fields };
}

export function getGlobalConfig(): GlobalConfig {
  return readGlobalConfigFile().config;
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

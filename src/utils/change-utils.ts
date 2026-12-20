import { CliError } from './diagnostic-registry.js';
import { formatLocatedIssue } from './output.js';
import path from 'path';
import { FileSystemUtils } from './file-system.js';
import { currentBaselineDiagnostics, readCurrentBaseline } from '../core/model/current-model.js';
import { writeChangeInstanceId } from '../core/change-instance.js';
import { CHANGE_ARCHIVE_DIR_NAME, XIRANG_DIR_NAME } from '../core/config.js';
/**
 * Result of validating a change name.
 */
export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates that a change name follows kebab-case conventions.
 *
 * Valid names:
 * - Start with a lowercase letter
 * - Contain only lowercase letters, numbers, and hyphens
 * - Do not start or end with a hyphen
 * - Do not contain consecutive hyphens
 *
 * @param name - The change name to validate
 * @returns Validation result with `valid: true` or `valid: false` with an error message
 *
 * @example
 * validateChangeName('add-auth') // { valid: true }
 * validateChangeName('Add-Auth') // { valid: false, error: '...' }
 */
export function validateChangeName(name: string): ValidationResult {
  // Pattern: starts with lowercase letter, followed by lowercase letters/numbers,
  // optionally followed by hyphen + lowercase letters/numbers (repeatable)
  const kebabCasePattern = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

  if (!name) {
    return { valid: false, error: 'Change name cannot be empty' };
  }

  if (!kebabCasePattern.test(name)) {
    // Provide specific error messages for common mistakes
    if (/[A-Z]/.test(name)) {
      return { valid: false, error: 'Change name must be lowercase (use kebab-case)' };
    }
    if (/\s/.test(name)) {
      return { valid: false, error: 'Change name cannot contain spaces (use hyphens instead)' };
    }
    if (/_/.test(name)) {
      return { valid: false, error: 'Change name cannot contain underscores (use hyphens instead)' };
    }
    if (name.startsWith('-')) {
      return { valid: false, error: 'Change name cannot start with a hyphen' };
    }
    if (name.endsWith('-')) {
      return { valid: false, error: 'Change name cannot end with a hyphen' };
    }
    if (/--/.test(name)) {
      return { valid: false, error: 'Change name cannot contain consecutive hyphens' };
    }
    if (/[^a-z0-9-]/.test(name)) {
      return { valid: false, error: 'Change name can only contain lowercase letters, numbers, and hyphens' };
    }
    if (/^[0-9]/.test(name)) {
      return { valid: false, error: 'Change name must start with a letter' };
    }

    return { valid: false, error: 'Change name must follow kebab-case convention (e.g., add-auth, refactor-db)' };
  }

  return { valid: true };
}

/** Creates a new Change directory after validating its name. */
export async function createChange(projectRoot: string, name: string): Promise<string> {
  const validation = validateChangeName(name);
  if (!validation.valid) {
    throw new CliError('INVALID_CHANGE_NAME', validation.error ?? 'Invalid Change name.');
  }

  if (name === CHANGE_ARCHIVE_DIR_NAME) {
    throw new CliError('INVALID_CHANGE_NAME', `Change name '${name}' is reserved for archived Changes.`);
  }

  // Build the change directory path
  const changeDir = path.join(projectRoot, XIRANG_DIR_NAME, 'changes', name);

  // Check if change already exists
  if (await FileSystemUtils.directoryExists(changeDir)) {
    throw new CliError('CHANGE_ALREADY_EXISTS', `Change '${name}' already exists at ${changeDir}`);
  }

  const baseline = await readCurrentBaseline(projectRoot);
  const errors = currentBaselineDiagnostics(baseline).filter(issue => issue.level === 'ERROR');
  if (errors.length) {
    const diagnostics = errors.map(formatLocatedIssue);
    if (baseline.exists || errors.some(issue => issue.path === '.')) diagnostics.push('Change creation stopped: the current Semantic Model is not a valid baseline. Report the problem and stop here. Do not bypass this check by creating Change files manually, editing or removing the Semantic Model, or switching to Build. Model repair requires separate user authorization.');
    throw new CliError('SEMANTIC_MODEL_INVALID', diagnostics.join('\n'));
  }

  // Create the directory (including parent directories if needed)
  await FileSystemUtils.createDirectory(changeDir);
  return writeChangeInstanceId(changeDir);
}

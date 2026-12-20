import { assertChangesRoot, assertChangeDirectory } from '../../core/change-plan.js';
import { CliError } from '../../utils/diagnostic-registry.js';
import { isInteractive } from '../../utils/interactive.js';
import { CHANGE_ARCHIVE_DIR_NAME, XIRANG_DIR_NAME } from '../../core/config.js';
/**
 * Shared Types and Utilities for Artifact Workflow Commands
 *
 * This module contains types, constants, and validation helpers used across
 * multiple artifact workflow commands.
 */

import chalk from 'chalk';
import path from 'path';
import * as fs from 'fs';
import { validateChangeName } from '../../utils/change-utils.js';

/**
 * Checks if color output is disabled via NO_COLOR env or --no-color flag.
 */
export function isColorDisabled(): boolean {
  return !isInteractive(undefined, process.stdout) || process.env.NO_COLOR !== undefined;
}

/**
 * Gets the color function based on status.
 */
export function getStatusColor(status: 'done' | 'ready' | 'blocked'): (text: string) => string {
  if (isColorDisabled()) {
    return (text: string) => text;
  }
  switch (status) {
    case 'done':
      return chalk.green;
    case 'ready':
      return chalk.yellow;
    case 'blocked':
      return chalk.red;
  }
}

/**
 * Gets the status word for an artifact, colored when the terminal allows it.
 */
export function getStatusLabel(status: 'done' | 'ready' | 'blocked'): string {
  return getStatusColor(status)(status);
}

/**
 * Returns the list of available change directory names under .xirang/changes/.
 * Excludes the archive directory and hidden directories.
 */
export async function getAvailableChanges(projectRoot: string): Promise<string[]> {
  const changesPath = path.join(projectRoot, XIRANG_DIR_NAME, 'changes');
  assertChangesRoot(changesPath);
  try {
    const entries = await fs.promises.readdir(changesPath, { withFileTypes: true });
    return entries
      .filter((e) => e.isDirectory() && e.name !== CHANGE_ARCHIVE_DIR_NAME && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
  } catch (error: unknown) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

/**
 * Validates that a change exists and returns available changes if not.
 * Checks directory existence directly to support scaffolded changes (without proposal.md).
 * Active-only queries exclude the archive container; Quality retains explicit directory lookup.
 */
export async function validateChangeExists(
  changeName: string | undefined,
  projectRoot: string,
  { activeOnly = false }: { activeOnly?: boolean } = {},
): Promise<string> {
  if (!changeName) {
    const available = await getAvailableChanges(projectRoot);
    throw new CliError('CHANGE_REQUIRED', available.length
      ? `Missing required option --change. Available changes:\n  ${available.join('\n  ')}`
      : 'Missing required option --change.');
  }

  // Validate change name format to prevent path traversal
  const nameValidation = validateChangeName(changeName);
  if (!nameValidation.valid) {
    throw new CliError('CHANGE_NAME_INVALID', `Invalid change name '${changeName}': ${nameValidation.error}`);
  }

  // Check directory existence directly
  const changePath = path.join(projectRoot, XIRANG_DIR_NAME, 'changes', changeName);
  if (activeOnly) assertChangeDirectory(changePath);
  const exists = !(activeOnly && changeName === CHANGE_ARCHIVE_DIR_NAME) && fs.existsSync(changePath) && fs.statSync(changePath).isDirectory();

  if (!exists) {
    const available = await getAvailableChanges(projectRoot);
    throw new CliError('CHANGE_UNKNOWN', available.length
      ? `Change '${changeName}' not found. Available changes:\n  ${available.join('\n  ')}`
      : `Change '${changeName}' not found. No changes exist. Create one with: xirang new change <name>`);
  }

  return changeName;
}

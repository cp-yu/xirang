import { lstatSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { XIRANG_DIR_NAME } from './config.js';

export function resolveConfigReference(root: string, field: string, value: string) {
  if (field === 'git.commitGuide' && value.startsWith('~/')) return path.resolve(os.homedir(), './' + value.slice(2));
  return path.resolve(root, value);
}

export function workspaceDirectoryExists(directory: string): boolean {
  const entry = lstatSync(directory, { throwIfNoEntry: false });
  if (!entry) return false;
  if (!entry.isDirectory()) throw new Error(`Expected a real directory at ${directory}.`);
  return true;
}

function configEntry(file: string) {
  try {
    const entry = lstatSync(file, { throwIfNoEntry: false });
    if (!entry) return undefined;
    return entry.isFile() ? true : new Error(`Expected a regular file at ${file}.`);
  } catch (error) {
    // An inaccessible preferred file must still prevent fallback.
    return error as Error;
  }
}

export function projectConfigPath(projectRoot: string) {
  const directory = path.join(projectRoot, XIRANG_DIR_NAME);
  const yaml = path.join(directory, 'config.yaml');
  const yml = path.join(directory, 'config.yml');
  try {
    workspaceDirectoryExists(directory);
  } catch (error) {
    return { path: yaml, present: true, ignoredPaths: [], pathError: error as Error };
  }
  const preferred = configEntry(yaml);
  const fallback = configEntry(yml);
  const selected = preferred ?? fallback;
  return {
    path: preferred || !fallback ? yaml : yml,
    present: !!selected,
    ignoredPaths: preferred && fallback ? [yml] : [],
    pathError: selected instanceof Error ? selected : undefined,
  };
}

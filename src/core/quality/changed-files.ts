import path from 'node:path';
import { XIRANG_DIR_NAME } from '../config.js';
import { MODEL_DIR_NAME } from '../model/paths.js';
import { activeRecord } from './assignments.js';
import { gitOutput, resolveBaselineCommit, resolveCommit } from './baseline.js';

export type ChangedFileStatus = 'M' | 'A' | 'D' | '?';

export interface ChangedFile {
  path: string;
  status: ChangedFileStatus;
  origin: 'committed' | 'uncommitted';
  category: 'change' | 'model' | 'project';
}

function committedStatus(letter: string): ChangedFileStatus {
  return letter === 'A' ? 'A' : letter === 'D' ? 'D' : 'M';
}

function worktreeStatus(xy: string): ChangedFileStatus {
  if (xy === '??') return '?';
  if (xy.includes('D')) return 'D';
  return xy[0] === 'A' ? 'A' : 'M';
}

/** Git reports repository-relative paths with `/` on every platform, so prefixes are POSIX. */
function categoryOf(file: string, change: string): ChangedFile['category'] {
  if (file.startsWith(path.posix.join(XIRANG_DIR_NAME, 'changes', change) + '/')) return 'change';
  return file.startsWith(path.posix.join(XIRANG_DIR_NAME, MODEL_DIR_NAME) + '/') ? 'model' : 'project';
}

/** Committed changes since the baseline joined with uncommitted work; a path in both keeps its working-tree status and origin. */
export async function changedFiles(root: string, change: string) {
  const { baseline } = await activeRecord(root, change);
  const head = await resolveCommit(root, 'HEAD');
  const baseCommit = await resolveBaselineCommit(root, baseline.baseCommit);
  const found = new Map<string, Omit<ChangedFile, 'path' | 'category'>>();
  // Alternating status and path fields; --no-renames keeps every entry a single path.
  const committed = (await gitOutput(root, ['diff', '--no-ext-diff', '--no-renames', '--name-status', '-z', baseCommit, head, '--'])).split('\0');
  for (let index = 0; index + 1 < committed.length; index += 2) {
    found.set(committed[index + 1], { status: committedStatus(committed[index]), origin: 'committed' });
  }
  const uncommitted = await gitOutput(root, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--no-renames']);
  for (const entry of uncommitted.split('\0').filter(Boolean)) {
    found.set(entry.slice(3), { status: worktreeStatus(entry.slice(0, 2)), origin: 'uncommitted' });
  }
  const files: ChangedFile[] = [...found].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([file, fact]) => ({ path: file, ...fact, category: categoryOf(file, change) }));
  return { baseCommit, head, files };
}

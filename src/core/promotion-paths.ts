import { promises as fs } from 'node:fs';
import path from 'node:path';
import { XIRANG_DIR_NAME } from './config.js';
import { assertRegularDirectories } from './record/paths.js';

export async function checkedHistoryDirectory(
  projectRoot: string,
  area: 'builds' | 'recovery',
  id?: string,
): Promise<string> {
  const workspace = path.join(projectRoot, XIRANG_DIR_NAME);
  const history = path.join(workspace, 'history');
  const directories = [projectRoot, workspace, history, path.join(history, area)];
  if (id !== undefined) {
    if (!/^[a-zA-Z0-9._-]+$/.test(id) || id === '.' || id === '..') throw new Error('Invalid Candidate history ID.');
    directories.push(path.join(history, area, id));
  }
  await assertRegularDirectories(directories, 'CANDIDATE_PATH_INVALID', 'Candidate history', true);
  return directories.at(-1)!;
}

export async function pathExists(target: string): Promise<boolean> {
  return fs.lstat(target).then(() => true, (error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') return false;
    throw error;
  });
}

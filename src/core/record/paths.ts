import { cliLiteral } from '../../utils/cli-text.js';
import { promises as fs } from 'node:fs';
import { validateChangeName } from '../../utils/change-utils.js';
import path from 'node:path';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_FILENAME_LENGTH = 255;
const EXPLORATION_ID = /^\d{8}T\d{6}Z-[a-f0-9]{8}$/;

export function validateRecordSlug(slug: string): string {
  if (!SLUG.test(slug)) throw new Error('Invalid Decision Record slug.');
  return slug;
}

export function validateExplorationId(identity: string): string {
  if (!EXPLORATION_ID.test(identity)) throw new Error('Invalid exploration identity.');
  return identity;
}

export function validateRecordFilename(filename: string): string {
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.md$/.test(filename) || filename.length > MAX_FILENAME_LENGTH || /^(con|prn|aux|nul|com[0-9]|lpt[0-9])\./i.test(filename)) throw Object.assign(new Error(`Invalid Decision Record filename ${cliLiteral(filename)}.`), { code: 'ARGUMENT_INVALID' });
  return filename;
}

export function assertContainedPath(
  root: string,
  target: string,
  pathApi: path.PlatformPath = path,
): string {
  const resolvedRoot = pathApi.resolve(root);
  const resolvedTarget = pathApi.resolve(target);
  const relative = pathApi.relative(resolvedRoot, resolvedTarget);
  if (relative === '..' || relative.startsWith(`..${pathApi.sep}`) || pathApi.isAbsolute(relative)) {
    throw Object.assign(new Error(`Managed path ${cliLiteral(target)} is outside its root directory.`), { code: 'MANAGED_PATH_UNSAFE' });
  }
  return target;
}

export function projectRelativePosix(
  projectRoot: string,
  target: string,
  pathApi: path.PlatformPath = path,
): string {
  assertContainedPath(projectRoot, target, pathApi);
  return pathApi.relative(pathApi.resolve(projectRoot), pathApi.resolve(target)).split(pathApi.sep).join('/');
}

export const RECORDS_DIRECTORY = 'records';

export async function assertRegularDirectories(directories: string[], code: string, label: string, allowMissing = false): Promise<boolean> {
  for (const directory of directories) {
    const stat = await fs.lstat(directory).catch((error: NodeJS.ErrnoException) => {
      if (error.code === 'ENOENT') return undefined;
      throw error;
    });
    if (!stat && allowMissing) return false;
    if (!stat?.isDirectory()) throw Object.assign(new Error(`${label} ancestor ${cliLiteral(directory)} is not a directory or is a symbolic link.`), { code, path: directory });
  }
  return true;
}

export async function assertChangeDirectory(projectRoot: string, changeName: string): Promise<void> {
  const validation = validateChangeName(changeName);
  if (!validation.valid || changeName === 'archive') throw Object.assign(new Error(validation.error ?? 'The `archive` directory is not an active Change.'), { code: 'CHANGE_NAME_INVALID' });
  const root = path.resolve(projectRoot);
  const changesRoot = path.join(root, '.xirang', 'changes');
  const changeDir = path.resolve(changesRoot, changeName);
  const relative = path.relative(changesRoot, changeDir);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw Object.assign(new Error(`Invalid path for Change ${cliLiteral(changeName)}.`), { code: 'CHANGE_PATH_INVALID' });
  await assertRegularDirectories([root, path.join(root, '.xirang'), changesRoot, changeDir], 'CHANGE_PATH_INVALID', 'Managed Change');
}

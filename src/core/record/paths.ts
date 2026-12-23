import { cliLiteral } from '../../utils/cli-text.js';
import { promises as fs } from 'node:fs';
import { validateChangeName } from '../../utils/change-utils.js';
import path from 'node:path';

const MAX_FILENAME_LENGTH = 255;

function filenameProblem(filename: string): string | undefined {
  // Windows semantics also recognize POSIX separators and reject drive-relative paths.
  if (path.win32.basename(filename) !== filename) return 'Use a filename, not a path.';
  if (!/^[A-Za-z0-9]/.test(filename)) return 'Start with an ASCII letter or digit.';
  if (/[^A-Za-z0-9._-]/.test(filename)) return 'Allowed characters are ASCII letters, digits, dots, underscores and hyphens.';
  if (!filename.endsWith('.md')) return 'The filename must end in .md (for example, design.md).';
  if (filename.length > MAX_FILENAME_LENGTH) return `Use at most ${MAX_FILENAME_LENGTH} characters, including .md.`;
  if (/^(con|prn|aux|nul|com[0-9]|lpt[0-9])\./i.test(filename)) return 'The name before the first dot is reserved on Windows.';
}

export function validateRecordFilename(filename: string, role: 'current' | 'new' = 'current'): string {
  const problem = filenameProblem(filename);
  if (problem) {
    const label = role === 'new' ? 'new Decision Record filename' : 'Decision Record filename';
    throw Object.assign(new Error(`Invalid ${label} ${cliLiteral(filename)}. ${problem}`), { code: 'ARGUMENT_INVALID', filename });
  }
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

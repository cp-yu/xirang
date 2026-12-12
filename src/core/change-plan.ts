import { lstatSync, promises as fs } from 'node:fs';
import path from 'node:path';

const PLAN_FILES = ['proposal.md', 'design.md', 'tasks.md'] as const;

function assertDirectory(directory: string): void {
  const stat = lstatSync(directory, { throwIfNoEntry: false });
  if (stat && !stat.isDirectory()) {
    throw new Error(`INVALID_CHANGE_DIRECTORY: ${directory} must be a directory, not a file or symbolic link.`);
  }
}

// The project root can have an alias. Check each managed component below it
// before discovery or canonicalization can follow a link and erase its origin.
export function assertChangesRoot(changesDir: string): void {
  assertDirectory(path.dirname(changesDir));
  assertDirectory(changesDir);
}

export function assertChangeDirectory(changeDir: string): void {
  assertChangesRoot(path.dirname(changeDir));
  assertDirectory(changeDir);
}

async function readPlanBytes(changeDir: string, name: typeof PLAN_FILES[number]): Promise<Buffer> {
  assertChangeDirectory(changeDir);
  const file = path.join(changeDir, name);
  if (!(await fs.lstat(file)).isFile()) {
    throw new Error('Expected a regular file inside a real Change directory, not a symbolic link.');
  }
  return fs.readFile(file);
}

export async function readPlanFile(changeDir: string, name: typeof PLAN_FILES[number]): Promise<string> {
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await readPlanBytes(changeDir, name));
}

export async function readChangeTasks(changeDir: string): Promise<Buffer | undefined> {
  try {
    return await readPlanBytes(changeDir, 'tasks.md');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

/** Presentation omits unavailable files; gates must use the strict readers above. */
export async function projectChangePlan(changeDir: string): Promise<{ path: string; content: string }[]> {
  const files = await Promise.allSettled(PLAN_FILES.map(async name => ({
    path: name, content: await readPlanFile(changeDir, name),
  })));
  return files.flatMap(file => file.status === 'fulfilled' ? [file.value] : []);
}

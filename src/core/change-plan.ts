import { lstatSync, promises as fs } from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { artifactRepair, invalidUtf8Line } from './artifact-repair.js';
import type { ChangeDiagnostic } from './semantic-diff.js';

const PLAN_FILES = ['proposal.md', 'design.md', 'tasks.md'] as const;

export function changeTitle(proposal: string, changeName: string): string {
  const heading = proposal.match(/^#\s+(?:Change:\s+)?(.+)$/im);
  return heading?.[1].trim() || changeName;
}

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

class LinkedPlanError extends Error {}

export const CHANGE_METADATA = '.xirang.yaml';

export function implementationFirst(bytes: Buffer | undefined): boolean {
  if (!bytes) return false;
  if (invalidUtf8Line(bytes)) throw new Error(`Invalid UTF-8 in ${CHANGE_METADATA}.`);
  return parse(bytes.toString('utf8'))?.formation === 'implementation-first';
}

async function readPlanBytes(changeDir: string, name: typeof PLAN_FILES[number] | typeof CHANGE_METADATA): Promise<Buffer> {
  assertChangeDirectory(changeDir);
  const file = path.join(changeDir, name);
  const stat = await fs.lstat(file);
  if (stat.isSymbolicLink()) throw new LinkedPlanError('Expected a regular file inside a real Change directory, not a symbolic link.');
  if (!stat.isFile()) throw new Error('Expected a regular file inside a real Change directory.');
  return fs.readFile(file);
}

export async function readPlanFile(changeDir: string, name: typeof PLAN_FILES[number]) {
  return decodePlan(name, await readPlanBytes(changeDir, name));
}

function decodePlan(name: typeof PLAN_FILES[number], bytes: Buffer) {
  const invalid = invalidUtf8Line(bytes);
  if (!invalid) return { path: name, content: bytes.toString('utf8') };
  const issue: ChangeDiagnostic = {
    level: 'ERROR', source: 'plan', code: 'INVALID_PLAN_ENCODING', path: name, line: invalid.line, message: 'Expected valid UTF-8.',
    repair: artifactRepair(name),
  };
  return { issue };
}

export async function isImplementationFirst(changeDir: string) {
  return implementationFirst(await optionalFile(changeDir, CHANGE_METADATA));
}

export async function readChangeTasks(changeDir: string) {
  return optionalFile(changeDir, 'tasks.md');
}

async function optionalFile(changeDir: string, name: 'tasks.md' | typeof CHANGE_METADATA): Promise<Buffer | undefined> {
  try {
    return await readPlanBytes(changeDir, name);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined;
    throw error;
  }
}

/** Links are outside the projection. Report read and decode failures for local Plan files. */
export async function projectChangePlan(changeDir: string, names: readonly (typeof PLAN_FILES[number])[] = PLAN_FILES) {
  const files = await Promise.allSettled(names.map(name => readPlanBytes(changeDir, name)));
  const plans: { path: string; content: string }[] = [];
  const diagnostics: ChangeDiagnostic[] = [];
  for (const [index, file] of files.entries()) {
    if (file.status === 'rejected') {
      if (file.reason?.code === 'ENOENT' || file.reason instanceof LinkedPlanError) continue;
      diagnostics.push({
        level: 'ERROR', source: 'plan', code: 'UNREADABLE_PLAN', path: names[index],
        message: file.reason instanceof Error ? file.reason.message : String(file.reason),
      });
      continue;
    }
    const result = decodePlan(names[index], file.value);
    if (result.issue) diagnostics.push(result.issue);
    else plans.push(result);
  }
  return { plans, diagnostics };
}

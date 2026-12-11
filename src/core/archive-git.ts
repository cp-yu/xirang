import path from 'node:path';
import { promises as fs } from 'node:fs';
import { dirtyPaths, gitOutput } from './quality/baseline.js';

async function canonicalPath(file: string) {
  return fs.realpath(file);
}

export async function archiveCheckout(root: string) {
  return canonicalPath((await gitOutput(root, ['rev-parse', '--show-toplevel'])).trimEnd());
}

export async function checkArchivePaths(checkout: string, change: string, records: string[]) {
  const canonicalCheckout = await canonicalPath(checkout);
  const canonicalChange = await canonicalPath(change);
  const relative = (base: string, file: string) => path.relative(base, file).split(path.sep).join('/');
  const allowed = new Set(await Promise.all(records.map(async file => relative(canonicalCheckout, await canonicalPath(file)))));
  const prefix = relative(canonicalCheckout, canonicalChange) + '/';
  const outside = (await dirtyPaths(canonicalCheckout)).filter(file => !file.startsWith(prefix) && !allowed.has(file));
  if (outside.length) throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));
}

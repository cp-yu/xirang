import path from 'node:path';
import { canonicalPath, dirtyPaths, gitOutput, pathIsWithin } from './quality/baseline.js';

export async function archiveCheckout(root: string) {
  await gitOutput(root, ['rev-parse', '--show-toplevel']);
  return canonicalPath(root);
}

export async function checkArchivePaths(checkout: string, change: string, records: string[]) {
  const canonicalCheckout = await canonicalPath(checkout);
  const canonicalChange = await canonicalPath(change);
  const allowed = new Set(await Promise.all(records.map(file => canonicalPath(file))));
  const outside: string[] = [];
  for (const name of await dirtyPaths(canonicalCheckout)) {
    const absolute = await canonicalPath(path.resolve(canonicalCheckout, name));
    if (!pathIsWithin(canonicalChange, absolute) && !allowed.has(absolute)) outside.push(name);
  }
  if (outside.length) throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));
}

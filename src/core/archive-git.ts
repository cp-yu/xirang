import path from 'node:path';
import { dirtyPaths, gitOutput } from './quality/baseline.js';

export async function archiveCheckout(root: string) {
  await gitOutput(root, ['rev-parse', '--show-toplevel']);
  return path.resolve(root);
}

export async function checkArchivePaths(checkout: string, change: string, records: string[]) {
  const relative = (base: string, file: string) => path.relative(base, file).split(path.sep).join('/');
  const allowed = new Set(records.map(file => relative(checkout, file)));
  const prefix = relative(checkout, change) + '/';
  const outside = (await dirtyPaths(checkout)).filter(file => !file.startsWith(prefix) && !allowed.has(file));
  if (outside.length) throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));
}

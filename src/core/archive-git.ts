import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { dirtyPaths } from './quality/baseline.js';

const exec = promisify(execFile);

export async function prepareArchiveCommit(root: string, messageFile: string | undefined, change: string, records: string[]) {
  if (!messageFile) throw new Error('Delivery requires --message-file <path>.');
  const message = await fs.readFile(messageFile);
  const git = async (...args: string[]) => (await exec('git', ['--literal-pathspecs', ...args], { cwd: root, maxBuffer: 32 * 1024 * 1024 })).stdout;
  const checkout = (await git('rev-parse', '--show-toplevel')).trimEnd();
  const relative = (base: string, file: string) => path.relative(base, file).split(path.sep).join('/');
  const allowed = new Set(records.map(file => relative(checkout, file)));
  const prefix = relative(checkout, change) + '/';
  const outside = (await dirtyPaths(checkout)).filter(file => !file.startsWith(prefix) && !allowed.has(file));
  if (outside.length) throw new Error('Uncommitted paths outside this Change: ' + JSON.stringify(outside));

  // Untracked active sources disappear in the move; only indexed sources need deletion staged.
  const sources: string[] = [];
  for (const file of [change, ...records]) {
    if (await git('ls-files', '-z', '--', file)) sources.push(file);
  }
  const index = path.resolve(root, (await git('rev-parse', '--git-path', 'index')).trimEnd());
  return async (archive: string, modelPaths: string[]) => {
    const previous = await fs.readFile(index).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== 'ENOENT') throw error;
      return undefined;
    });
    const paths = [archive, ...sources, ...modelPaths];
    try {
      await git('add', '-A', '-f', '--', ...paths);
      // --only excludes unrelated entries, including ones staged since preflight.
      const child = execFile('git', ['--literal-pathspecs', 'commit', '--only', '-F', '-', '--', ...paths], { cwd: root }, () => {});
      await new Promise<void>((resolve, reject) => {
        let stderr = '';
        child.stderr?.on('data', chunk => { stderr += chunk; });
        child.on('error', reject);
        child.on('close', code => code === 0 ? resolve() : reject(new Error('Archive commit failed: ' + stderr.trim())));
        child.stdin?.on('error', () => {});
        child.stdin?.end(message);
      });
    } catch (error) {
      try {
        if (previous) await fs.writeFile(index, previous);
        else await fs.rm(index, { force: true });
      } catch (cause) { throw new AggregateError([error, cause], 'Archive commit failed and Git index rollback was incomplete'); }
      throw error;
    }
    return async () => (await git('rev-parse', '--verify', 'HEAD^{commit}')).trim();
  };
}

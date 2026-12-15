import { promises as fs } from 'node:fs';
import path from 'node:path';
import { describeError, diagnostic } from '../utils/output.js';
import { type ArchivePath, childPath, statIfPresent } from './archive-paths.js';
import { CHANGE_ARCHIVE_DIR_NAME, XIRANG_DIR_NAME } from './config.js';
import { gitOutput } from './quality/baseline.js';
import { assertRegularDirectories } from './record/paths.js';

const EXCHANGE = 'exchange';
const CHANGE_LIMIT = 50 * 1024 ** 2;
const TOTAL_LIMIT = 2 * 1024 ** 3;

export async function repositoryDirectory(root: string) {
  const top = await gitOutput(root, ['rev-parse', '--show-toplevel']);
  if (path.relative(await fs.realpath(root), await fs.realpath(top.trimEnd()))) {
    throw new Error(`Not a checkout root: ${root}`);
  }
  return fs.realpath((await gitOutput(root, ['rev-parse', '--path-format=absolute', '--git-common-dir'])).trimEnd());
}

/** Resolve from the implementation checkout, never from a detached review tree. */
export async function originalProjectRoot(projectRoot: string, changeDir: string): Promise<string> {
  const file = path.join(changeDir, '.git-isolation.json');
  const entry = await statIfPresent(file);
  if (!entry) return projectRoot;
  if (!entry.isFile()) throw new Error(`Expected a regular file: ${file}`);
  const isolation = JSON.parse(await fs.readFile(file, 'utf8'));
  if (isolation?.method === 'branch') return projectRoot;
  const source = isolation?.sourceRoot;
  if (isolation?.method !== 'worktree' || typeof source !== 'string' || !path.isAbsolute(source)) {
    throw new Error(`Invalid isolation record: ${file}`);
  }
  const root = await fs.realpath(source);
  if (path.relative(await repositoryDirectory(projectRoot), await repositoryDirectory(root))) {
    throw new Error(`Original checkout belongs to another repository: ${root}`);
  }
  return root;
}

async function directory(location: string, create: boolean) {
  if (create) await fs.mkdir(location).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'EEXIST') throw error;
  });
  return assertRegularDirectories([location], 'INVALID_EXCHANGE_PATH', 'Exchange', !create);
}

export async function exchangeRoot(projectRoot: string) {
  const xirang = path.join(projectRoot, XIRANG_DIR_NAME);
  const root = path.join(xirang, EXCHANGE);
  return await assertRegularDirectories([xirang, root], 'INVALID_EXCHANGE_PATH', 'Exchange', true) ? root : undefined;
}

export async function ensureExchange(projectRoot: string) {
  const xirang = path.join(projectRoot, XIRANG_DIR_NAME);
  await assertRegularDirectories([xirang], 'INVALID_EXCHANGE_PATH', 'Exchange');
  const root = path.join(xirang, EXCHANGE);
  await directory(root, true);
  // Keep the rule local (including the ignore file itself), even before git init.
  const ignore = path.join(root, '.gitignore');
  const stat = await statIfPresent(ignore);
  if (stat && !stat.isFile()) throw new Error(`Expected a regular file: ${ignore}`);
  const rules = stat ? await fs.readFile(ignore, 'utf8') : '';
  if (rules.trimEnd().split(/\r?\n/).at(-1) !== '/*') {
    await fs.appendFile(ignore, (rules && !rules.endsWith('\n') ? '\n' : '') + '/*\n');
  }
  return root;
}

// A failed local move leaves the original directory intact. Keep the conflict
// outside it so a later Change cannot claim or archive the previous contents.
const closedPath = (root: string, change: string) => path.join(root, `.${change}.closed`);

export async function exchangeDirectory(root: string, change: string, create = false) {
  const active = path.join(root, change);
  const closed = closedPath(root, change);
  if (await statIfPresent(closed)) throw new Error(`Previous Exchange remains at ${active}; inspect it and ${closed} before reuse.`);
  return await directory(active, create) ? active : undefined;
}

async function bytes(directory: ArchivePath): Promise<number> {
  let total = 0;
  const names = process.platform === 'win32' ? await fs.readdir(directory) : await fs.readdir(directory, { encoding: 'buffer' });
  for (const name of names) {
    const child = childPath(directory, name);
    const stat = await fs.lstat(child);
    if (stat.isDirectory()) total += await bytes(child);
    else if (stat.isFile()) total += stat.size;
  }
  return total;
}

async function reportSize(location: string, limit: number, code: string, json?: boolean) {
  try {
    if (!await directory(location, false)) return;
    const size = await bytes(location);
    if (size > limit) diagnostic(`Exchange at ${location} uses ${size} bytes (limit ${limit} bytes). Review the files for cleanup.`, code, json);
  } catch (error) {
    diagnostic(`Could not measure Exchange at ${location}: ${describeError(error)}`, 'EXCHANGE_SIZE_FAILED', json);
  }
}

/** Called once, only after the formal archive is durable. */
export async function archiveExchange(projectRoot: string, change: string, archiveName: string, json?: boolean) {
  let history: string | undefined;
  let current: string | undefined;
  try {
    const root = await exchangeRoot(projectRoot);
    if (!root) return;
    history = path.join(root, CHANGE_ARCHIVE_DIR_NAME);
    current = await exchangeDirectory(root, change);
    if (current) {
      const target = path.join(history, archiveName);
      try {
        await directory(history, true);
        if (await statIfPresent(target)) throw new Error(`Exchange destination already exists: ${target}`);
        await fs.rename(current, target);
        current = target;
      } catch (error) {
        await fs.writeFile(closedPath(root, change), archiveName, { flag: 'wx' }).catch(cause => {
          throw new AggregateError([error, cause], `Could not mark retained Exchange at ${current}`);
        });
        throw error;
      }
    }
  } catch (error) {
    diagnostic('Exchange not archived: ' + describeError(error), 'EXCHANGE_ARCHIVE_FAILED', json);
  }
  if (current) await reportSize(current, CHANGE_LIMIT, 'EXCHANGE_CHANGE_SIZE', json);
  if (history) await reportSize(history, TOTAL_LIMIT, 'EXCHANGE_ARCHIVE_SIZE', json);
}

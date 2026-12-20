import { cliLiteral } from '../utils/cli-text.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { CHANGE_INSTANCE_ID_FILE, readChangeInstanceId, validChangeInstanceId, writeChangeInstanceId } from './change-instance.js';
import { describeError, diagnostic } from '../utils/output.js';
import { type ArchivePath, childPath, readArchiveHistory, resolveArchiveHistory, statIfPresent } from './archive-paths.js';
import { CHANGE_ARCHIVE_DIR_NAME, XIRANG_DIR_NAME } from './config.js';
import { gitOutput } from './quality/baseline.js';
import { assertRegularDirectories } from './record/paths.js';

const EXCHANGE = 'exchange';
const CHANGE_LIMIT = 50 * 1024 ** 2;
const TOTAL_LIMIT = 2 * 1024 ** 3;
const OWNER_DIRECTORY = '.owner';

export async function repositoryDirectory(root: string) {
  const top = await gitOutput(root, ['rev-parse', '--show-toplevel']);
  if (path.relative(await fs.realpath(root), await fs.realpath(top.trimEnd()))) {
    throw new Error(`Path ${cliLiteral(root)} is not a checkout root directory.`);
  }
  return fs.realpath((await gitOutput(root, ['rev-parse', '--path-format=absolute', '--git-common-dir'])).trimEnd());
}

async function linkedWorktree(root: string) {
  const gitDir = (await gitOutput(root, ['rev-parse', '--path-format=absolute', '--git-dir'])).trimEnd();
  return await fs.realpath(gitDir) !== await repositoryDirectory(root);
}

/** Resolve from the implementation checkout, never from a detached review tree. */
export async function originalProjectRoot(projectRoot: string, changeDir: string): Promise<string> {
  const file = path.join(changeDir, '.git-isolation.json');
  const entry = await statIfPresent(file);
  if (!entry) return projectRoot;
  if (!entry.isFile()) throw new Error(`Path ${cliLiteral(file)} is not a regular file.`);
  const isolation = JSON.parse(await fs.readFile(file, 'utf8'));
  if (isolation?.method === 'branch') return projectRoot;
  const source = isolation?.sourceRoot;
  if (isolation?.method !== 'worktree' || typeof source !== 'string' || !path.isAbsolute(source)) {
    throw new Error(`Invalid isolation record at ${cliLiteral(file)}.`);
  }
  const root = await fs.realpath(source);
  if (path.relative(await repositoryDirectory(projectRoot), await repositoryDirectory(root))) {
    throw new Error(`Original checkout ${cliLiteral(root)} belongs to another repository.`);
  }
  return root;
}

async function resolveExchangeProjectRoot(projectRoot: string, changeDir: string, requestedRoot?: string) {
  const isolationFile = path.join(changeDir, '.git-isolation.json');
  const isolation = await statIfPresent(isolationFile);
  const recordedRoot = await originalProjectRoot(projectRoot, changeDir);
  if (requestedRoot === undefined) {
    if (!isolation && await linkedWorktree(projectRoot)) {
      throw Object.assign(new Error('Cannot determine the original project root directory for the Agent Exchange in this worktree.'), {
        suggestion: 'Run `xirang quality baseline <change> --exchange-root <absolute-path>` with the original project root directory.',
      });
    }
    return recordedRoot;
  }
  if (!path.isAbsolute(requestedRoot)) throw new Error('Exchange project root must be an absolute path.');
  const root = await fs.realpath(requestedRoot);
  if (await repositoryDirectory(projectRoot) !== await repositoryDirectory(root)) {
    throw new Error(`Agent Exchange project root ${cliLiteral(root)} belongs to another repository.`);
  }
  if (isolation && await fs.realpath(recordedRoot) !== root) {
    throw new Error(`Agent Exchange project root ${cliLiteral(root)} does not match the Change isolation record.`);
  }
  return root;
}

async function directory(location: string, create: boolean) {
  if (create) await fs.mkdir(location).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'EEXIST') throw error;
  });
  return assertRegularDirectories([location], 'EXCHANGE_PATH_INVALID', 'Exchange', !create);
}

export async function exchangeRoot(projectRoot: string) {
  const xirang = path.join(projectRoot, XIRANG_DIR_NAME);
  const root = path.join(xirang, EXCHANGE);
  return await assertRegularDirectories([xirang, root], 'EXCHANGE_PATH_INVALID', 'Exchange', true) ? root : undefined;
}

export async function ensureExchange(projectRoot: string) {
  const xirang = path.join(projectRoot, XIRANG_DIR_NAME);
  await assertRegularDirectories([xirang], 'EXCHANGE_PATH_INVALID', 'Exchange');
  const root = path.join(xirang, EXCHANGE);
  await directory(root, true);
  // Keep the rule local (including the ignore file itself), even before git init.
  const ignore = path.join(root, '.gitignore');
  const stat = await statIfPresent(ignore);
  if (stat && !stat.isFile()) throw new Error(`Path ${cliLiteral(ignore)} is not a regular file.`);
  const rules = stat ? await fs.readFile(ignore, 'utf8') : '';
  if (rules.trimEnd().split(/\r?\n/).at(-1) !== '/*') {
    await fs.appendFile(ignore, (rules && !rules.endsWith('\n') ? '\n' : '') + '/*\n');
  }
  return root;
}

// A failed local move leaves the original directory intact. Keep the conflict
// outside it so a later Change cannot claim or archive the previous contents.
const closedPath = (root: string, change: string) => path.join(root, `.${change}.closed`);
const ownerPath = (active: string) => path.join(active, OWNER_DIRECTORY);

async function readOwner(active: string) {
  const location = ownerPath(active);
  const stat = await statIfPresent(location);
  if (!stat) return undefined;
  if (!stat.isDirectory()) throw new Error(`Invalid Exchange owner marker: ${location}`);
  const names = await fs.readdir(location);
  if (!names.length) return undefined;
  if (names.length !== 1 || !validChangeInstanceId(names[0])) throw new Error(`Invalid Exchange owner marker: ${location}`);
  if (!(await directory(path.join(location, names[0]), false))) throw new Error(`Invalid Exchange owner marker: ${location}`);
  return names[0];
}

async function claimOwner(active: string, changeInstanceId: string) {
  const location = ownerPath(active);
  try {
    await fs.mkdir(location);
    await fs.mkdir(path.join(location, changeInstanceId));
    return;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
  }
  for (let attempt = 0; attempt < 10; attempt++) {
    const owner = await readOwner(active);
    if (owner) {
      if (owner !== changeInstanceId) throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  throw new Error(`Incomplete Exchange owner marker at ${location}. Inspect it before reuse.`);
}

export async function exchangeOwnerId(directoryPath: string) {
  const owner = await readOwner(directoryPath);
  if (!owner) throw new Error(`Missing Exchange owner marker: ${directoryPath}`);
  return owner;
}

export async function initializeChangeExchange(projectRoot: string, change: string, changeInstanceId: string, checkout = projectRoot) {
  return exchangeDirectory(await ensureExchange(projectRoot), change, { create: true, checkout, changeInstanceId });
}

/** Establish an upgraded Change's identity only when its existing Exchange can be safely claimed. */
export async function ensureChangeExchangeIdentity(projectRoot: string, change: string, changeDir: string, requestedExchangeRoot?: string) {
  const exchangeProjectRoot = await resolveExchangeProjectRoot(projectRoot, changeDir, requestedExchangeRoot);
  let changeInstanceId = await readChangeInstanceId(changeDir);
  let createdIdentity = false;
  if (!changeInstanceId) {
    try {
      changeInstanceId = await writeChangeInstanceId(changeDir);
      createdIdentity = true;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
      changeInstanceId = await readChangeInstanceId(changeDir);
      if (!changeInstanceId) throw error;
    }
  }
  try {
    await initializeChangeExchange(exchangeProjectRoot, change, changeInstanceId, projectRoot);
  } catch (error) {
    if (createdIdentity) {
      const active = path.join(exchangeProjectRoot, XIRANG_DIR_NAME, EXCHANGE, change);
      let owner: string | undefined;
      try { owner = await readOwner(active); } catch { /* Invalid or incomplete ownership remains untouched. */ }
      if (owner !== changeInstanceId) {
        const file = path.join(changeDir, CHANGE_INSTANCE_ID_FILE);
        const current = await readChangeInstanceId(changeDir).catch(() => undefined);
        if (current === changeInstanceId) await fs.unlink(file).catch(cause => {
          if ((cause as NodeJS.ErrnoException).code !== 'ENOENT') throw cause;
        });
      }
    }
    throw error;
  }
  return changeInstanceId;
}

// Formal receipts can identify unowned legacy markers. A validated UUID owner
// identifies its Exchange independently of later or incomplete archive history.
async function priorReceipts(project: string, change: string, exclude?: string) {
  const xirang = path.join(project, XIRANG_DIR_NAME);
  const changes = path.join(xirang, 'changes');
  if (!await assertRegularDirectories([xirang, changes], 'CHANGE_PATH_INVALID', 'Change', true)) return [];
  const history = await readArchiveHistory(path.join(changes, CHANGE_ARCHIVE_DIR_NAME));
  const result = await resolveArchiveHistory(history, change);
  if (!result.receipts) throw new Error(`Uncertain archive history for ${change} at ${project}.`);
  return result.receipts.filter(receipt => !exclude || path.relative(receipt, exclude)).map(receipt => {
    const mode = path.basename(path.dirname(receipt)) === 'abandoned' ? 'abandoned' : 'delivered';
    return `.after-${mode}-${path.basename(receipt).slice(0, 10)}`;
  });
}

export async function exchangeDirectory(root: string, change: string, options: {
  create?: boolean; checkout?: string; exclude?: string; changeInstanceId?: string;
} = {}) {
  if (options.create && !validChangeInstanceId(options.changeInstanceId ?? '')) {
    throw new Error('A valid Change instance identity is required to create an Exchange.');
  }
  const active = path.join(root, change);
  const closed = closedPath(root, change);
  if (await statIfPresent(closed)) throw new Error(`Previous Exchange remains at ${active}; inspect it and ${closed} before reuse.`);
  if (!await directory(active, !!options.create)) return undefined;
  const owner = await readOwner(active);
  const expectsOwner = Object.hasOwn(options, 'changeInstanceId');
  const expectedId = options.changeInstanceId;
  if (owner) {
    if (expectsOwner && owner !== expectedId) {
      throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
    }
    return active;
  }
  const original = path.dirname(path.dirname(root));
  const receipts = new Set(await priorReceipts(original, change, options.exclude));
  if (options.checkout && path.relative(original, options.checkout)) {
    for (const receipt of await priorReceipts(options.checkout, change, options.exclude)) receipts.add(receipt);
  }
  const names = await fs.readdir(active);
  const unrecognized = names.filter(name => name !== OWNER_DIRECTORY && !receipts.has(name));
  if (unrecognized.length) {
    throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
  }
  const markers = [];
  for (const receipt of receipts) {
    const marker = path.join(active, receipt);
    const stat = await statIfPresent(marker);
    if (stat) {
      if (!(await fs.lstat(marker)).isDirectory()) throw new Error(`Invalid Exchange receipt marker: ${marker}`);
      if ((await fs.readdir(marker)).length) {
        throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
      }
    } else if (!options.create && names.length) {
      throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
    }
    markers.push({ marker, exists: !!stat });
  }
  if (options.create) {
    for (const { marker, exists } of markers) if (!exists) await directory(marker, true);
    await claimOwner(active, expectedId!);
  } else if (!owner && names.length) throw new Error(`Cannot attribute existing Exchange at ${active} to the current Change. Inspect it before reuse.`);
  return active;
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
    diagnostic(`Cannot measure the Agent Exchange at ${cliLiteral(location)} (${cliLiteral(describeError(error))}).`, 'EXCHANGE_SIZE_FAILED', json);
  }
}

/** Called once, only after the formal archive is durable. */
export async function archiveExchange(projectRoot: string, checkout: string, change: string, archivePath: string, json?: boolean) {
  const archiveName = path.basename(archivePath);
  let history: string | undefined;
  let current: string | undefined;
  try {
    const root = await exchangeRoot(projectRoot);
    if (!root) return;
    history = path.join(root, CHANGE_ARCHIVE_DIR_NAME);
    const active = path.join(root, change);
    const changeInstanceId = await readChangeInstanceId(archivePath);
    if (await statIfPresent(active) && !changeInstanceId) {
      throw new Error(`Missing Change instance identity; Exchange remains at ${active}.`);
    }
    if (changeInstanceId) current = await exchangeDirectory(root, change, { checkout, exclude: archivePath, changeInstanceId });
    if (current) {
      const target = path.join(history, archiveName);
      try {
        await directory(history, true);
        if (await statIfPresent(target)) throw new Error(`Exchange destination already exists: ${target}`);
        await fs.rename(current, target);
        current = target;
      } catch (error) {
        await fs.writeFile(closedPath(root, change), archiveName, { flag: 'wx' }).catch(cause => {
          throw new AggregateError([error, cause], `Cannot mark the retained Agent Exchange at ${cliLiteral(current!)}.`);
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

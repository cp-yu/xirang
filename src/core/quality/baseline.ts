import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { listBoundRecords } from '../record/workspace.js';
import { QualityEngineError, transactQualityRecord } from './engine.js';

const exec = promisify(execFile);

export async function canonicalPath(target: string): Promise<string> {
  try { return await fs.realpath(target); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return path.resolve(target);
  }
}

export function pathIsWithin(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return relative === '' || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative));
}

export async function gitBytes(cwd: string, args: string[], input?: string): Promise<Buffer> {
  try {
    const job = exec('git', ['--no-optional-locks', ...args], { cwd, encoding: 'buffer', maxBuffer: 32 * 1024 * 1024 });
    if (input !== undefined) job.child.stdin!.end(input);
    return (await job).stdout;
  } catch (cause) {
    throw new QualityEngineError('GIT_QUERY_FAILED', 'Git checkout query failed: ' + (cause as Error).message);
  }
}

export async function gitOutput(cwd: string, args: string[]): Promise<string> {
  return (await gitBytes(cwd, args)).toString('utf8');
}

export async function checkoutIdentity(cwd: string) {
  const root = await gitOutput(cwd, ['rev-parse', '--show-toplevel']);
  const branch = await gitOutput(cwd, ['branch', '--show-current']);
  return { checkoutRoot: await canonicalPath(root.trimEnd()), branchName: branch.trimEnd() };
}

export async function dirtyPaths(cwd: string, ownLock?: string): Promise<string[]> {
  // Without rename detection, both sides of a move are checked independently.
  const output = await gitOutput(cwd, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--no-renames']);
  return output.split('\0').filter(item => item && (!ownLock || item !== '?? ' + ownLock)).map(item => item.slice(3));
}

export async function resolveCommit(cwd: string, revision: string): Promise<string> {
  return (await gitOutput(cwd, ['rev-parse', '--verify', '--end-of-options', revision + '^{commit}'])).trim();
}

export async function resolveBaselineCommit(cwd: string, revision: string): Promise<string> {
  try { return await resolveCommit(cwd, revision); }
  catch (cause) {
    throw new QualityEngineError('BASELINE_COMMIT_UNRESOLVED', `Baseline commit ${revision} cannot be resolved: ${(cause as Error).message}`);
  }
}

export async function requireAncestor(cwd: string, base: string, result: string) {
  try { await gitOutput(cwd, ['merge-base', '--is-ancestor', base, result]); }
  catch { throw new QualityEngineError('GIT_ANCESTRY_CHECK_FAILED', `Cannot verify ${base} as an ancestor of ${result}.`); }
}

export async function recordBaseline(projectRoot: string, changeDir: string, includeDirty = false, base?: string) {
  const record = await transactQualityRecord(changeDir, async current => {
    const checkout = await checkoutIdentity(projectRoot);
    if (current.baseline) {
      const saved = current.baseline;
      if (saved.branchName !== checkout.branchName || path.relative(saved.checkoutRoot, checkout.checkoutRoot) !== '') {
        throw new QualityEngineError('BASELINE_CHECKOUT_MISMATCH', 'Expected checkout ' + JSON.stringify(saved) + '; actual ' + JSON.stringify(checkout));
      }
      return current;
    }
    if (!checkout.branchName) throw new QualityEngineError('BASELINE_BRANCH_DETACHED', 'Recording a baseline requires a named Git branch.');
    if (!includeDirty) {
      const records = await listBoundRecords(projectRoot, path.basename(changeDir));
      const canonicalChange = await canonicalPath(changeDir);
      const allow = new Set(await Promise.all(records.map(r => canonicalPath(r.absolutePath))));
      // Git reports the link itself as the uncommitted entry. Keep its checkout-relative identity.
      const other = (await dirtyPaths(checkout.checkoutRoot)).filter(name => {
        const absolute = path.resolve(checkout.checkoutRoot, name);
        return !pathIsWithin(canonicalChange, absolute) && !allow.has(absolute);
      });
      if (other.length) throw new QualityEngineError('BASELINE_CHECKOUT_DIRTY', 'Uncommitted paths outside this Change: ' + JSON.stringify(other), other.map(name => ({ code: 'BASELINE_CHECKOUT_DIRTY', path: name, message: 'Uncommitted path outside this Change.' })));
    }
    const head = await resolveCommit(projectRoot, 'HEAD');
    const baseCommit = base === undefined ? head : await resolveCommit(projectRoot, base);
    if (base !== undefined) await requireAncestor(projectRoot, baseCommit, head);
    const baseline = { ...checkout, baseCommit };
    return { ...current, baseline };
  });
  return record.baseline!;
}

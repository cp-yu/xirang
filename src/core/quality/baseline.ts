import { execFile } from 'node:child_process';
import path from 'node:path';
import { promisify } from 'node:util';
import { listBoundRecords } from '../record/workspace.js';
import { QualityEngineError, readQualityRecord, transactQualityRecord } from './engine.js';

const exec = promisify(execFile);

export async function gitOutput(cwd: string, args: string[]): Promise<string> {
  try {
    return (await exec('git', ['--no-optional-locks', ...args], { cwd, maxBuffer: 32 * 1024 * 1024 })).stdout;
  } catch (cause) {
    throw new QualityEngineError('GIT_QUERY_FAILED', 'Git checkout query failed: ' + (cause as Error).message);
  }
}

export async function checkoutIdentity(cwd: string) {
  const root = await gitOutput(cwd, ['rev-parse', '--show-toplevel']);
  const branch = await gitOutput(cwd, ['branch', '--show-current']);
  return { checkoutRoot: path.normalize(root.replace(/\r?\n$/, '')), branchName: branch.trimEnd() };
}

export async function dirtyPaths(cwd: string): Promise<string[]> {
  // Without rename detection, both sides of a move are checked independently.
  const output = await gitOutput(cwd, ['status', '--porcelain=v1', '-z', '--untracked-files=all', '--no-renames']);
  return output.split('\0').filter(Boolean).map(item => item.slice(3));
}

export async function recordBaseline(projectRoot: string, changeDir: string, includeDirty = false) {
  const current = await readQualityRecord(changeDir);
  const checkout = await checkoutIdentity(projectRoot);
  if (current.baseline) {
    const saved = current.baseline;
    if (saved.branchName !== checkout.branchName || path.relative(saved.checkoutRoot, checkout.checkoutRoot) !== '') {
      throw new QualityEngineError('BASELINE_CHECKOUT_MISMATCH', 'Expected checkout ' + JSON.stringify(saved) + '; actual ' + JSON.stringify(checkout));
    }
    return saved;
  }
  if (!checkout.branchName) throw new QualityEngineError('DETACHED_BASELINE', 'Recording a baseline requires a named Git branch.');
  if (!includeDirty) {
    const records = await listBoundRecords(projectRoot, path.basename(changeDir));
    const relative = (absolute: string) => path.relative(checkout.checkoutRoot, absolute).split(path.sep).join('/');
    const allow = new Set(records.map(r => relative(r.absolutePath)));
    const prefix = relative(changeDir) + '/';
    const other = (await dirtyPaths(checkout.checkoutRoot)).filter(name => !name.startsWith(prefix) && !allow.has(name));
    if (other.length) throw new QualityEngineError('DIRTY_BASELINE', 'Uncommitted paths outside this Change: ' + JSON.stringify(other), other.map(name => ({ code: 'DIRTY_BASELINE', path: name, message: 'Uncommitted path outside this Change.' })));
  }
  const baseline = { ...checkout, baseCommit: (await gitOutput(projectRoot, ['rev-parse', '--verify', 'HEAD^{commit}'])).trim() };
  await transactQualityRecord(changeDir, current.revision, record => ({ ...record, baseline }));
  return baseline;
}

import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, expect, it } from 'vitest';

const exec = promisify(execFile);
const cli = path.resolve('bin', 'xirang.js');
let temporary: string;
let root: string;
const git = (args: string[], cwd = root) => exec('git', args, { cwd });
const run = (args: string[], cwd = root) => exec(process.execPath, [cli, ...args], { cwd });
const quality = path.join('.xirang', 'changes', 'demo', '.quality.json');

beforeEach(async () => {
  temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-workspace-'));
  root = path.join(temporary, 'checkout with spaces');
  await fs.mkdir(path.join(root, path.dirname(quality)), { recursive: true });
  await git(['init', '-qb', 'demo']);
  await git(['config', 'user.email', 'fixture@example.invalid']);
  await git(['config', 'user.name', 'Fixture']);
  await git(['commit', '--allow-empty', '-qm', 'base']);
  await fs.writeFile(path.join(root, path.dirname(quality), 'proposal.md'), 'demo');
});
afterEach(async () => fs.rm(temporary, { recursive: true, force: true, maxRetries: 3 }));

it('keeps the transfer commit visible and enforces checkout eligibility at both review boundaries', async () => {
  const base = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  const baseline = ['quality', 'baseline', 'demo', '--json'];
  const saved = JSON.parse((await run(baseline)).stdout);
  expect(saved).toMatchObject({ baseCommit: base, branchName: 'demo' });
  expect(path.relative(await fs.realpath(root), saved.checkoutRoot)).toBe('');
  await fs.writeFile(path.join(root, 'carried.ts'), 'transferred');
  await git(['add', '.']);
  await git(['commit', '-qm', 'transfer']);
  const partial = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  await fs.writeFile(path.join(root, 'later.ts'), 'implementation');
  await git(['add', '.']);
  await git(['commit', '-qm', 'implement']);
  const check = (cwd: string, early = false) => run(['workspace', 'review-check', 'demo', '--project-root', cwd,
    '--kind', early ? 'incremental' : 'full-change', ...(early ? ['--early-partial'] : []), '--json'], cwd);
  expect(JSON.parse((await run(baseline)).stdout)).toEqual(saved);
  expect(JSON.parse((await run(['quality', 'status', 'demo', '--json'])).stdout).baseline).toEqual(saved);
  const head = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  expect(JSON.parse((await check(root)).stdout)).toEqual({ baseCommit: base, head });
  await fs.appendFile(path.join(root, quality), '\n');
  expect(JSON.parse((await check(root)).stdout).head).toBe(head);
  await fs.writeFile(path.join(root, 'outside file'), 'work');
  const files = JSON.parse((await run(['workspace', 'changed-files', 'demo', '--json'])).stdout);
  expect(files).toEqual(expect.arrayContaining(['carried.ts', 'later.ts', 'outside file']));
  expect(files.filter((p: string) => p === quality.split(path.sep).join('/'))).toHaveLength(1);
  await expect(check(root)).rejects.toThrow(/outside file/);
  const detached = path.join(temporary, 'review');
  await git(['worktree', 'add', '-q', '--detach', detached, partial]);
  expect(JSON.parse((await check(detached, true)).stdout)).toEqual({ baseCommit: base, head: partial });
  await expect(check(detached)).rejects.toThrow();
  await expect(run(['workspace', 'review-check', 'demo', '--kind', 'full-change', '--project-root', detached])).rejects.toThrow();
  await fs.appendFile(path.join(detached, quality), '\n');
  await expect(check(detached, true)).rejects.toThrow(/quality.json/);
}, 60000);

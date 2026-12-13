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
const tasks = path.join('.xirang', 'changes', 'demo', 'tasks.md');
const goal = '## Goals\n\n- [x] G1: Test\n  - Contract: `cli` / Section "Business Logic"\n  - Verify: Check test.\n';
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
  await fs.writeFile(path.join(root, tasks), goal);
  await fs.writeFile(path.join(root, 'carried.ts'), 'transferred');
  await git(['add', '.']);
  await git(['commit', '-qm', 'transfer']);
  const partial = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  await fs.writeFile(path.join(root, 'later.ts'), 'implementation');
  await git(['add', '.']);
  await git(['commit', '-qm', 'implement']);
  const check = (cwd: string, early = false) => run(['workspace', 'review-check', 'demo', '--project-root', cwd,
    '--kind', early ? 'incremental' : 'full-change', ...(early ? ['--early-partial', '--goals', 'G1'] : []), '--json'], cwd);
  expect(JSON.parse((await run(baseline)).stdout)).toEqual(saved);
  expect(JSON.parse((await run(['quality', 'status', 'demo', '--json'])).stdout).baseline).toEqual(saved);
  const head = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  expect(JSON.parse((await check(root)).stdout)).toMatchObject({ baseCommit: base, head });
  await fs.appendFile(path.join(root, quality), '\n');
  expect(JSON.parse((await check(root)).stdout).head).toBe(head);
  await fs.writeFile(path.join(root, 'outside file'), 'work');
  const files = JSON.parse((await run(['workspace', 'changed-files', 'demo', '--json'])).stdout);
  expect(files).toEqual(expect.arrayContaining(['carried.ts', 'later.ts', 'outside file']));
  expect(files.filter((p: string) => p === quality.split(path.sep).join('/'))).toHaveLength(1);
  await expect(check(root)).rejects.toThrow(/outside file/);
  const detached = path.join(temporary, 'review');
  await git(['worktree', 'add', '-q', '--detach', detached, partial]);
  expect(JSON.parse((await check(detached, true)).stdout)).toMatchObject({ baseCommit: base, head: partial });
  await expect(check(detached)).rejects.toThrow();
  await expect(run(['workspace', 'review-check', 'demo', '--kind', 'full-change', '--project-root', detached])).rejects.toThrow();
  await fs.appendFile(path.join(detached, quality), '\n');
  await expect(check(detached, true)).rejects.toThrow(/quality.json/);
}, 60000);

const review = ['workspace', 'review-check', 'demo'];
const full = () => [...review, '--kind', 'full-change', '--project-root', root];
async function commitTasks(content: string | Buffer, cwd = root) {
  await fs.writeFile(path.join(cwd, tasks), content);
  await git(['add', '.'], cwd);
  await git(['commit', '-qm', 'task snapshot'], cwd);
}
function submit(reviewContext: unknown, cwd = root) {
  return run(['quality', 'review', 'demo', '--input', JSON.stringify({
    reviewContext, scope: { dimensions: ['correctness'], subject: 'G1' }, result: 'PASS', summary: 'Verified.', findings: [],
  })], cwd);
}

it('only records early opinions from the baseline checkout on its original branch', async () => {
  await run(['quality', 'baseline', 'demo']);
  await commitTasks(goal);
  const detached = path.join(temporary, 'early');
  await git(['worktree', 'add', '-q', '--detach', detached]);
  const { reviewContext } = JSON.parse((await run([...review, '--project-root', detached,
    '--kind', 'incremental', '--early-partial', '--goals', 'G1'], detached)).stdout);
  const before = await fs.readFile(path.join(root, quality));
  await git(['switch', '-qc', 'other']);
  const other = path.join(temporary, 'other');
  await git(['worktree', 'add', '-q', other, 'demo']);
  for (const cwd of [root, other, detached]) {
    await expect.soft(submit(reviewContext, cwd)).rejects.toThrow(/implementation branch and checkout/);
    expect.soft(await fs.readFile(path.join(cwd, quality))).toEqual(before);
  }
  await git(['worktree', 'remove', other]);
  await git(['switch', '-q', 'demo']);
  await submit(reviewContext);
}, 30000);

it('rejects undecodable tasks before assigning or recording regular and early Review', async () => {
  await run(['quality', 'baseline', 'demo']);
  await commitTasks(goal);
  const { reviewContext } = JSON.parse((await run(full())).stdout);
  const damaged = Buffer.from(goal.replace('Check test.', '\xff'), 'latin1');
  await commitTasks(damaged);
  const commit = (await git(['rev-parse', 'HEAD'])).stdout.trim();
  const detached = path.join(temporary, 'early');
  await git(['worktree', 'add', '-q', '--detach', detached]);
  const fragment = Buffer.from('  - Verify: \xff', 'latin1').toString('base64');
  const expected = expect.objectContaining({ stderr: expect.stringContaining(fragment) });
  await expect(run(full())).rejects.toEqual(expected);
  await expect(run([...review, '--kind', 'incremental', '--project-root', detached, '--early-partial', '--goals', 'G1'], detached)).rejects.toEqual(expected);
  const before = await fs.readFile(path.join(root, quality));
  await expect(submit({ ...reviewContext, commit })).rejects.toEqual(expected);
  expect(await fs.readFile(path.join(root, quality))).toEqual(before);
  await commitTasks('');
  await expect(run(full())).rejects.toThrow(/Current template/);
}, 30000);

it('uses the detached commit for selection and writeback even after integration has its own open correction', async () => {
  await run(['quality', 'baseline', 'demo']);
  const pending = goal + goal.slice(goal.indexOf('- [x]')).replace('[x] G1', '[ ] G2');
  const correction = '\n## Required Corrections\n\n- [ ] R1: Check inputs\n';
  await commitTasks(pending);
  await expect(run(full())).rejects.toThrow(/G2/);
  const detached = path.join(temporary, 'independent');
  await git(['worktree', 'add', '-q', '--detach', detached]);
  await commitTasks(pending + correction.replace('[ ] R1', '[x] R1'), detached);
  const early = [...review, '--project-root', detached, '--kind', 'incremental', '--early-partial'];
  await expect(run(early, detached)).rejects.toThrow(/goals/);
  await expect(run([...early, '--goals', 'G2'], detached)).rejects.toThrow(/G2/);
  const selected = [...early, '--goals', 'G1'];
  const { reviewContext } = JSON.parse((await run(selected, detached)).stdout);
  expect(reviewContext).toMatchObject({ earlyPartial: true, goals: ['G1'], projectRoot: await fs.realpath(detached) });
  await commitTasks(goal + correction);
  await expect(run(full())).rejects.toThrow(/R1/);
  const recheck = [...review, '--context', JSON.stringify(reviewContext)];
  await run(recheck, detached);
  await expect(run(recheck, root)).rejects.toThrow(/checkout/);
  await submit(reviewContext);
  const stored = await fs.readFile(path.join(root, quality), 'utf8');
  expect(JSON.parse(stored).reviews).toMatchObject([{ reviewContext }]);
  await git(['commit', '--allow-empty', '-qm', 'moved'], detached);
  await expect(run(recheck, detached)).rejects.toThrow(/commit/);
  await expect(submit(reviewContext)).rejects.toThrow(/commit/);
  await commitTasks(goal + correction, detached);
  await expect(run(selected, detached)).rejects.toThrow(/R1/);
  expect(await fs.readFile(path.join(root, quality), 'utf8')).toBe(stored);
}, 60000);

it('distinguishes missing tasks from an explicit implementation-first assignment and rechecks Opt start', async () => {
  const { baseCommit } = JSON.parse((await run(['quality', 'baseline', 'demo'])).stdout);
  await git(['add', '.']);
  await git(['commit', '-qm', 'snack']);
  await expect(run(full())).rejects.toThrow(/tasks.md/);
  const { reviewContext } = JSON.parse((await run([...full(), '--implementation-first'])).stdout);
  await expect(run([...full(), '--context', JSON.stringify(reviewContext)])).rejects.toThrow();
  const opt = ['workspace', 'opt-check', 'demo'];
  const assign = [...opt, '--project-root', root, '--reviewed-commit', reviewContext.commit];
  await expect(run(assign)).rejects.toThrow();
  await submit(reviewContext);
  const context = JSON.parse((await run(assign)).stdout);
  expect(context).toEqual({ change: 'demo', baseCommit, projectRoot: await fs.realpath(root),
    reviewedCommit: reviewContext.commit, commit: reviewContext.commit });
  const repeat = [...opt, '--context', JSON.stringify(context)];
  await run(repeat);
  await commitTasks(goal);
  await expect(run(repeat)).rejects.toThrow(/commit/);
  await expect(run([...full(), '--implementation-first'])).rejects.toThrow(/tasks.md/);
}, 60000);

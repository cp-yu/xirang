import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { assign as createAssignment, openAssignment, activeRecord, verify } from '../../src/core/quality/assignments.js';
import { type ReviewAssignment, type OptContext } from '../../src/core/quality/command-schema.js';
import { importOpinion } from '../../src/core/quality/import.js';
import { checkCommittedTasks } from '../../src/core/quality/review-tasks.js';
import { pendingArchivePath } from '../../src/core/archive-paths.js';
import { runCLI } from '../helpers/run-cli.js';
import { minimalModel, writeProjectModel } from '../helpers/model-fixture.js';

const exec = promisify(execFile);
const cli = path.resolve('bin', 'xirang.js');
const dir = path.join('.xirang', 'changes', 'demo');
const quality = path.join(dir, '.quality.json');
const tasks = path.join(dir, 'tasks.md');
const goal = '## Goals\n- [x] G1: Test\n  - Contract: \`cli\` / Section "Business Logic"\n  - Verify: Check test.\n';
const noGoals = '## Goals: none\n';
const pending = '## Required Corrections\n- [ ] R1: Check a live account\n';
const full = { reviewKind: 'full', scope: 'change' } as const;
const group = { reviewKind: 'full', scope: 'group' } as const;
const early = { reviewKind: 'early-partial' as const, goals: ['G1'] };
const targets = [{ target: '统一判定', completeness: 'Complete', correctness: 'Valid', coherence: 'Consistent', risk: 'Low', evidence: 'CLI', recommendation: 'Keep' }];
const earlyTargets = [{ ...targets[0], target: 'G1' }];
const overall = { assessment: 'Evidence checked', recommendation: 'Retain' };
let temp: string;
let root: string;
let impl: string;
let exchange: string;
let base: string;
const git = async (args: string[], cwd = impl) => (await exec('git', args, { cwd })).stdout.trim();
const run = (args: string[], cwd = impl) => runCLI([...args, '--json'], { cwd });
async function query(args: string[], cwd = impl) {
  const result = await run(args, cwd);
  expect(result.exitCode, result.stderr).toBe(0);
  return result.stdout && JSON.parse(result.stdout).data;
}
const check = (role: string) => ['workspace', role + '-check', 'demo', '--project-root', root];
const open = (id: number, role = 'review') => [...check(role), '--assignment', String(id)];
const submit = (id: number, role = 'review') => ['quality', role, 'demo', '--assignment', String(id)];
const status = () => query(['quality', 'status', 'demo', '--history']);
const opinion = (id: number, value: unknown) => fs.writeFile(path.join(exchange, String(id), 'opinion.json'), JSON.stringify(value));
function assign(body: ReviewAssignment | OptContext['assignment'], cwd = impl) {
  return createAssignment(cwd, root, 'demo', 'readOnly' in body
    ? { role: 'opt', assignment: body } : { role: 'review', assignment: body });
}
async function assignViaPipe(body: object, cwd = impl) {
  const job = exec(process.execPath, [cli, ...check('readOnly' in body ? 'opt' : 'review'), '--assign', '-', '--json'], { cwd });
  job.child.stdin!.end(JSON.stringify(body));
  const { stdout, stderr } = await job;
  expect(stderr).toBe('');
  const response = JSON.parse(stdout);
  expect(response.success).toBe(true);
  return response.data;
}
async function commit(message: string) {
  await git(['add', '.']);
  await git(['commit', '-qm', message]);
  return git(['rev-parse', 'HEAD']);
}
async function start(content: string | Buffer = goal, exchangeRoot?: string) {
  const args = ['quality', 'baseline', 'demo', '--base', base];
  if (exchangeRoot) args.push('--exchange-root', exchangeRoot);
  const saved = await query(args);
  expect(saved).toMatchObject({ baseCommit: base, checkoutRoot: impl });
  await fs.writeFile(path.join(impl, tasks), content);
  return commit('transfer');
}

beforeEach(async () => {
  temp = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-workspace-')));
  root = impl = path.join(temp, 'checkout with spaces');
  exchange = path.join(root, '.xirang', 'exchange', 'demo');
  await fs.mkdir(root);
  await git(['init', '-qb', 'demo']);
  await git(['config', 'user.email', 'fixture@example.invalid']);
  await git(['config', 'user.name', 'Fixture']);
  await git(['commit', '--allow-empty', '-qm', 'base']);
  base = await git(['rev-parse', 'HEAD']);
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'cli', sections: '## Specification\n\n### Section: Business Logic\nCLI SHALL work.' }] }));
  await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'schema: semantic-model\nextensions: []\n');
  await fs.writeFile(path.join(root, 'carried.ts'), 'transferred');
  await commit('existing implementation');
  await fs.mkdir(path.join(root, dir), { recursive: true });
  await fs.writeFile(path.join(root, dir, '.change-instance-id'), '22222222-2222-4222-8222-222222222222\n');
  await fs.writeFile(path.join(root, dir, 'proposal.md'), '## What Changes\n- 统一判定\n- 改进更新提示');
  await fs.writeFile(path.join(root, dir, 'design.md'), '# Design');
  await fs.writeFile(path.join(root, dir, '.delta-noop'), '');
});
afterEach(() => fs.rm(temp, { recursive: true, force: true, maxRetries: 3 }));

it('allows evidence saved into a new same-name Exchange before its first assignment', async () => {
  await fs.rm(path.join(impl, dir), { recursive: true });
  const first = await runCLI(['new', 'change', 'demo'], { cwd: impl, env: { XDG_CONFIG_HOME: temp } });
  expect(first.exitCode, first.stderr).toBe(0);
  await commit('initial Change');
  const previousData = path.join(exchange, '1', 'context.json');
  await fs.mkdir(path.dirname(previousData), { recursive: true });
  await fs.writeFile(previousData, 'previous delivery');
  const previous = await query(['archive', 'demo', '--yes', '--abandon']);
  expect(previous).toMatchObject({ mode: 'abandon' });
  await commit('archive previous Change');

  const created = await runCLI(['new', 'change', 'demo'], { cwd: impl, env: { XDG_CONFIG_HOME: temp } });
  expect(created.exitCode, created.stderr).toBe(0);
  const baseline = await query(['quality', 'baseline', 'demo', '--base', base]);
  expect(baseline).toMatchObject({ baseCommit: base, checkoutRoot: impl });
  await fs.writeFile(path.join(impl, tasks), goal);
  await commit('prepare new Change');

  const evidence = path.join(exchange, 'early-evidence.md');
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(evidence, 'evidence saved before any assignment');
  const assignment = await assign(full);
  expect(assignment.assignmentId).toBe(1);
  expect(assignment.location).toBe(path.join(exchange, '1'));
  expect(await fs.readFile(evidence, 'utf8')).toBe('evidence saved before any assignment');
});

it('initializes a legacy Change identity before creating its first assignment', async () => {
  const identityFile = path.join(impl, dir, '.change-instance-id');
  await fs.unlink(identityFile);

  await query(['quality', 'baseline', 'demo', '--base', base]);
  const instanceId = (await fs.readFile(identityFile, 'utf8')).trim();
  expect(instanceId).toMatch(/^[0-9a-f-]{36}$/);
  await expect(fs.stat(path.join(exchange, '.owner', instanceId))).resolves.toMatchObject({ isDirectory: expect.any(Function) });

  await start(goal);
  const assignment = await assign(full);
  expect(assignment.context.changeInstanceId).toBe(instanceId);
});

it('initializes a legacy Change in its original Exchange root before the worktree isolation record exists', async () => {
  const worktree = path.join(temp, 'legacy implementation');
  await git(['worktree', 'add', '-qb', 'legacy-implementation', worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  await fs.unlink(path.join(impl, dir, '.change-instance-id'));

  const implicit = await run(['quality', 'baseline', 'demo', '--base', base]);
  expect(implicit.exitCode).toBe(1);
  expect(implicit.stdout).toContain('--exchange-root');
  await expect(fs.stat(path.join(impl, dir, '.change-instance-id'))).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.stat(path.join(impl, '.xirang', 'exchange'))).rejects.toMatchObject({ code: 'ENOENT' });

  const baseline = await query(['quality', 'baseline', 'demo', '--base', base, '--exchange-root', root]);
  expect(baseline.checkoutRoot).toBe(impl);
  const instanceId = (await fs.readFile(path.join(impl, dir, '.change-instance-id'), 'utf8')).trim();
  await expect(fs.stat(path.join(root, '.xirang', 'exchange', 'demo', '.owner', instanceId))).resolves.toBeDefined();
  await expect(fs.stat(path.join(impl, '.xirang', 'exchange'))).rejects.toMatchObject({ code: 'ENOENT' });

  const evidence = path.join(exchange, 'pre-review-evidence.md');
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(evidence, 'saved in the original Exchange after baseline');
  await start(goal, root);
  await fs.writeFile(path.join(impl, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  await commit('persist worktree isolation');
  const assignment = await assign(full);
  expect(assignment.context).toMatchObject({ checkoutRoot: impl, changeInstanceId: instanceId });
  expect(assignment.location).toBe(path.join(exchange, '1'));
  expect(await fs.readFile(evidence, 'utf8')).toBe('saved in the original Exchange after baseline');

  const mismatch = await run(['quality', 'baseline', 'demo', '--base', base, '--exchange-root', impl]);
  expect(mismatch.exitCode).toBe(1);
  expect(mismatch.stdout).toContain('does not match the Change isolation record');
  expect((await fs.readFile(path.join(impl, dir, '.change-instance-id'), 'utf8')).trim()).toBe(instanceId);
  await expect(fs.stat(path.join(impl, '.xirang', 'exchange'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('rejects ambiguous legacy Exchange material in the original root before worktree baseline writes identity', async () => {
  const worktree = path.join(temp, 'ambiguous implementation');
  await git(['worktree', 'add', '-qb', 'ambiguous-implementation', worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  const identityFile = path.join(impl, dir, '.change-instance-id');
  await fs.unlink(identityFile);
  const evidence = path.join(exchange, 'legacy-evidence.md');
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(path.join(path.dirname(exchange), '.gitignore'), '/*\n');
  await fs.writeFile(evidence, 'unowned legacy evidence');

  const result = await run(['quality', 'baseline', 'demo', '--base', base, '--exchange-root', root]);
  expect(result.exitCode).toBe(1);
  expect(result.stdout).toContain('Cannot attribute existing Exchange');
  await expect(fs.stat(identityFile)).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await fs.readFile(evidence, 'utf8')).toBe('unowned legacy evidence');
  await expect(fs.stat(path.join(impl, '.xirang', 'exchange'))).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.stat(path.join(impl, quality))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('keeps an owned Exchange readable with a pending archive marker', async () => {
  const worktree = path.join(temp, 'pending-history implementation');
  await git(['worktree', 'add', '-qb', 'pending-history', worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  await fs.writeFile(path.join(impl, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  await commit('persist worktree isolation');
  await query(['quality', 'baseline', 'demo', '--base', base]);
  await start(goal);
  const assignment = await assign(full);
  const instanceId = assignment.context.changeInstanceId;
  const pending = pendingArchivePath(path.join(root, '.xirang', 'changes', 'archive', '2000-01-01-demo'));
  await fs.mkdir(path.dirname(pending), { recursive: true });
  await fs.writeFile(pending, '');

  const current = await status();
  expect(current.assignments).toMatchObject([{ assignmentId: assignment.assignmentId, status: 'created' }]);
  expect(current.gaps.some((gap: string) => gap.includes('Exchange'))).toBe(false);
  const opened = await query(open(assignment.assignmentId), root);
  expect(opened.context).toMatchObject({ changeInstanceId: instanceId, assignmentId: assignment.assignmentId });
});

it.each([
  { isolation: false, label: 'before the isolation record is written' },
  { isolation: true, label: 'after the isolation record is written' },
])('rejects legacy Exchange initialization when only implementation history is pending ($label)', async ({ isolation }) => {
  const worktree = path.join(temp, 'pending implementation history');
  await git(['worktree', 'add', '-qb', `pending-${isolation}`, worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  const identityFile = path.join(impl, dir, '.change-instance-id');
  await fs.unlink(identityFile);
  if (isolation) {
    await fs.writeFile(path.join(impl, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  }

  const pending = pendingArchivePath(path.join(impl, '.xirang', 'changes', 'archive', '2000-01-01-demo'));
  await fs.mkdir(path.dirname(pending), { recursive: true });
  await fs.writeFile(pending, '');
  const args = ['quality', 'baseline', 'demo', '--base', base, '--include-dirty'];
  if (!isolation) args.push('--exchange-root', root);
  const result = await run(args);

  expect(result.exitCode).toBe(1);
  expect(result.stdout).toContain('Uncertain archive history');
  await expect(fs.stat(identityFile)).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.stat(path.join(root, '.xirang', 'exchange', 'demo', '.owner'))).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.stat(path.join(impl, quality))).rejects.toMatchObject({ code: 'ENOENT' });
}, 30000);

it.each(['delivered', 'abandoned'] as const)('rejects old local data inside an unowned %s receipt marker', async mode => {
  await fs.unlink(path.join(impl, dir, '.change-instance-id'));
  const receipt = path.join(root, '.xirang', 'changes', 'archive', ...(mode === 'abandoned' ? ['abandoned'] : []), '2000-01-01-demo');
  await fs.mkdir(receipt, { recursive: true });
  const marker = path.join(exchange, `.after-${mode}-2000-01-01`);
  const evidence = path.join(marker, 'old-evidence.md');
  await fs.mkdir(marker, { recursive: true });
  await fs.writeFile(evidence, 'unowned receipt data');

  const result = await run(['quality', 'baseline', 'demo', '--base', base, '--include-dirty']);

  expect(result.exitCode).toBe(1);
  expect(result.stdout).toContain('Cannot attribute existing Exchange');
  await expect(fs.stat(path.join(impl, dir, '.change-instance-id'))).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.stat(path.join(exchange, '.owner'))).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await fs.readFile(evidence, 'utf8')).toBe('unowned receipt data');
  await expect(fs.stat(path.join(impl, quality))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('preserves ambiguous Exchange material when a legacy Change cannot be attributed', async () => {
  const identityFile = path.join(impl, dir, '.change-instance-id');
  const evidence = path.join(exchange, 'legacy-evidence.md');
  await fs.unlink(identityFile);
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(path.join(path.dirname(exchange), '.gitignore'), '/*\n');
  await fs.writeFile(evidence, 'unowned legacy evidence');

  const result = await run(['quality', 'baseline', 'demo', '--base', base]);
  expect(result.exitCode).toBe(1);
  expect(result.stdout).toContain('Cannot attribute existing Exchange');
  await expect(fs.stat(identityFile)).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await fs.readFile(evidence, 'utf8')).toBe('unowned legacy evidence');
  await expect(fs.stat(path.join(impl, quality))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('keeps a detached opinion at its own commit and imports it only from the implementation worktree', async () => {
  const worktree = path.join(temp, '实施');
  await git(['worktree', 'add', '-qb', 'implementation', worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  await fs.writeFile(path.join(impl, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  const partial = await start(goal + goal.slice(9).replace('G1', 'G2').replace('[x]', '[ ]') + pending);
  const detached = path.join(temp, 'review');
  await git(['worktree', 'add', '-q', '--detach', detached, partial]);
  await fs.writeFile(path.join(impl, 'later.ts'), 'implementation');
  const head = await commit('implement');
  await fs.writeFile(path.join(impl, 'outside file'), 'work');
  expect(await query(['workspace', 'changed-files', 'demo'])).toEqual(expect.arrayContaining(['carried.ts', 'later.ts', 'outside file']));
  await expect(assign(full)).rejects.toThrow(/outside file/);
  await expect(assign({ ...early, goals: ['G2'] }, detached)).rejects.toThrow(/G2/);
  const result = await assign(early, detached);
  expect(result.location).toBe(path.join(exchange, '1'));
  expect((await query(open(1), root)).context).toMatchObject({ checkoutRoot: detached, commit: partial, baseline: { checkoutRoot: impl } });
  await opinion(1, { targets: earlyTargets });
  await fs.unlink(path.join(impl, 'outside file'));
  const before = await fs.readFile(path.join(impl, quality));
  await git(['switch', '-qc', 'other']);
  for (const cwd of [impl, detached]) {
    await expect(importOpinion(cwd, path.join(cwd, dir), 'review', 1)).rejects.toThrow('recorded implementation branch and checkout');
  }
  await git(['switch', '-q', 'implementation']);
  await fs.appendFile(path.join(detached, quality), '\n');
  expect((await run(submit(1))).stdout).toContain('.quality.json');
  await git(['restore', quality], detached);
  await git(['switch', '--detach', head], detached);
  expect((await run(submit(1))).stdout).toContain('HEAD changed');
  expect(await fs.readFile(path.join(impl, quality))).toEqual(before);
  await git(['switch', '--detach', partial], detached);
  await query(submit(1));
  await git(['worktree', 'remove', detached]);
  await query(submit(1));
  expect((await status()).reviews).toMatchObject([{ commit: partial, reviewKind: 'early-partial' }]);
  expect((await assign({ ...full, gaps: ['Account unavailable'] })).context.commit).toBe(head);
}, 30000);

it('rejects early Review open and import when implementation identity is missing or conflicts', async () => {
  const worktree = path.join(temp, 'identity implementation');
  await git(['worktree', 'add', '-qb', 'identity-implementation', worktree]);
  await fs.mkdir(path.dirname(path.join(worktree, dir)), { recursive: true });
  await fs.rename(path.join(root, dir), path.join(worktree, dir));
  impl = worktree;
  await fs.writeFile(path.join(impl, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  const partial = await start();
  const identityFile = path.join(impl, dir, '.change-instance-id');
  const originalIdentity = await fs.readFile(identityFile, 'utf8');
  const detached = path.join(temp, 'identity review');
  await git(['worktree', 'add', '-q', '--detach', detached, partial]);
  for (const identity of [undefined, '33333333-3333-4333-8333-333333333333']) {
    if (identity === undefined) await fs.unlink(identityFile);
    else await fs.writeFile(identityFile, `${identity}\n`);
    await expect(assign(early, detached)).rejects.toThrow(/Implementation Change identity mismatch/);
    await fs.writeFile(identityFile, originalIdentity);
  }
  await expect(fs.stat(path.join(exchange, '1'))).rejects.toMatchObject({ code: 'ENOENT' });
  const assignment = await assign(early, detached);
  await opinion(assignment.assignmentId, { targets: earlyTargets });

  const qualityFile = path.join(impl, quality);
  const originalQuality = await fs.readFile(qualityFile);
  for (const identity of [undefined, '33333333-3333-4333-8333-333333333333']) {
    if (identity === undefined) await fs.unlink(identityFile);
    else await fs.writeFile(identityFile, `${identity}\n`);
    await expect(openAssignment(root, 'demo', assignment.assignmentId, 'review', false)).rejects.toThrow('Implementation Change identity mismatch');
    await expect(importOpinion(impl, path.join(impl, dir), 'review', assignment.assignmentId)).rejects.toThrow('Implementation Change identity mismatch');
    expect(await fs.readFile(qualityFile)).toEqual(originalQuality);
  }
  await fs.writeFile(identityFile, originalIdentity);

  expect((await query(open(assignment.assignmentId), root)).context).toMatchObject({ changeInstanceId: originalIdentity.trim() });
  await query(submit(assignment.assignmentId));
  expect((await status()).reviews).toMatchObject([{ assignmentId: assignment.assignmentId, reviewKind: 'early-partial' }]);
}, 30000);

it('leaves proposal name resolution to Review but requires a completed G for early Review', async () => {
  const commitId = await start(noGoals);
  const detached = path.join(temp, 'review');
  await git(['worktree', 'add', '-q', '--detach', detached, commitId]);
  await expect(assign(early, detached)).rejects.toThrow(/G1/);
  const request = { ...group, goals: ['未在提案中列出'] };
  expect((await assign(request)).context.assignment).toEqual(request);
});

it('imports groups out of order and preserves their associations on cross-commit assessment and retry', async () => {
  const first = await start(noGoals + pending);
  await assignViaPipe({ ...group, goals: ['统一判定'] });
  await assign({ ...group, goals: ['改进更新提示'] });
  expect((await status()).assignments.map((a: { status: string }) => a.status)).toEqual(['created', 'created']);
  const secondTargets = [{ ...targets[0], target: '改进更新提示' }];
  await opinion(2, { targets: secondTargets });
  await opinion(1, { targets: [{ ...targets[0], risk: ' ' }] });
  expect((await status()).assignments[0].status).toBe('delivered');
  await query(submit(2));
  const rejected = await run(submit(1));
  expect(rejected.exitCode).toBe(2);
  expect(JSON.parse(rejected.stdout).diagnostics).toContainEqual(expect.objectContaining({ path: 'targets.0.risk', fix: expect.any(String) }));
  await opinion(1, { targets });
  await query(submit(1));
  const working = await query(['status', '--change', 'demo']);
  expect(working).toMatchObject({ state: 'ready', requiredCorrections: { remaining: 1 }, quality: { reviews: [
    { assignmentId: 2, overall: false, commit: first, goals: ['改进更新提示'] },
    { assignmentId: 1, overall: false, commit: first, goals: ['统一判定'] },
  ] } });
  await fs.writeFile(path.join(impl, 'fix.ts'), 'fixed');
  const fixed = await commit('correct');
  const assessment: ReviewAssignment = { reviewKind: 'full', scope: 'overall', references: [1, 2] };
  await assign(assessment);
  expect((await query(open(3))).related).toMatchObject([{ context: { commit: first } }, { context: { commit: first } }]);
  await opinion(3, { overall });
  await query(submit(3));
  await git(['commit', '-qam', 'advance']);
  await opinion(1, { targets: [Object.fromEntries(Object.entries(targets[0]).reverse())] });
  const file = path.join(impl, quality);
  const original = await fs.readFile(file);
  await query(submit(1));
  await opinion(1, { targets: [{ ...targets[0], evidence: 'different' }] });
  expect((await run(submit(1))).stdout).toContain('ASSIGNMENT_CONFLICT');
  expect(await fs.readFile(file)).toEqual(original);
  await fs.rm(exchange, { recursive: true });
  const history = await status();
  expect(history.record.reviews).toMatchObject([{ opinion: { targets: secondTargets } }, { opinion: { targets } }, { context: { commit: fixed }, opinion: { overall } }]);
  expect(history.gaps).toHaveLength(3);
  expect((await assign({ reviewKind: 'reassessment', subject: 'retry', basis: 'Changed code' })).assignmentId).toBe(4);
  await opinion(4, { reassessment: { subject: 'retry', ...overall } });
  await query(submit(4));
}, 30000);

it('assigns from one again when the previous Change closed and its Exchange moved', async () => {
  await start();
  await fs.writeFile(path.join(impl, '.xirang', 'config.yaml'), 'extensions: []\n');
  await commit('no extensions');
  await assign(full);
  const first = await query(['archive', 'demo', '--abandon', '--yes']);
  const previous = path.join(path.dirname(exchange), 'archive', path.basename(first.archive), '1', 'context.json');
  const saved = await fs.readFile(previous);
  await commit('close first change');
  const created = await runCLI(['new', 'change', 'demo'], { cwd: impl, env: { XDG_CONFIG_HOME: temp } });
  expect(created.exitCode, created.stderr).toBe(0);
  await start();
  const fresh = await assignViaPipe(full);
  expect(fresh.assignmentId).toBe(1);
  expect((await query(open(1))).context).toEqual(fresh.context);
  expect((await status()).gaps).toEqual([]);
  await opinion(1, { targets, overall });
  await query(submit(1));
  expect((await status()).reviews).toMatchObject([{ assignmentId: 1, commit: fresh.context.commit }]);
  expect(await fs.readFile(previous)).toEqual(saved);
  expect(saved).not.toEqual(await fs.readFile(fresh.contextPath));
}, 20000);

it('reserves one namespace for concurrent Review and Opt and leaves interrupted numbers unused', async () => {
  await start();
  await expect(assignViaPipe({ reviewKind: 'full', scope: 'group', goals: [] })).rejects.toMatchObject({
    code: 2, stderr: '', stdout: expect.stringContaining('INVALID_INPUT'),
  });
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  const both = await Promise.all([assignViaPipe(full), assignViaPipe({ readOnly: false })]);
  for (const [index, role] of ['review', 'opt'].entries()) {
    const { assignmentId, contextPath, context } = both[index];
    expect(contextPath).toBe(path.join(exchange, String(assignmentId), 'context.json'));
    expect(JSON.parse(await fs.readFile(contextPath, 'utf8'))).toEqual(context);
    expect(context).toMatchObject({ assignmentId, role });
  }
  expect(both.map(a => a.assignmentId).sort()).toEqual([1, 2]);
  await fs.mkdir(path.join(exchange, '3'));
  expect((await assign(full)).assignmentId).toBe(4);
  expect((await status()).assignments).toHaveLength(3);
  await expect(openAssignment(root, 'demo', 3, 'review', false)).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(openAssignment(root, 'demo', both[0].assignmentId, 'opt', false)).rejects.toThrow('Assignment context mismatch');
}, 20000);

it('uses committed tasks, Formal and Delta Section identities instead of later working files', async () => {
  const committed = await start(Buffer.concat([Buffer.from(goal + pending), Buffer.from([255])]));
  const { record, baseline } = await activeRecord(impl, 'demo');
  const context = { role: 'review' as const, assignment: full, projectRoot: root, checkoutRoot: impl,
    baseline, change: 'demo', changeInstanceId: (await fs.readFile(path.join(impl, dir, '.change-instance-id'), 'utf8')).trim() };
  const checkAt = (commit: string) => checkCommittedTasks({ ...context, commit });
  const taskFile = path.join(impl, tasks);
  const delta = path.join(impl, dir, 'elements', 'cli.md');
  await fs.mkdir(path.dirname(delta));
  await fs.writeFile(delta, '---\nentity: element-declaration\nidentity: cli\nkind: capability\nparent: root\ntitle: CLI\ndefinition: CLI.\n---\n\n## ADDED Sections\n\n### Section: New rule\nCLI SHALL check the input.\n');
  await fs.rm(path.join(impl, dir, '.delta-noop'));
  await fs.writeFile(taskFile, goal.replace('Business Logic', 'Missing'));
  await expect(checkAt(committed)).rejects.toThrow('UTF-8');
  const missing = await commit('unknown reference');
  const combined = goal + goal.slice(9).replace('G1', 'G2').replace('Business Logic', 'New rule');
  await fs.writeFile(taskFile, combined);
  await expect(checkAt(missing)).rejects.toThrow('Missing');
  const valid = await commit('Formal and Delta references');
  await fs.rm(delta);
  await fs.rm(path.join(impl, '.xirang', 'model', 'elements', 'cli.md'));
  await fs.writeFile(taskFile, pending);
  await expect(checkAt(valid)).resolves.toBeUndefined();
  await git(['restore', '.']);
  await fs.writeFile(taskFile, goal + '  - [ ] hidden pending\n');
  await expect(checkAt(await commit('pending child'))).rejects.toThrow('pending subtask');
  await fs.writeFile(taskFile, goal.replace('[x]', '[-]').replace('Business Logic', 'Withdrawn') + '  - Skip: Cancelled.\n');
  await expect(checkAt(await commit('historical reference'))).resolves.toBeUndefined();
  await fs.writeFile(taskFile, pending);
  const corrections = await commit('only corrections');
  await fs.writeFile(path.join(impl, dir, '.xirang.yaml'), 'formation: implementation-first\n');
  await expect(checkAt(corrections)).rejects.toThrow('Goals');
  await expect(verify({ ...context, commit: corrections }, record, 'start')).rejects.toThrow('uncommitted');
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  await commit('legacy formation marker');
  await expect(assign(full)).rejects.toThrow(/Goals/);
  await fs.rm(taskFile);
  await commit('no tasks');
  await expect(assign(full)).rejects.toThrow(/tasks.md/);
  await fs.writeFile(taskFile, noGoals);
  const commitId = await commit('explicitly no implementation goals');
  const evidence = { path: 'actual.log', commit: commitId, description: 'Test output' };
  await expect(assign({ ...full, evidence: [evidence] })).rejects.toThrow(/evidence/);
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(path.join(exchange, 'actual.log'), 'real output');
  await expect(assign({ ...full, evidence: [{ ...evidence, commit: '0'.repeat(40) }] })).rejects.toMatchObject({ code: 'GIT_QUERY_FAILED' });
  await fs.writeFile(path.join(exchange, '..', 'outside.log'), 'real file outside this Change');
  await expect(assign({ ...full, evidence: [{ ...evidence, path: '../outside.log' }] })).rejects.toThrow(/evidence file inside.*outside.log/);
  expect((await fs.readdir(exchange)).sort()).toEqual(['.owner', 'actual.log']);
  const assigned = await assign({ ...full, evidence: [evidence], gaps: ['Hardware check'] });
  expect(assigned.context.assignment).toMatchObject({ evidence: [evidence], gaps: ['Hardware check'] });
  await opinion(1, { targets, overall });
  await query(submit(1));
  await assign(full);
  await git(['commit', '--allow-empty', '-qm', 'later']);
  await opinion(2, { targets, overall });
  expect((await run(submit(2))).stdout).toContain('HEAD changed');
}, 30000);

it('keeps Review history out of the Optimizer related-delivery context', async () => {
  await start();
  const review = await assign(full);
  await opinion(review.assignmentId, { targets, overall });
  await query(submit(review.assignmentId));
  expect(await query(['workspace', 'changed-files', 'demo'])).toContain('.xirang/changes/demo/.quality.json');

  const firstOpt = await assign({ readOnly: false });
  expect((await query(open(firstOpt.assignmentId, 'opt'))).related).toEqual([]);
  await opinion(firstOpt.assignmentId, { changes: [], verification: 'Inspected the current behavior', recommendation: 'Stop' });
  await query(submit(firstOpt.assignmentId, 'opt'));

  const secondOpt = await assign({ readOnly: true });
  const context = await query(open(secondOpt.assignmentId, 'opt'));
  expect(context.related).toHaveLength(1);
  expect(context.related[0].context).toMatchObject({ assignmentId: firstOpt.assignmentId, role: 'opt' });
}, 30000);

it('keeps unrelated branches and dirty work outside Opt imports, and records an empty improvement delivery', async () => {
  const startCommit = await start();
  const { assignmentId } = await assign({ readOnly: false });
  const read = open(assignmentId, 'opt');
  await git(['switch', '-qc', 'wrong']);
  await expect(openAssignment(root, 'demo', assignmentId, 'opt', true)).rejects.toThrow('recorded implementation branch');
  await git(['switch', '-q', 'demo']);
  const other = await git(['commit-tree', 'HEAD^{tree}', '-p', base, '-m', 'unrelated']);
  await git(['update-ref', 'HEAD', other]);
  expect((await run([...read, '--resume'])).stdout).toContain('GIT_ANCESTRY_CHECK_FAILED');
  await git(['update-ref', 'HEAD', startCommit]);
  const file = path.join(impl, 'unrelated');
  await fs.writeFile(file, 'keep');
  await expect(openAssignment(root, 'demo', assignmentId, 'opt', false)).rejects.toThrow(/uncommitted paths.*unrelated/);
  expect((await query([...read, '--resume'])).dirty).toContain('unrelated');
  await opinion(assignmentId, { changes: [], attempts: ['Reverted'], verification: 'Compared output', recommendation: 'Stop' });
  expect((await run(submit(assignmentId, 'opt'))).stdout).toContain('unrelated');
  expect(await fs.readFile(file, 'utf8')).toBe('keep');
  await fs.rm(file);
  await query(submit(assignmentId, 'opt'));
  expect((await status()).record.opt).toMatchObject({ disposition: 'delivered', opinions: [{
    context: { commit: startCommit, assignment: { readOnly: false } }, resultCommit: startCommit, opinion: { changes: [], attempts: ['Reverted'] },
  }] });
}, 15000);

it('resumes a single Opt across commits and dirty paths and binds each improvement to the original interval', async () => {
  const startCommit = await start();
  const opt = await assign({ readOnly: false, scope: 'helpers' });
  const original = await fs.readFile(opt.contextPath);
  const read = open(1, 'opt');
  const resume = [...read, '--resume'];
  await fs.writeFile(path.join(impl, 'A'), 'improve');
  const first = await commit('A');
  await fs.writeFile(path.join(impl, 'B'), 'staged');
  await git(['add', 'B']);
  await fs.appendFile(path.join(impl, 'carried.ts'), 'unstaged');
  await fs.writeFile(path.join(impl, 'D'), 'untracked');
  await expect(openAssignment(root, 'demo', 1, 'opt', false)).rejects.toThrow('HEAD changed');
  expect(await query(resume)).toMatchObject({ context: { assignmentId: 1, commit: startCommit }, head: first,
    dirty: expect.arrayContaining(['B', 'carried.ts', 'D']) });
  expect(await fs.readFile(opt.contextPath)).toEqual(original);
  const last = await commit('B');
  const change = { commit: first, improvement: 'reuse', files: ['A'], benefit: 'less work', impact: 'same output' };
  const result = { verification: 'Checked CLI', recommendation: 'retain' };
  for (const commits of [[first, first], [startCommit], [base]]) {
    await opinion(1, { ...result, changes: commits.map(commit => ({ ...change, commit })) });
    await expect(importOpinion(impl, path.join(impl, dir), 'opt', 1)).rejects.toMatchObject({
      code: commits[0] === base ? 'GIT_ANCESTRY_CHECK_FAILED' : 'INVALID_OPT_COMMIT',
    });
  }
  await opinion(1, { ...result, changes: [change, { ...change, commit: last, files: ['B'] }] });
  await expect(openAssignment(root, 'demo', 1, 'opt', true)).rejects.toThrow('already been delivered or imported');
  await query(submit(1, 'opt'));
  await fs.rm(opt.deliveryPath);
  await expect(openAssignment(root, 'demo', 1, 'opt', true)).rejects.toThrow('already been delivered or imported');
  await assign({ readOnly: true });
  expect((await query(open(2, 'opt'))).related).toHaveLength(1);
  await opinion(2, { opportunities: [], recommendation: 'Done' });
  await query(submit(2, 'opt'));
  expect(await run(['quality', 'opt', 'demo', '--not-performed', '--reason', 'None'])).toMatchObject({
    exitCode: 1, stderr: '', stdout: expect.stringContaining('OPT_ALREADY_DELIVERED'),
  });
  expect((await status()).opt.opinions).toMatchObject([{ baseCommit: startCommit, resultCommit: last }, { baseCommit: last, resultCommit: last }]);
  await assign({ readOnly: true });
  await git(['commit', '--allow-empty', '-qm', 'advance']);
  await expect(openAssignment(root, 'demo', 3, 'opt', true)).rejects.toThrow('HEAD changed');
  await query(submit(2, 'opt'));
  expect((await status()).opt.opinions[1].resultCommit).toBe(last);
}, 30000);

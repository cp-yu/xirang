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
const gitPath = (...parts: string[]) => path.join(...parts).split(path.sep).join('/');
const goal = '## Goals\n- [x] G1: Test\n  - Contract: \`cli\` / Section "Business Logic"\n  - Verify: Check test.\n';
const noGoals = '## Goals: none\n';
const pending = '## Required Corrections\n- [ ] R1: Check a live account\n';
const full = { reviewKind: 'full', scope: 'change' } as const;
const group = { reviewKind: 'full', scope: 'group' } as const;
const early = { reviewKind: 'early-partial' as const, goals: ['G1'] };
const targets = [{ target: '统一判定', completeness: 'Complete', correctness: 'Valid', coherence: 'Consistent', risk: 'Low', evidence: 'CLI', recommendation: 'Keep' }];
const earlyTargets = [{ ...targets[0], target: 'G1' }];
const overall = { conclusion: 'Evidence checked', recommendation: 'Retain' };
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
const assignArgs = (role: 'review' | 'opt') => ['quality', 'assign', 'demo', role, '--project-root', root];
const openArgs = (id: number) => ['quality', 'open', 'demo', '--project-root', root, '--assignment', String(id)];
const importArgs = (id: number) => ['quality', 'import', 'demo', '--assignment', String(id)];
const status = () => query(['quality', 'status', 'demo', '--history']);
const opinion = (id: number, value: unknown) => fs.writeFile(path.join(exchange, String(id), 'opinion.json'), JSON.stringify(value));
function assign(body: ReviewAssignment | OptContext['assignment'], cwd = impl) {
  return createAssignment(cwd, root, 'demo', 'readOnly' in body
    ? { role: 'opt', assignment: body } : { role: 'review', assignment: body });
}
async function assignViaPipe(body: object, cwd = impl) {
  const job = exec(process.execPath, [cli, ...assignArgs('readOnly' in body ? 'opt' : 'review'), '--json'], { cwd });
  job.child.stdin!.end(JSON.stringify(body));
  const { stdout, stderr } = await job;
  expect(stderr).toBe('');
  const response = JSON.parse(stdout);
  expect(response.success).toBe(true);
  return response.data;
}
const changedPaths = async (cwd = impl) => (await query(['quality', 'changed-files', 'demo'], cwd)).files.map((file: { path: string }) => file.path);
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
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'cli', sections: '## Contract\n\n### Section: Business Logic\nCLI SHALL work.' }] }));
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
  expect(JSON.parse(implicit.stdout).diagnostics).toMatchObject([{
    code: 'EXCHANGE_UNUSABLE', message: expect.not.stringContaining('--exchange-root'),
    suggestion: expect.stringContaining('--exchange-root'),
  }]);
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
  expect(current.assignments).toMatchObject([{ id: assignment.assignmentId, status: 'created' }]);
  expect(current.gaps).toEqual([]);
  const opened = await query(openArgs(assignment.assignmentId), root);
  expect(opened).toMatchObject({ operation: 'opened', assignmentId: assignment.assignmentId, checks: { identity: { changeInstanceId: instanceId } } });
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
  expect(await changedPaths()).toEqual(expect.arrayContaining(['carried.ts', 'later.ts', 'outside file']));
  await expect(assign(full)).rejects.toThrow(/outside file/);
  await expect(assign({ ...early, goals: ['G2'] }, detached)).rejects.toThrow(/G2/);
  const log = path.join(exchange, 'apply', 'result.log');
  await fs.mkdir(path.dirname(log));
  await fs.writeFile(log, 'evidence from the original checkout');
  const evidence = [path.relative(root, log), log].map(file => ({ path: file, commit: partial, description: 'Review log' }));
  const result = await assignViaPipe({ ...early, evidence }, detached);
  const resolved = evidence.map(item => ({ ...item, path: log }));
  expect(result.assignment).toEqual({ ...early, evidence: resolved });
  expect(result.paths.context).toBe(path.join(exchange, '1', 'context.json'));
  const opened = await query(openArgs(1), detached);
  expect(opened).toMatchObject({ commit: partial, assignment: { ...early, evidence: resolved }, checks: {
    checkout: { root: detached }, baseline: { checkoutRoot: impl },
  } });
  expect(await fs.readFile(opened.assignment.evidence[0].path, 'utf8')).toBe('evidence from the original checkout');
  expect(JSON.parse(await fs.readFile(result.paths.context, 'utf8')).assignment.evidence).toEqual(evidence);
  const text = await runCLI(openArgs(1), { cwd: root });
  expect(text.exitCode, text.stderr).toBe(0);
  expect(text.stdout).toContain(log);
  expect(text.stdout).not.toContain('related:');
  await opinion(1, { targets: earlyTargets });
  await fs.unlink(path.join(impl, 'outside file'));
  const before = await fs.readFile(path.join(impl, quality));
  await git(['switch', '-qc', 'other']);
  for (const cwd of [impl, detached]) {
    await expect(importOpinion(cwd, path.join(cwd, dir), 1)).rejects.toThrow('recorded implementation branch and checkout');
  }
  await git(['switch', '-q', 'implementation']);
  await fs.appendFile(path.join(detached, quality), '\n');
  expect((await run(importArgs(1))).stdout).toContain('.quality.json');
  await git(['restore', quality], detached);
  await git(['switch', '--detach', head], detached);
  expect((await run(importArgs(1))).stdout).toContain('CHECKOUT_HEAD_CHANGED');
  expect(await fs.readFile(path.join(impl, quality))).toEqual(before);
  await git(['switch', '--detach', partial], detached);
  await query(importArgs(1));
  await git(['worktree', 'remove', detached]);
  await query(importArgs(1));
  const imported = await status();
  expect(imported.review.latest).toMatchObject({ commit: partial, kind: 'early-partial' });
  expect(imported.history.reviews[0].context.assignment.evidence).toEqual(evidence);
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
  for (const identity of [undefined, '33333333-3333-4333-8333-333333333333', 'malformed']) {
    if (identity === undefined) await fs.unlink(identityFile);
    else await fs.writeFile(identityFile, `${identity}\n`);
    await expect(assign(early, detached)).rejects.toMatchObject({ code: identity === undefined ? 'CHANGE_IDENTITY_MISSING' : 'CHANGE_IDENTITY_MISMATCH' });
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
    const code = identity === undefined ? 'CHANGE_IDENTITY_MISSING' : 'CHANGE_IDENTITY_MISMATCH';
    await expect(openAssignment(root, 'demo', assignment.assignmentId, false)).rejects.toMatchObject({ code });
    await expect(importOpinion(impl, path.join(impl, dir), assignment.assignmentId)).rejects.toMatchObject({ code });
    expect(await fs.readFile(qualityFile)).toEqual(originalQuality);
  }
  await fs.writeFile(identityFile, originalIdentity);

  expect(await query(openArgs(assignment.assignmentId), root)).toMatchObject({ checks: { identity: { changeInstanceId: originalIdentity.trim() } } });
  await query(importArgs(assignment.assignmentId));
  expect((await status()).review.latest).toMatchObject({ id: assignment.assignmentId, kind: 'early-partial' });
}, 30000);

it('leaves proposal name resolution to Review but requires a completed G for early Review', async () => {
  const commitId = await start(noGoals);
  const detached = path.join(temp, 'review');
  await git(['worktree', 'add', '-q', '--detach', detached, commitId]);
  await expect(assign(early, detached)).rejects.toThrow(/G1/);
  const request = { ...group, goals: ['未在提案中列出'] };
  expect((await assign(request)).context.assignment).toEqual(request);
});

it('rejects old or mixed Review context and delivery fields without changing history', async () => {
  await start();
  const assignment = { reviewKind: 'follow-up', subject: 'retry', basis: 'Changed code' } as const;
  const { paths } = await assignViaPipe(assignment);
  const file = path.join(impl, quality);
  const original = await fs.readFile(file);
  const current = await fs.readFile(paths.context, 'utf8');
  const followUp = { subject: assignment.subject, ...overall };
  await opinion(1, { followUp });
  for (const invalid of [{ ...assignment, reviewKind: 'reassessment' }, { ...assignment, reassessment: true }]) {
    const bad = JSON.stringify({ ...JSON.parse(current), assignment: invalid });
    await fs.writeFile(paths.context, bad);
    expect((await run(openArgs(1))).exitCode).not.toBe(0);
    expect((await run(importArgs(1))).exitCode).not.toBe(0);
    expect(await fs.readFile(paths.context, 'utf8')).toBe(bad);
    expect(await fs.readFile(file)).toEqual(original);
  }
  await fs.writeFile(paths.context, current);
  const legacy = { reassessment: { subject: 'retry', assessment: 'old', recommendation: 'Keep' } };
  for (const invalid of [legacy, { ...legacy, followUp }, { followUp: { ...followUp, assessment: 'old' } }]) {
    await opinion(1, invalid);
    expect((await run(importArgs(1))).exitCode).not.toBe(0);
    expect(await fs.readFile(paths.delivery, 'utf8')).toBe(JSON.stringify(invalid));
    expect(await fs.readFile(file)).toEqual(original);
  }
  await opinion(1, { followUp });
  await query(importArgs(1));
  await query(importArgs(1));
  await fs.unlink(paths.delivery);
  expect((await status()).history.reviews).toMatchObject([{ context: { assignment }, opinion: { followUp } }]);
});

it('imports groups out of order and preserves their associations on cross-commit Overall Review and retry', async () => {
  const first = await start(noGoals + pending);
  await assignViaPipe({ ...group, goals: ['统一判定'] });
  await assign({ ...group, goals: ['改进更新提示'] });
  expect((await status()).assignments.map((a: { status: string }) => a.status)).toEqual(['created', 'created']);
  expect((await status()).outstanding).toEqual([1, 2]);
  const secondTargets = [{ ...targets[0], target: '改进更新提示' }];
  await opinion(2, { targets: secondTargets });
  await fs.writeFile(path.join(exchange, '1', 'opinion.json'), '{invalid');
  expect((await status()).gaps).toMatchObject([{ code: 'DELIVERY_INVALID', assignmentId: 1 }]);
  await opinion(1, { targets: [{ ...targets[0], risk: ' ' }] });
  expect(await status()).toMatchObject({
    assignments: [{ id: 1, status: 'delivered' }, { id: 2, status: 'delivered' }],
    gaps: [{ code: 'DELIVERY_INVALID', assignmentId: 1 }],
  });
  await query(importArgs(2));
  const rejected = await run(importArgs(1));
  expect(rejected.exitCode).toBe(2);
  expect(JSON.parse(rejected.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: { kind: 'input', ref: 'targets.0.risk' }, suggestion: expect.any(String) }));
  await opinion(1, { targets });
  await query(importArgs(1));
  expect(await query(['quality', 'status', 'demo'])).toMatchObject({
    review: { full: 'absent', latest: { id: 1, commit: first, scope: 'group' } },
    assignments: [
      { id: 1, goals: ['统一判定'], status: 'imported' },
      { id: 2, goals: ['改进更新提示'], status: 'imported' },
    ],
    outstanding: [], gaps: [],
  });
  expect(await fs.readFile(path.join(impl, tasks), 'utf8')).toBe(noGoals + pending);
  await fs.writeFile(path.join(impl, 'fix.ts'), 'fixed');
  const fixed = await commit('correct');
  const overallReview: ReviewAssignment = { reviewKind: 'full', scope: 'overall', references: [1, 2] };
  await expect(assign({ ...overallReview, references: [1, 99] })).rejects.toMatchObject({ code: 'REVIEW_REFERENCE_UNKNOWN' });
  const created = await assignViaPipe(overallReview);
  expect(created).not.toHaveProperty('related');
  for (const invalid of [{ assessment: 'Legacy', recommendation: 'Keep' }, { ...overall, assessment: 'Legacy' }]) {
    await opinion(3, { overall: invalid });
    expect((await run(importArgs(3))).exitCode).not.toBe(0);
  }
  const opened = await query(openArgs(3));
  expect(opened).not.toHaveProperty('related');
  expect(opened.assignment).toEqual(overallReview);
  expect((await status()).history.reviews).toMatchObject([
    { context: { assignmentId: 2, commit: first }, opinion: { targets: secondTargets } },
    { context: { assignmentId: 1, commit: first }, opinion: { targets } },
  ]);
  await opinion(3, { overall });
  await query(importArgs(3));
  await git(['commit', '-qam', 'advance']);
  await opinion(1, { targets: [Object.fromEntries(Object.entries(targets[0]).reverse())] });
  const file = path.join(impl, quality);
  const original = await fs.readFile(file);
  await query(importArgs(1));
  await opinion(1, { targets: [{ ...targets[0], evidence: 'different' }] });
  expect((await run(importArgs(1))).stdout).toContain('ASSIGNMENT_CONFLICT');
  expect(await fs.readFile(file)).toEqual(original);
  await fs.rm(exchange, { recursive: true });
  const history = await status();
  expect(history.review).toMatchObject({ full: 'imported', latest: { id: 3, scope: 'overall', commit: fixed } });
  expect(history.history.reviews).toMatchObject([{ opinion: { targets: secondTargets } }, { opinion: { targets } }, { context: { commit: fixed }, opinion: { overall } }]);
  expect(history.gaps.map((gap: { code: string }) => gap.code)).toEqual(['ASSIGNMENT_DIRECTORY_MISSING', 'ASSIGNMENT_DIRECTORY_MISSING', 'ASSIGNMENT_DIRECTORY_MISSING']);
  expect((await assign({ reviewKind: 'follow-up', subject: 'retry', basis: 'Changed code' })).assignmentId).toBe(4);
  await opinion(4, { followUp: { subject: 'retry', ...overall } });
  await query(importArgs(4));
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
  expect(await query(openArgs(1))).toEqual({ ...fresh, operation: 'opened' });
  expect((await status()).gaps).toEqual([]);
  await opinion(1, { targets, overall });
  await query(importArgs(1));
  expect((await status()).review.latest).toMatchObject({ id: 1, commit: fresh.commit });
  expect(await fs.readFile(previous)).toEqual(saved);
  expect(saved).not.toEqual(await fs.readFile(fresh.paths.context));
}, 20000);

it('reserves one namespace for concurrent Review and Opt and leaves interrupted numbers unused', async () => {
  await start();
  await expect(assignViaPipe({ reviewKind: 'full', scope: 'group', goals: [] })).rejects.toMatchObject({
    code: 2, stderr: '', stdout: expect.stringContaining('INPUT_INVALID'),
  });
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  const both = await Promise.all([assignViaPipe(full), assignViaPipe({ readOnly: false })]);
  for (const [index, role] of ['review', 'opt'].entries()) {
    const { assignmentId, paths, assignment, commit } = both[index];
    expect(paths.context).toBe(path.join(exchange, String(assignmentId), 'context.json'));
    expect(paths.delivery).toBe(path.join(exchange, String(assignmentId), 'opinion.json'));
    expect(JSON.parse(await fs.readFile(paths.context, 'utf8'))).toMatchObject({ assignmentId, role, assignment, commit });
    expect(both[index]).toMatchObject({ operation: 'created', role });
  }
  expect(both.map(a => a.assignmentId).sort()).toEqual([1, 2]);
  await fs.mkdir(path.join(exchange, '3'));
  expect((await assign(full)).assignmentId).toBe(4);
  expect((await status()).assignments).toHaveLength(3);
  await expect(openAssignment(root, 'demo', 3, false)).rejects.toMatchObject({ code: 'ASSIGNMENT_UNKNOWN' });
  await expect(openAssignment(root, 'demo', both[0].assignmentId, false)).resolves.toMatchObject({ context: { role: both[0].role } });
}, 20000);

it('uses committed tasks, current Semantic Model and Delta Section identities instead of later working files', async () => {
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
  const valid = await commit('current Semantic Model and Delta references');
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
  expect((await assign(full)).context.commit).toBe(commitId);
  await git(['commit', '--allow-empty', '-qm', 'later']);
  await opinion(1, { targets, overall });
  expect((await run(importArgs(1))).stdout).toContain('CHECKOUT_HEAD_CHANGED');
}, 30000);

it('validates project-relative evidence on creation, open and first import without changing the registration', async () => {
  const commitId = await start(noGoals);
  const log = path.join(exchange, 'actual.log');
  const evidence = { path: gitPath(path.relative(root, log)), commit: commitId, description: 'Test output' };
  await expect(assign({ ...full, evidence: [evidence] })).rejects.toMatchObject({ code: 'EVIDENCE_INVALID' });
  await fs.mkdir(exchange, { recursive: true });
  await fs.writeFile(log, 'real output');
  const blob = await git(['rev-parse', `HEAD:${gitPath(tasks)}`]);
  for (const invalid of ['0'.repeat(40), blob]) {
    await expect(assign({ ...full, evidence: [evidence, { ...evidence, commit: invalid }] }))
      .rejects.toMatchObject({ code: 'EVIDENCE_INVALID', message: expect.stringContaining(invalid) });
  }
  const outside = path.join(exchange, '..', 'outside.log');
  await fs.writeFile(outside, 'real file outside this Change');
  const traversal = [path.dirname(evidence.path), '..', 'outside.log'].join(path.sep);
  for (const file of ['actual.log', traversal, path.join(log, 'part.txt'), `${log}\0part`]) {
    await expect(assign({ ...full, evidence: [{ ...evidence, path: file }] })).rejects.toMatchObject({
      code: 'EVIDENCE_INVALID', message: expect.stringContaining(file.replace('\0', '\\u0000')),
    });
  }
  expect((await fs.readdir(exchange)).sort()).toEqual(['.owner', 'actual.log']);
  const assigned = await assign({ ...full, evidence: [evidence], gaps: ['Hardware check'] });
  expect(assigned.context.assignment).toMatchObject({ evidence: [evidence], gaps: ['Hardware check'] });
  await opinion(1, { targets, overall });
  await fs.unlink(log);
  expect(await failure(openArgs(1))).toMatchObject([{ code: 'EVIDENCE_INVALID' }]);
  expect(await failure(importArgs(1))).toMatchObject([{ code: 'EVIDENCE_INVALID' }]);
  expect((await status()).history.reviews).toEqual([]);
  await fs.writeFile(log, 'real output');
  await query(importArgs(1));
  await fs.unlink(log);
  await query(importArgs(1));
  expect((await status()).history.reviews[0].context.assignment.evidence).toEqual([evidence]);
});

it('rejects evidence that escapes through a linked directory and never retries old Exchange-relative paths', async () => {
  const commit = await start();
  const file = path.join(exchange, 'result.log');
  await fs.writeFile(file, 'inside');
  const outside = path.join(temp, 'outside');
  await fs.mkdir(outside);
  await fs.writeFile(path.join(outside, 'result.log'), 'outside');
  const link = path.join(exchange, 'linked');
  await fs.symlink(outside, link, 'junction');
  const item = { path: path.join(link, 'result.log'), commit, description: 'Run output' };
  await expect(assign({ ...full, evidence: [item] })).rejects.toMatchObject({ code: 'EVIDENCE_INVALID' });

  const { context, contextPath, assignmentId } = await assign({ ...full, evidence: [{ ...item, path: file }] });
  await opinion(assignmentId, { targets, overall });
  for (const invalid of ['result.log', path.join(file, 'part.txt'), `${file}\0part`]) {
    const saved = JSON.stringify({ ...context, assignment: { ...full, evidence: [{ ...item, path: invalid }] } });
    await fs.writeFile(contextPath, saved);
    expect(await failure(openArgs(assignmentId))).toMatchObject([{ code: 'EVIDENCE_INVALID' }]);
    expect(await failure(importArgs(assignmentId))).toMatchObject([{ code: 'EVIDENCE_INVALID' }]);
    expect(await fs.readFile(contextPath, 'utf8')).toBe(saved);
  }
  expect((await status()).history.reviews).toEqual([]);
});

it('keeps Review history out of the Optimizer related-delivery context', async () => {
  await start();
  const review = await assign(full);
  await opinion(review.assignmentId, { targets, overall });
  expect(await run(importArgs(review.assignmentId))).toMatchObject({ exitCode: 0, stdout: '{"success":true}\n', stderr: '' });
  expect(await query(['quality', 'changed-files', 'demo'])).toMatchObject({ files: expect.arrayContaining([
    expect.objectContaining({ path: gitPath(quality), category: 'change' })]) });

  await expect(assign({ ...full, scope: 'overall', references: [review.assignmentId] })).rejects.toMatchObject({ code: 'REVIEW_REFERENCE_REQUIRED' });
  const firstOpt = await assignViaPipe({ readOnly: false });
  expect(firstOpt.related).toEqual([]);
  expect((await query(openArgs(firstOpt.assignmentId))).related).toEqual([]);
  await opinion(firstOpt.assignmentId, { changes: [], verification: 'Inspected the current behavior', recommendation: 'Stop' });
  expect(await runCLI(importArgs(firstOpt.assignmentId), { cwd: impl })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });

  const secondOpt = await assign({ readOnly: true });
  const context = await query(openArgs(secondOpt.assignmentId));
  expect(context.related).toHaveLength(1);
  expect(context.related[0].context).toMatchObject({ assignmentId: firstOpt.assignmentId, role: 'opt' });
}, 30000);

it('keeps unrelated branches and dirty work outside Opt imports, and records an empty improvement delivery', async () => {
  const startCommit = await start();
  const { assignmentId } = await assign({ readOnly: false });
  const read = openArgs(assignmentId);
  await git(['switch', '-qc', 'wrong']);
  await expect(openAssignment(root, 'demo', assignmentId, true)).rejects.toThrow('recorded implementation branch');
  await git(['switch', '-q', 'demo']);
  const other = await git(['commit-tree', 'HEAD^{tree}', '-p', base, '-m', 'unrelated']);
  await git(['update-ref', 'HEAD', other]);
  expect((await run([...read, '--resume'])).stdout).toContain('GIT_ANCESTRY_CHECK_FAILED');
  await git(['update-ref', 'HEAD', startCommit]);
  const file = path.join(impl, 'unrelated');
  await fs.writeFile(file, 'keep');
  await expect(openAssignment(root, 'demo', assignmentId, false)).rejects.toThrow(/uncommitted paths.*unrelated/);
  expect((await query([...read, '--resume'])).checks.checkout).toMatchObject({ status: 'dirty-allowed', paths: expect.arrayContaining(['unrelated']) });
  await opinion(assignmentId, { changes: [], attempts: ['Reverted'], verification: 'Compared output', recommendation: 'Stop' });
  expect((await run(importArgs(assignmentId))).stdout).toContain('unrelated');
  expect(await fs.readFile(file, 'utf8')).toBe('keep');
  await fs.rm(file);
  await query(importArgs(assignmentId));
  expect((await status()).history.opt).toMatchObject({ disposition: 'delivered', opinions: [{
    context: { commit: startCommit, assignment: { readOnly: false } }, resultCommit: startCommit, opinion: { changes: [], attempts: ['Reverted'] },
  }] });
}, 15000);

it('resumes a single Opt across commits and dirty paths and binds each improvement to the original interval', async () => {
  const startCommit = await start();
  const opt = await assign({ readOnly: false, scope: 'helpers' });
  const original = await fs.readFile(opt.contextPath);
  const read = openArgs(1);
  const resume = [...read, '--resume'];
  await fs.writeFile(path.join(impl, 'A'), 'improve');
  const first = await commit('A');
  await fs.writeFile(path.join(impl, 'B'), 'staged');
  await git(['add', 'B']);
  await fs.appendFile(path.join(impl, 'carried.ts'), 'unstaged');
  await fs.writeFile(path.join(impl, 'D'), 'untracked');
  await expect(openAssignment(root, 'demo', 1, false)).rejects.toMatchObject({ code: 'CHECKOUT_HEAD_CHANGED' });
  expect(await query(resume)).toMatchObject({ operation: 'resumed', assignmentId: 1, commit: startCommit, checks: {
    head: { status: 'advanced', expected: startCommit, actual: first },
    checkout: { status: 'dirty-allowed', paths: expect.arrayContaining(['B', 'carried.ts', 'D']) },
  } });
  expect(await fs.readFile(opt.contextPath)).toEqual(original);
  const last = await commit('B');
  const change = { commit: first, improvement: 'reuse', files: ['A'], benefit: 'less work', impact: 'same output' };
  const result = { verification: 'Checked CLI', recommendation: 'retain' };
  for (const commits of [[first, first], [startCommit], [base]]) {
    await opinion(1, { ...result, changes: commits.map(commit => ({ ...change, commit })) });
    await expect(importOpinion(impl, path.join(impl, dir), 1)).rejects.toMatchObject({
      code: commits[0] === base ? 'GIT_ANCESTRY_CHECK_FAILED' : 'OPT_COMMIT_INVALID',
    });
  }
  await opinion(1, { ...result, changes: [change, { ...change, commit: last, files: ['B'] }] });
  await expect(openAssignment(root, 'demo', 1, true)).rejects.toThrow('already been delivered or imported');
  await query(importArgs(1));
  await fs.rm(opt.deliveryPath);
  await expect(openAssignment(root, 'demo', 1, true)).rejects.toThrow('already been delivered or imported');
  await assign({ readOnly: true });
  expect((await query(openArgs(2))).related).toHaveLength(1);
  await opinion(2, { opportunities: [], recommendation: 'Done' });
  await query(importArgs(2));
  expect(await run(['quality', 'skip-opt', 'demo', '--reason', 'None'])).toMatchObject({
    exitCode: 1, stderr: '', stdout: expect.stringContaining('OPT_ALREADY_DELIVERED'),
  });
  expect(await status()).toMatchObject({ opt: { status: 'delivered' }, assignments: [
    { id: 1, commit: startCommit, resultCommit: last, status: 'imported' },
    { id: 2, commit: last, resultCommit: last, status: 'imported' },
  ] });
  await assign({ readOnly: true });
  await git(['commit', '--allow-empty', '-qm', 'advance']);
  await expect(openAssignment(root, 'demo', 3, true)).rejects.toMatchObject({ code: 'CHECKOUT_HEAD_CHANGED' });
  await query(importArgs(2));
  expect((await status()).assignments[1].resultCommit).toBe(last);
}, 30000);

const failure = async (args: string[], cwd = impl) => {
  const result = await run(args, cwd);
  expect(result.exitCode, result.stderr).toBe(1);
  expect(result.stderr).toBe('');
  const body = JSON.parse(result.stdout);
  expect(body.success).toBe(false);
  expect(body.data).toBeUndefined();
  return body.diagnostics as { code: string; scope?: { ref: string }; message: string }[];
};
const treeState = async () => ({ quality: await fs.readFile(path.join(impl, quality)).catch(() => null), exchange: await fs.readdir(exchange).catch(() => null) });

it('reports a missing baseline as a normal status and refuses to create or list anything without it', async () => {
  const identityFile = path.join(impl, dir, '.change-instance-id');
  for (const withIdentity of [true, false]) {
    if (!withIdentity) await fs.unlink(identityFile);
    expect(await query(['quality', 'status', 'demo', '--history'])).toEqual({
      change: 'demo', record: 'absent', baseline: { status: 'missing', next: 'xirang quality baseline demo' },
      review: { full: 'absent' }, opt: { status: 'absent' }, assignments: [], outstanding: [], gaps: [],
    });
    for (const [args, code] of [[assignArgs('review'), 'BASELINE_MISSING'], [['quality', 'changed-files', 'demo'], 'BASELINE_MISSING'],
      [openArgs(1), 'EXCHANGE_MISSING']] as const) {
      const job = exec(process.execPath, [cli, ...args, '--json'], { cwd: impl });
      job.child.stdin!.end(JSON.stringify(full));
      const result = await job.catch((error: { stdout: string }) => error);
      const body = JSON.parse((result as { stdout: string }).stdout);
      expect(body.diagnostics.map((item: { code: string }) => item.code)).toEqual([code]);
      if (code === 'BASELINE_MISSING') expect(body.diagnostics[0].suggestion).toContain('xirang quality baseline');
    }
    await expect(fs.stat(path.join(impl, quality))).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.stat(path.join(root, '.xirang', 'exchange'))).rejects.toMatchObject({ code: 'ENOENT' });
  }
});

it('rejects missing or malformed stdin for quality assign without publishing an assignment', async () => {
  await start();
  const before = await treeState();
  for (const input of ['', '{invalid', '{} {}', Buffer.from([0xff])]) {
    const job = exec(process.execPath, [cli, ...assignArgs('review'), '--json'], { cwd: impl });
    job.child.stdin!.end(input);
    const result = await job.catch((error: { code: number; stdout: string; stderr: string }) => error);
    expect(result).toMatchObject({ code: 2, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'INPUT_INVALID' }] });
  }
  expect(await treeState()).toEqual(before);
});

it('reports a missing Change identity after the baseline without creating an assignment', async () => {
  await start();
  const identityFile = path.join(impl, dir, '.change-instance-id');
  const identity = await fs.readFile(identityFile);
  await fs.unlink(identityFile);
  const before = await treeState();
  const job = exec(process.execPath, [cli, ...assignArgs('review'), '--json'], { cwd: impl });
  job.child.stdin!.end(JSON.stringify(full));
  const body = JSON.parse(await job.catch((error: { stdout: string }) => error.stdout) as string);
  expect(body.diagnostics.map((item: { code: string }) => item.code)).toEqual(['CHANGE_IDENTITY_MISSING']);
  expect((await status()).gaps).toEqual([expect.objectContaining({ code: 'CHANGE_IDENTITY_MISSING' })]);
  expect(await treeState()).toEqual(before);
  await fs.writeFile(identityFile, identity);
});

it('keeps Quality status facts and requested history visible in both output modes', async () => {
  const head = await start();
  const assignment = await assign(full);
  await opinion(assignment.assignmentId, { targets, overall });
  await query(importArgs(assignment.assignmentId));
  const groupGoal = '改进更新提示';
  const next = await assign({ ...group, goals: [groupGoal] });
  await fs.rm(assignment.location, { recursive: true });

  const args = ['quality', 'status', 'demo'];
  const summary = await query(args);
  expect(summary).toMatchObject({
    review: { full: 'imported', latest: { id: assignment.assignmentId, scope: 'change', commit: head } },
    assignments: [{ id: assignment.assignmentId, status: 'imported' }, { id: next.assignmentId, status: 'created' }],
    outstanding: [next.assignmentId],
    gaps: [{ code: 'ASSIGNMENT_DIRECTORY_MISSING', assignmentId: assignment.assignmentId }],
  });
  expect(summary).not.toHaveProperty('history');
  expect(summary).not.toHaveProperty('reviews');
  expect(summary.assignments[0]).not.toHaveProperty('overall');
  const text = await runCLI(args, { cwd: impl });
  expect(text.exitCode, text.stderr).toBe(0);
  for (const fact of [head, summary.gaps[0].code, groupGoal]) expect(text.stdout).toContain(fact);
  expect(text.stdout).not.toContain(overall.conclusion);

  const { history, ...sameSummary } = await status();
  expect(sameSummary).toEqual(summary);
  expect(history.reviews[0].opinion.overall).toEqual(overall);
  const withHistory = await runCLI([...args, '--history'], { cwd: impl });
  expect(withHistory.exitCode, withHistory.stderr).toBe(0);
  expect(withHistory.stdout.startsWith(text.stdout)).toBe(true);
  expect(withHistory.stdout).toContain(overall.conclusion);
});

it('separates failures to open an assignment by code and leaves the Quality record and Exchange untouched', async () => {
  await start();
  const review = await assign(full);
  await assign({ readOnly: false });
  await fs.mkdir(path.join(exchange, '9'));
  const brokenContext = path.join(exchange, '10', 'context.json');
  await fs.mkdir(path.dirname(brokenContext));
  await fs.writeFile(brokenContext, 'not JSON');
  const before = await treeState();
  const codes = async (args: string[], cwd = root) => (await failure(args, cwd)).map(item => item.code);

  expect(await codes(openArgs(7))).toEqual(['ASSIGNMENT_UNKNOWN']);
  expect(await codes(openArgs(9))).toEqual(['ASSIGNMENT_UNKNOWN']);
  expect(await codes(openArgs(10))).toEqual(['ASSIGNMENT_CONTEXT_INVALID']);
  expect(await fs.readFile(brokenContext, 'utf8')).toBe('not JSON');
  expect(await codes([...openArgs(review.assignmentId), '--resume'])).toEqual(['ASSIGNMENT_CONTEXT_MISMATCH']);
  const saved = await fs.readFile(review.contextPath, 'utf8');
  for (const [changes, code] of [
    [{ role: 'opt' }, 'ASSIGNMENT_CONTEXT_INVALID'],
    [{ changeInstanceId: '33333333-3333-4333-8333-333333333333' }, 'ASSIGNMENT_CONTEXT_MISMATCH'],
  ] as const) {
    const invalid = JSON.stringify({ ...review.context, ...changes });
    await fs.writeFile(review.contextPath, invalid);
    expect(await codes(openArgs(review.assignmentId))).toEqual([code]);
    expect(await codes(importArgs(review.assignmentId), impl)).toEqual([code]);
    expect(await fs.readFile(review.contextPath, 'utf8')).toBe(invalid);
  }
  await fs.writeFile(review.contextPath, saved);

  await fs.writeFile(path.join(impl, 'untracked.ts'), 'work');
  const dirty = await failure(openArgs(1));
  expect(dirty.map(item => item.code)).toEqual(['CHECKOUT_DIRTY']);
  expect(dirty[0].scope?.ref).toBe('untracked.ts');
  await fs.rm(path.join(impl, 'untracked.ts'));

  await git(['switch', '-qc', 'elsewhere']);
  expect(await codes(openArgs(1))).toEqual(['CHECKOUT_MISMATCH']);
  await git(['switch', '-q', 'demo']);

  const head = await git(['rev-parse', 'HEAD']);
  await git(['commit', '--allow-empty', '-qm', 'advance']);
  expect(await codes(openArgs(1))).toEqual(['CHECKOUT_HEAD_CHANGED']);
  expect(await failure(openArgs(1))).toEqual([expect.objectContaining({ expected: head, actual: await git(['rev-parse', 'HEAD']) })]);
  await git(['reset', '-q', '--hard', head]);

  expect(await treeState()).toEqual(before);
  await fs.rm(exchange, { recursive: true });
  expect(await codes(openArgs(1))).toEqual(['EXCHANGE_MISSING']);
  expect(await treeState()).toEqual({ quality: before.quality, exchange: null });
});

it('names the unresolved Contract reference of the committed tasks when delegation is refused', async () => {
  await start(goal.replace('Business Logic', 'Missing'));
  const job = exec(process.execPath, [cli, ...assignArgs('review'), '--json'], { cwd: impl });
  job.child.stdin!.end(JSON.stringify(full));
  const body = JSON.parse(await job.catch((error: { stdout: string }) => error.stdout) as string);
  expect(body.success).toBe(false);
  expect(body.diagnostics).toEqual([expect.objectContaining({ code: 'TASKS_CONTRACT_UNRESOLVED', scope: expect.objectContaining({ file: tasks, line: 3 }) })]);
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
});

it.each([
  [{ reviewKind: 'full', scope: 'bogus' }, 'scope', ['change', 'group', 'overall']],
  [{ reviewKind: 'bogus' }, 'reviewKind', ['full', 'early-partial', 'follow-up']],
] as const)('lists every allowed Review discriminator for assignment %j', async (input, field, allowed) => {
  await start();
  const before = await fs.readFile(path.join(impl, quality));
  const job = exec(process.execPath, [cli, ...assignArgs('review'), '--json'], { cwd: impl });
  job.child.stdin!.end(JSON.stringify(input));
  const rejected = await job.then(() => undefined, (error: { code: number; stdout: string; stderr: string }) => error);
  expect(rejected).toMatchObject({ code: 2, stderr: '' });
  expect(JSON.parse(rejected!.stdout)).toMatchObject({ success: false, diagnostics: [{
    code: 'INPUT_INVALID', scope: { kind: 'input', ref: field },
    message: `Invalid value \`bogus\` for field \`${field}\`; expected one of ${allowed.map(value => `\`${value}\``).join(', ')}.`,
  }] });
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  await expect(fs.readFile(path.join(impl, quality))).resolves.toEqual(before);
});

it('rejects --resume when creating and leaves resumable Opt assignments readable only by their own id', async () => {
  await start();
  const rejected = await run([...assignArgs('opt'), '--resume']);
  expect(rejected.exitCode).not.toBe(0);
  expect(JSON.parse(rejected.stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  const created = await assignViaPipe({ readOnly: false });
  const another = await assignViaPipe({ readOnly: false });
  expect([created.assignmentId, another.assignmentId]).toEqual([1, 2]);
  expect(created.operation).toBe('created');
  expect(Object.keys(another).sort()).toEqual(['operation', 'assignmentId', 'role', 'assignment', 'commit', 'paths', 'checks', 'related'].sort());
  expect(another).toMatchObject({ operation: 'created', checks: { head: { status: 'matches' }, checkout: { root: impl, status: 'clean', paths: [] } } });
  const saved = await fs.readFile(another.paths.context);
  expect(await query(openArgs(2))).toEqual({ ...another, operation: 'opened' });
  const resume = [...openArgs(2), '--resume'];
  expect(await query(resume)).toEqual({ ...another, operation: 'resumed' });
  const text = await runCLI(resume, { cwd: impl });
  expect(text.exitCode, text.stderr).toBe(0);
  for (const fact of [another.commit, another.paths.context, another.paths.delivery, another.checks.baseline.baseCommit, another.checks.identity.changeInstanceId]) {
    expect(text.stdout).toContain(fact);
  }
  expect(await fs.readFile(another.paths.context)).toEqual(saved);
});

it('refuses to report changes or create an assignment with an unresolvable baseline', async () => {
  await start();
  const file = path.join(impl, quality);
  const record = JSON.parse(await fs.readFile(file, 'utf8'));
  record.baseline.baseCommit = '0'.repeat(40);
  const damaged = JSON.stringify(record);
  await fs.writeFile(file, damaged);

  const errors = await failure(['quality', 'changed-files', 'demo']);
  expect(errors.map(({ code }) => code)).toEqual(['BASELINE_COMMIT_UNRESOLVED']);
  await expect(assign(full)).rejects.toMatchObject({ code: 'BASELINE_COMMIT_UNRESOLVED' });
  expect(await fs.readdir(exchange)).toEqual(['.owner']);
  expect(await fs.readFile(file, 'utf8')).toBe(damaged);
});

it('lists committed and uncommitted paths once each with the latest status, origin and category', async () => {
  await fs.writeFile(path.join(impl, 'old.ts'), 'one');
  await fs.writeFile(path.join(impl, 'gone-committed.ts'), 'one');
  await fs.writeFile(path.join(impl, 'gone-working.ts'), 'one');
  await commit('files before the baseline');
  const { baseCommit } = await query(['quality', 'baseline', 'demo']);
  const exclude = path.join(temp, 'changed-files.exclude');
  await fs.writeFile(exclude, '.quality.json\n');
  await git(['config', 'core.excludesFile', exclude]);
  expect(await query(['quality', 'changed-files', 'demo'])).toEqual({ baseCommit, head: baseCommit, files: [] });
  await git(['config', '--unset', 'core.excludesFile']);

  await fs.writeFile(path.join(impl, 'old.ts'), 'two');
  await fs.mkdir(path.join(impl, 'src'));
  await fs.writeFile(path.join(impl, 'project-added.ts'), 'one');
  await fs.writeFile(path.join(impl, 'src', 'new.ts'), 'one');
  await git(['rm', '-q', 'gone-committed.ts']);
  const tip = await commit('committed changes');
  await fs.writeFile(path.join(impl, 'src', 'new.ts'), 'two');
  await fs.rm(path.join(impl, 'gone-working.ts'));
  await fs.writeFile(path.join(impl, 'with space.ts'), 'x');
  await fs.appendFile(path.join(impl, '.xirang', 'model', 'elements', 'cli.md'), '\n');
  await fs.writeFile(path.join(impl, dir, 'notes.md'), 'notes');

  const result = await query(['quality', 'changed-files', 'demo']);
  expect(result).toMatchObject({ baseCommit, head: tip });
  const entries = Object.fromEntries(result.files.map(({ path: name, ...rest }: { path: string }) => [name, rest]));
  expect(result.files).toHaveLength(Object.keys(entries).length);
  expect(entries).toMatchObject({
    'old.ts': { status: 'M', origin: 'committed', category: 'project' },
    'gone-committed.ts': { status: 'D', origin: 'committed', category: 'project' },
    'gone-working.ts': { status: 'D', origin: 'uncommitted', category: 'project' },
    'project-added.ts': { status: 'A', origin: 'committed', category: 'project' },
    [gitPath('src', 'new.ts')]: { status: 'M', origin: 'uncommitted', category: 'project' },
    'with space.ts': { status: '?', origin: 'uncommitted', category: 'project' },
    [gitPath('.xirang', 'model', 'elements', 'cli.md')]: { status: 'M', origin: 'uncommitted', category: 'model' },
    [gitPath(dir, 'notes.md')]: { status: '?', origin: 'uncommitted', category: 'change' },
  });
  expect(result.files.map((file: { path: string }) => file.path)).toEqual([...result.files.map((file: { path: string }) => file.path)].sort());

  const text = await runCLI(['quality', 'changed-files', 'demo'], { cwd: impl });
  expect(text.exitCode, text.stderr).toBe(0);
  expect(text.stdout).toContain(result.baseCommit);
  expect(text.stdout).toContain(result.head);
  expect(text.stdout.split('\n')).toEqual(expect.arrayContaining(['D gone-committed.ts', 'A project-added.ts', 'M old.ts', '? with space.ts']));
  for (const file of result.files) {
    expect(text.stdout).toContain(`${file.status} ${file.path}\n  origin: ${file.origin}; category: ${file.category}`);
  }
});

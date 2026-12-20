import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { ensureExchange, exchangeDirectory, exchangeOwnerId } from '../../src/core/exchange.js';
import { pendingArchivePath } from '../../src/core/archive-paths.js';
import { runCLI } from '../helpers/run-cli.js';

const exec = promisify(execFile);
let temp: string;
let root: string;
let exchange: string;
const git = (cwd: string, ...args: string[]) => exec('git', args, { cwd });
const change = (cwd: string, name: string) => path.join(cwd, '.xirang', 'changes', name);
const run = (cwd: string, ...args: string[]) => runCLI(args, { cwd, env: { XDG_CONFIG_HOME: temp } });
const newChange = (cwd: string, name: string) => runCLI(['new', 'change', name], { cwd, env: { XDG_CONFIG_HOME: temp } });
const abandon = (name: string, cwd = root) => run(cwd, 'archive', name, '--yes', '--abandon', '--json');

beforeEach(async () => {
  temp = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-exchange-')));
  root = path.join(temp, 'source repo');
  exchange = path.join(root, '.xirang', 'exchange');
  await fs.mkdir(root);
  await git(root, 'init', '-q');
  await git(root, 'config', 'user.name', 'Test');
  await git(root, 'config', 'user.email', 'test@example.invalid');
  await fs.writeFile(path.join(root, '.gitignore'), '*.scratch\n');
  const setup = await run(root, 'setup', '--tools', 'none');
  expect(setup.exitCode, setup.stderr).toBe(0);
});

afterEach(() => fs.rm(temp, { recursive: true, force: true, maxRetries: 3 }));

it('does not move an Exchange whose only formal receipt is in another worktree', async () => {
  const name = 'demo';
  const data = path.join(exchange, name, '1', 'context.json');
  await fs.mkdir(path.dirname(data), { recursive: true });
  await fs.writeFile(data, 'retained from the earlier Change');
  const oldId = '11111111-1111-4111-8111-111111111111';
  await fs.mkdir(path.join(exchange, name, '.owner', oldId), { recursive: true });
  await git(root, 'add', '.');
  await git(root, 'commit', '-qm', 'initial');

  const first = path.join(temp, 'first checkout');
  await git(root, 'worktree', 'add', '-qb', 'first', first);
  await fs.mkdir(change(first, name), { recursive: true });
  await fs.writeFile(path.join(change(first, name), '.change-instance-id'), `${oldId}\n`);
  await fs.writeFile(path.join(change(first, name), '.git-isolation.json'), '{');
  const archivedFirst = await abandon(name, first);
  expect(archivedFirst.exitCode, archivedFirst.stderr).toBe(0);
  expect(archivedFirst.stdout).toContain('EXCHANGE_ROOT_UNRESOLVED');
  await git(first, 'add', '.xirang/changes/archive');
  await git(first, 'commit', '-qm', 'archive earlier Change');

  const second = path.join(temp, 'second checkout');
  await git(root, 'worktree', 'add', '-qb', 'second', second);
  const newSecond = await newChange(second, name);
  expect(newSecond.exitCode, newSecond.stderr).toBe(0);
  await fs.writeFile(path.join(change(second, name), '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  const archivedSecond = await abandon(name, second);
  expect(archivedSecond.exitCode, archivedSecond.stderr).toBe(0);
  expect(await fs.readFile(data, 'utf8')).toBe('retained from the earlier Change');
  expect(archivedSecond.stdout).toContain('EXCHANGE_ARCHIVE_FAILED');
  await expect(fs.stat(path.join(exchange, 'archive', path.basename(JSON.parse(archivedSecond.stdout).data.archive), '1', 'context.json')))
    .rejects.toMatchObject({ code: 'ENOENT' });
});

it('archives an owned Exchange after a later same-name formal receipt appears', async () => {
  const name = 'demo';
  const created = await newChange(root, name);
  expect(created.exitCode, created.stderr).toBe(0);
  const evidence = path.join(exchange, name, 'before-first-assignment.md');
  await fs.writeFile(evidence, 'current evidence');
  const priorReceipt = path.join(root, '.xirang', 'changes', 'archive', 'abandoned', '2000-01-01-demo');
  await fs.mkdir(priorReceipt, { recursive: true });

  const archived = await abandon(name);
  expect(archived.exitCode, archived.stderr).toBe(0);
  expect(archived.stdout).not.toContain('EXCHANGE_ARCHIVE_FAILED');
  const exchangeArchive = path.join(exchange, 'archive', path.basename(JSON.parse(archived.stdout).data.archive));
  expect(await fs.readFile(path.join(exchangeArchive, 'before-first-assignment.md'), 'utf8')).toBe('current evidence');
  await expect(fs.stat(path.join(exchange, name))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('archives an owned Exchange despite pending archive history in the original root', async () => {
  const name = 'demo';
  const created = await newChange(root, name);
  expect(created.exitCode, created.stderr).toBe(0);
  await fs.writeFile(path.join(change(root, name), 'proposal.md'), '# Current Change');
  await git(root, 'add', '.');
  await git(root, 'commit', '-qm', 'current Change');

  const implementation = path.join(temp, 'implementation worktree');
  await git(root, 'worktree', 'add', '-qb', 'implementation', implementation);
  await fs.writeFile(path.join(change(implementation, name), '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  await git(implementation, 'add', '.xirang/changes/demo/.git-isolation.json');
  await git(implementation, 'commit', '-qm', 'record worktree isolation');

  const pending = pendingArchivePath(path.join(root, '.xirang', 'changes', 'archive', '2000-01-01-demo'));
  await fs.mkdir(path.dirname(pending), { recursive: true });
  await fs.writeFile(pending, '');
  const evidence = path.join(exchange, name, 'evidence.md');
  await fs.writeFile(evidence, 'owned Exchange evidence');

  const archived = await abandon(name, implementation);
  expect(archived.exitCode, archived.stderr).toBe(0);
  expect(archived.stdout).not.toContain('EXCHANGE_ARCHIVE_FAILED');
  const exchangeArchive = path.join(exchange, 'archive', path.basename(JSON.parse(archived.stdout).data.archive));
  expect(await fs.readFile(path.join(exchangeArchive, 'evidence.md'), 'utf8')).toBe('owned Exchange evidence');
  await expect(fs.stat(path.join(exchange, name))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('assigns a first-use Exchange to exactly one concurrent Change identity', async () => {
  const rootPath = await ensureExchange(root);
  const ids = [
    '11111111-1111-4111-8111-111111111111',
    '22222222-2222-4222-8222-222222222222',
  ];
  const results = await Promise.allSettled(ids.map(changeInstanceId =>
    exchangeDirectory(rootPath, 'race', { create: true, changeInstanceId }),
  ));
  expect(results.filter(result => result.status === 'fulfilled')).toHaveLength(1);
  expect(results.filter(result => result.status === 'rejected')).toHaveLength(1);
  expect(ids).toContain(await exchangeOwnerId(path.join(rootPath, 'race')));
});

it('keeps new and archived files ignored across repeated setup and closes in the source checkout', async () => {
  const created = await newChange(root, 'demo');
  expect(created.exitCode, created.stderr).toBe(0);
  const source = path.join(exchange, 'demo', '1');
  await fs.mkdir(source, { recursive: true });
  const file = path.join(source, 'context.json');
  await fs.writeFile(file, 'original');
  const rules = await fs.readFile(path.join(exchange, '.gitignore'));
  expect((await run(root, 'setup', '--tools', 'none')).exitCode).toBe(0);
  expect(await fs.readFile(path.join(exchange, '.gitignore'))).toEqual(rules);
  expect(await fs.readFile(path.join(root, '.gitignore'), 'utf8')).toBe('*.scratch\n');
  await git(root, 'check-ignore', file);
  await git(root, 'add', '.');
  await git(root, 'commit', '-qm', 'initial');
  const impl = path.join(temp, '实施 checkout');
  await git(root, 'worktree', 'add', '-qb', 'demo', impl);
  await fs.writeFile(path.join(change(impl, 'demo'), '.git-isolation.json'), JSON.stringify({ method: 'worktree', sourceRoot: root }));
  const result = await abandon('demo', impl);
  expect(result.exitCode, result.stderr).toBe(0);
  const receipt = JSON.parse(result.stdout).data;
  const archived = path.join(exchange, 'archive', path.basename(receipt.archive), '1', 'context.json');
  await expect(fs.stat(path.join(root, receipt.archive))).rejects.toMatchObject({ code: 'ENOENT' });
  await git(root, 'worktree', 'remove', '--force', impl);
  await git(root, 'check-ignore', archived);
  expect(await fs.readFile(archived, 'utf8')).toBe('original');
  await expect(fs.stat(file)).rejects.toMatchObject({ code: 'ENOENT' });
});

it('keeps Exchange active through refused and failed deliveries and moves it with the actual receipt', async () => {
  await git(root, 'add', '.');
  await git(root, 'commit', '-qm', 'initial');
  const name = 'demo';
  const created = await newChange(root, name);
  expect(created.exitCode, created.stderr).toBe(0);
  const dir = change(root, name);
  const active = path.join(exchange, name);
  await fs.writeFile(path.join(active, 'data'), 'retained');
  await fs.writeFile(path.join(dir, 'tasks.md'), [
    '## Goals', '- [ ] G1: Inspect results', '  - Contract: `item` / Section "Results"', '  - Verify: Run CLI.',
    '## Required Corrections', '- [ ] R1: Inspect again', '- [ ] R2: Revise',
  ].join('\n'));
  const refused = await run(root, 'archive', name, '--json');
  expect(refused.exitCode).toBe(1);
  expect(refused.stdout).toMatch(/G1.*R1.*R2.*--yes/);
  await fs.writeFile(path.join(root, 'unrelated'), 'local');
  const failed = await run(root, 'archive', name, '--json', '--yes');
  expect(failed.exitCode).toBe(1);
  expect(failed.stdout).toContain('unrelated');
  expect(await fs.readFile(path.join(active, 'data'), 'utf8')).toBe('retained');
  await fs.unlink(path.join(root, 'unrelated'));
  await fs.writeFile(path.join(dir, 'tasks.md'), '## Goals: none\n## Required Corrections\n- [ ] R1: Inspect again\n');
  const delivered = await run(root, 'archive', name, '--json', '--yes');
  expect(delivered.exitCode, delivered.stderr).toBe(0);
  expect(JSON.parse(delivered.stdout).diagnostics).toContainEqual(expect.objectContaining({
    code: 'TASKS_GOALS_INCOMPLETE', message: expect.stringContaining('R1'),
  }));
  expect(delivered.stdout).not.toContain('TASKS_INVALID');
  const receipt = JSON.parse(delivered.stdout).data;
  expect(receipt.mode).toBe('default');
  expect(await fs.readFile(path.join(exchange, 'archive', path.basename(receipt.archive), 'data'), 'utf8')).toBe('retained');
});

it('preserves both sides of a collision and never archives a leftover as a new Change', async () => {
  const name = 'demo';
  const created = await newChange(root, name);
  expect(created.exitCode, created.stderr).toBe(0);
  const original = path.join(exchange, name);
  const destination = path.join(exchange, 'archive', new Date().toISOString().slice(0, 10) + '-' + name);
  await fs.mkdir(original, { recursive: true });
  await fs.mkdir(destination, { recursive: true });
  await fs.writeFile(path.join(destination, 'sentinel'), 'prior');
  await fs.writeFile(path.join(original, 'sentinel'), 'current');
  const result = await abandon(name);
  expect(result.exitCode).toBe(0);
  expect(result.stdout).toContain('EXCHANGE_ARCHIVE_FAILED');
  expect(await fs.readFile(path.join(destination, 'sentinel'), 'utf8')).toBe('prior');
  await fs.rename(destination, destination + '-saved');
  const repeat = await abandon(name);
  expect(JSON.parse(repeat.stdout).data.alreadyArchived).toBe(true);
  expect(repeat.stdout).not.toContain('EXCHANGE_');
  await fs.rename(path.join(root, JSON.parse(result.stdout).data.archive), path.join(root, 'first'));
  const nextChange = await newChange(root, name);
  expect(nextChange.exitCode).toBe(0);
  expect((await abandon(name)).exitCode).toBe(0);
  expect(await fs.readFile(path.join(original, 'sentinel'), 'utf8')).toBe('current');
  await expect(fs.stat(destination)).rejects.toMatchObject({ code: 'ENOENT' });
});

it('protects a previous Exchange when the archive could not locate its original root', async () => {
  const name = 'demo';
  const data = path.join(exchange, name, '1', 'data');
  await fs.mkdir(path.dirname(data), { recursive: true });
  await fs.writeFile(data, 'first');
  await fs.mkdir(change(root, name));
  await fs.writeFile(path.join(change(root, name), '.git-isolation.json'), '{');
  const prior = await abandon(name);
  expect(prior.exitCode, prior.stderr).toBe(0);
  expect(prior.stdout).toContain('EXCHANGE_ROOT_UNRESOLVED');
  expect(await fs.readFile(data, 'utf8')).toBe('first');

  const created = await newChange(root, name);
  expect(created.exitCode, created.stderr).toBe(0);
  await fs.writeFile(path.join(change(root, name), 'proposal.md'), '# Second');
  await git(root, 'add', '.');
  await git(root, 'commit', '-qm', 'new change');
  const status = await run(root, 'quality', 'status', name, '--json');
  expect(status.exitCode, status.stderr).toBe(0);
  expect(JSON.parse(status.stdout).data).toMatchObject({ assignments: [], gaps: [{ code: 'EXCHANGE_UNUSABLE', message: expect.stringContaining('Exchange') }] });
  const next = await run(root, 'archive', name, '--yes', '--json');
  expect(next.exitCode, next.stderr).toBe(0);
  expect(next.stdout).toContain('EXCHANGE_ARCHIVE_FAILED');
  expect(await fs.readFile(data, 'utf8')).toBe('first');
});

it('reports independent strict byte limits without following links or replaying notices', async () => {
  const total = 2 * 1024 ** 3;
  const single = 50 * 1024 ** 2;
  const archive = path.join(exchange, 'archive');
  const outside = path.join(temp, 'outside');
  const sparse = async (dir: string, bytes: number) => {
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, 'data');
    await fs.writeFile(file, '');
    await fs.truncate(file, bytes);
  };
  await sparse(archive, total - single);
  await sparse(outside, 1);
  const newExact = await newChange(root, 'exact');
  expect(newExact.exitCode, newExact.stderr).toBe(0);
  await sparse(path.join(exchange, 'exact'), single);
  await fs.symlink(outside, path.join(exchange, 'exact', 'link'), process.platform === 'win32' ? 'junction' : 'dir');
  const exact = await abandon('exact');
  expect(exact.exitCode, exact.stderr).toBe(0);
  expect(exact.stdout).not.toContain('EXCHANGE_');
  const newAbove = await newChange(root, 'above');
  expect(newAbove.exitCode, newAbove.stderr).toBe(0);
  await sparse(path.join(exchange, 'above'), single + 1);
  const above = await abandon('above');
  expect(above.exitCode, above.stderr).toBe(0);
  const alerts = JSON.parse(above.stdout).diagnostics;
  expect(alerts).toEqual(expect.arrayContaining([
    expect.objectContaining({ code: 'EXCHANGE_ARCHIVE_SIZE', message: expect.stringContaining(String(total + single + 1)) }),
    expect.objectContaining({ code: 'EXCHANGE_CHANGE_SIZE', message: expect.stringContaining(String(single + 1)) }),
  ]));
  expect((await abandon('above')).stdout).not.toContain('EXCHANGE_');
  const newAbsent = await newChange(root, 'absent');
  expect(newAbsent.exitCode, newAbsent.stderr).toBe(0);
  const absent = await abandon('absent');
  expect(absent.stdout).toContain('EXCHANGE_ARCHIVE_SIZE');
  expect(absent.stdout).not.toContain('EXCHANGE_CHANGE_SIZE');
});

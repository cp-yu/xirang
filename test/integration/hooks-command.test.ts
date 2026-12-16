import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { stringify } from 'yaml';

const exec = promisify(execFile);
const cli = path.resolve('bin', 'xirang.js');
let root: string;
const run = (...args: string[]) => exec(process.execPath, [cli, 'hooks', ...args], { cwd: root });
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-hooks-'));
  await fs.mkdir(path.join(root, '.xirang'));
  const extensions = ['./second', './first'];
  for (const ref of extensions) {
    const name = path.basename(ref);
    const directory = path.join(root, ref);
    await fs.mkdir(directory);
    await fs.writeFile(path.join(directory, 'extension.yaml'), stringify({ name, hooks: { 'explore.before': 'entry.md' } }));
    await fs.writeFile(path.join(directory, 'entry.md'), name + ' content');
  }
  await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), stringify({ extensions, hooks: { 'explore.before': ['project content'] } }));
});
afterEach(async () => fs.rm(root, { recursive: true, force: true }));

it('installs the default Git extension and keeps core guidance independent of extension availability', async () => {
  const config = path.join(root, '.xirang', 'config.yaml');
  await fs.unlink(config);
  const cliRun = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  const setup = await cliRun('setup', '--tools', 'pi', '--json');
  expect(setup.stdout).toContain('GIT_CHECKOUT_REQUIRED');
  expect(setup.stdout).toContain('.xirang/hooks.md');
  expect((await run('--read', 'apply.before')).stdout).toContain('isolation-worktree.md');
  const doc = () => fs.readFile(path.join(root, '.xirang', 'hooks.md'), 'utf8');
  const original = await doc();
  const listing = JSON.parse((await run('--json')).stdout).data;
  expect(listing.points.filter((point: { delivery: string }) => point.delivery === 'output').map((point: { name: string }) => point.name).sort())
    .toEqual(['archive.after', 'build.after']);
  expect(listing.points).toContainEqual(expect.objectContaining({ name: 'apply.after', delivery: 'read', location: '.xirang/references/apply/output.md' }));
  expect(listing.points).not.toContainEqual(expect.objectContaining({ name: 'seal.before' }));
  for (const { name, delivery, location } of listing.points) {
    expect(original).toContain(`| ${location}\n`);
    if (delivery !== 'read') continue;
    for (const surface of location.split(', ')) {
      const [id, kind] = surface.split(' ');
      const filename = kind === 'skill' ? `.pi/skills/${id}/SKILL.md` : kind === 'agent' ? `.pi/agents/${id}.md` : surface;
      expect(await fs.readFile(path.join(root, filename), 'utf8')).toContain(`xirang hooks --read ${name}`);
    }
  }
  const opt = await fs.readFile(path.join(root, '.xirang', 'references', 'quality', 'optimization.md'), 'utf8');
  expect(opt).toContain('hooks --read opt.before');
  await fs.writeFile(config, stringify({ extensions: [], hooks: { 'apply.before': ['Project isolation policy'] } }));
  await cliRun('update');
  expect((await run('--read', 'apply.before')).stdout.trim()).toBe('**Additional guidance from `project hooks`:**\n\nProject isolation policy');
  expect(await doc()).toBe(original);
  await fs.rm(path.join(root, '.xirang', 'extensions'), { recursive: true });
  await fs.writeFile(config, stringify({ extensions: ['git'] }));
  await cliRun('update');
  await expect(fs.stat(path.join(root, '.xirang', 'extensions'))).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await doc()).toBe(original);
  await expect(run('--read', 'apply.before')).rejects.toMatchObject({ stdout: '', stderr: expect.stringMatching(/apply.before[\s\S]+Inform the user/) });
});

it('lists ordered sources and reads current knowledge without regenerating the workbench', async () => {
  const { points } = JSON.parse((await run('--json')).stdout).data;
  expect(points.find((p: { name: string }) => p.name === 'explore.before').sources).toEqual(['second', 'first', 'project hooks']);
  expect((await run('--read', 'explore.before')).stdout).toMatch(/second content[\s\S]*first content[\s\S]*project content/);
  await fs.writeFile(path.join(root, 'second', 'entry.md'), 'changed');
  expect((await run('--read', 'explore.before')).stdout).toContain('changed');
  expect((await run('--read', 'apply.before')).stdout).toBe('');
});

it('fails explicitly for unknown points and missing knowledge files', async () => {
  await expect(run('--read', 'review.before')).rejects.toThrow(/apply.self-review.before/);
  await fs.unlink(path.join(root, 'second', 'entry.md'));
  await expect(run('--read', 'explore.before')).rejects.toThrow(/entry.md/);
});

it('checks a disabled extension independently and checks all files only for the requested scope', async () => {
  const check = (...args: string[]) => exec(process.execPath, [cli, 'extensions', 'check', ...args], { cwd: root });
  const config = path.join(root, '.xirang', 'config.yaml');
  const bytes = stringify({ extensions: ['./first'] });
  await fs.writeFile(config, bytes);
  expect(JSON.parse((await check('./second', '--json')).stdout)).toEqual({ success: true });
  await fs.unlink(path.join(root, 'second', 'entry.md'));
  await check();
  await expect(check('./second')).rejects.toMatchObject({ stdout: '', stderr: expect.stringContaining('entry.md') });
  expect(await fs.readFile(config, 'utf8')).toBe(bytes);
});

it('projects a retired field as an enabled extension namespace and validates its configuration', async () => {
  const cliRun = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  await cliRun('setup', '--tools', 'none');
  await fs.writeFile(path.join(root, 'first', 'extension.yaml'), stringify({ name: 'reach', hooks: {} }));
  const config = path.join(root, '.xirang', 'config.yaml');
  await fs.writeFile(config, stringify({ extensions: ['./first'], reach: { mode: 'quick', limit: 2 } }));
  expect(JSON.parse((await cliRun('config', 'check', '--json')).stdout).data).toMatchObject({ valid: true, effective: { reach: { mode: 'quick', limit: 2 } }, fields: expect.arrayContaining([expect.objectContaining({ path: 'reach', source: 'explicit', scope: 'extension reach' })]) });
  expect(JSON.parse((await cliRun('config', 'project', '--select', 'reach.mode', '--json')).stdout).data).toEqual({ reach: { mode: 'quick' } });
  await fs.writeFile(config, stringify({ extensions: [], reach: { mode: 'quick' } }));
  const failed = await cliRun('config', 'check', '--json').catch(error => error);
  expect(failed.code).toBe(1);
  expect(JSON.parse(failed.stdout).diagnostics[0]).toMatchObject({ field: 'reach', code: 'INVALID_CONFIG' });
});

it('keeps core queries and update available when an enabled declaration disappears', async () => {
  const cliRun = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  await cliRun('setup', '--tools', 'none');
  const file = path.join(root, '.xirang', 'config.yaml');
  const source = stringify({ context: 'Shared', extensions: ['./first'], demo: { mode: 'quick' } });
  await fs.writeFile(file, source);
  const manifest = path.join(root, 'first', 'extension.yaml');
  await fs.unlink(manifest);
  expect(JSON.parse((await cliRun('config', 'project', '--select', 'context', '--json')).stdout).data).toEqual({ context: 'Shared' });
  await cliRun('update', '--force');
  expect(await fs.readFile(file, 'utf8')).toBe(source);
  expect(JSON.parse((await cliRun('config', 'project', '--json')).stdout).data).not.toHaveProperty('demo');
  await expect(cliRun('config', 'project', '--select', 'demo', '--json')).rejects.toMatchObject({ stderr: '' });
  await expect(cliRun('config', 'check', '--json')).rejects.toMatchObject({ stdout: expect.stringContaining('extension.yaml') });
  await fs.writeFile(manifest, stringify({ name: 'demo', hooks: {} }));
  expect(JSON.parse((await cliRun('config', 'project', '--json')).stdout).data.demo).toEqual({ mode: 'quick' });
  await fs.appendFile(file, 'apply: {defaultIsolation: worktree}\n');
  await fs.writeFile(manifest, stringify({ name: 'apply', hooks: {} }));
  await expect(cliRun('config', 'project', '--json')).rejects.toMatchObject({ code: 1, stdout: expect.stringContaining('apply.defaultIsolation') });
  await expect(run('--read', 'apply.before')).rejects.toMatchObject({ code: 1, stdout: '', stderr: expect.stringContaining('apply.defaultIsolation') });
});

it('keeps identically named fields independent under each manifest name', async () => {
  const cliRun = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  await cliRun('setup', '--tools', 'none');
  const config = path.join(root, '.xirang/config.yaml');
  const declare = (directory: string, name: string) => fs.writeFile(path.join(root, directory, 'extension.yaml'), stringify({ name, hooks: {} }));
  await declare('first', 'A');
  await declare('second', 'B');
  const values = { A: { Demo: 'quick' }, B: { Demo: 'strict' } };
  for (const extensions of [['./first', './second'], ['./second', './first']]) {
    await fs.writeFile(config, stringify({ extensions, ...values }));
    expect(JSON.parse((await cliRun('config', 'project', '--json')).stdout).data).toMatchObject(values);
    for (const [name, data] of Object.entries(values)) {
      expect(JSON.parse((await cliRun('config', 'project', '--select', name + '.Demo', '--json')).stdout).data).toEqual({ [name]: data });
    }
  }
  await declare('first', 'acme.quality');
  await expect(cliRun('extensions', 'check', './first')).rejects.toMatchObject({ stderr: expect.stringContaining("Extension name 'acme.quality' must not contain a dot") });
  const acme = { quality: { mode: 'strict' } };
  await fs.writeFile(config, stringify({ extensions: ['./first', './second'], acme, 'acme.quality': { mode: 'quick' } }));
  await expect(cliRun('config', 'check', '--json')).rejects.toMatchObject({ stdout: expect.stringContaining('must not contain a dot') });
  await expect(cliRun('config', 'project', '--select', 'acme.quality.mode')).rejects.toMatchObject({ stdout: '' });
  await declare('second', 'acme');
  expect(JSON.parse((await cliRun('config', 'project', '--select', 'acme.quality.mode', '--json')).stdout).data).toEqual({ acme });
  await expect(cliRun('config', 'project', '--select', 'ac.quality.mode')).rejects.toMatchObject({ stdout: '' });
  await fs.writeFile(path.join(root, 'first/extension.yaml'), stringify({ name: 'A', configNamespace: 'old', hooks: {} }));
  await expect(cliRun('extensions', 'check', './first')).rejects.toMatchObject({ stderr: expect.stringContaining('configNamespace') });
});

it('omits a declared but unset extension and preserves array positions across repeated selections', async () => {
  const project = async (...keys: string[]) => JSON.parse((await exec(process.execPath, [cli, 'config', 'project', '--json', ...keys.flatMap(key => ['--select', key])], { cwd: root })).stdout).data;
  const config = path.join(root, '.xirang/config.yaml');
  await fs.writeFile(config, stringify({ extensions: ['./first'], context: 'core' }));
  expect(await project('first')).toEqual({});
  expect(await project('first', 'context')).toEqual({ context: 'core' });
  const Demo = [{ mode: 'quick', private: 1 }, { mode: 'strict', private: 2 }];
  await fs.writeFile(config, stringify({ extensions: ['./first'], first: { Demo } }));
  expect(await project('first.Demo.1.mode')).toEqual({ first: { Demo: [null, { mode: 'strict' }] } });
  expect(await project('first.Demo.1.mode', 'first.Demo.0.mode')).toEqual({ first: { Demo: [{ mode: 'quick' }, { mode: 'strict' }] } });
  expect(await project('first.Demo', 'first.Demo.1.mode')).toEqual({ first: { Demo } });
});

it('rejects a third-party reserved prefix without changing core selections in mixed queries', async () => {
  const cliRun = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  await cliRun('setup', '--tools', 'none');
  const manifest = path.join(root, 'first', 'extension.yaml');
  await fs.writeFile(path.join(root, 'second', 'extension.yaml'), stringify({ name: 'B', hooks: {} }));
  const git = { isolation: 'worktree' };
  const B = { Demo: 'quick' };
  await fs.writeFile(path.join(root, '.xirang/config.yaml'), stringify({ extensions: ['./first', './second'], git, B, 'git.isolation': { Demo: 'other' } }));
  for (const name of ['reassessment', 'optReassessment', 'git', 'git.isolation', 'git.review', 'hooks.review', 'configVersion.scoring', 'stageRules.review']) {
    await fs.writeFile(manifest, stringify({ name, hooks: {} }));
    await expect(cliRun('extensions', 'check', './first')).rejects.toMatchObject({ stderr: expect.stringContaining(`reserved configuration prefix '${name.split('.')[0]}'`) });
  }
  await fs.writeFile(manifest, stringify({ name: 'git.isolation', hooks: {} }));
  await expect(cliRun('config', 'check', '--json')).rejects.toMatchObject({ stdout: expect.stringContaining("reserved configuration prefix 'git'") });
  const project = async (...keys: string[]) => JSON.parse((await cliRun('config', 'project', '--json', ...keys.flatMap(key => ['--select', key]))).stdout).data;
  expect(await project('git.isolation')).toEqual({ git });
  expect(await project('git.isolation', 'B.Demo')).toEqual({ git, B });
  expect(await project('B.Demo', 'git.isolation')).toEqual({ git, B });
  expect(await project()).not.toHaveProperty(['git.isolation']);
  await cliRun('extensions', 'check', 'git');
  await cliRun('extensions', 'check', './.xirang/extensions/git');
});

it('checks project extensions by directory and reports the manifest name after loading it', async () => {
  const cmd = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  const dir = path.join(root, 'vendor', 'checks');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'extension.yaml'), stringify({ name: 'Audit', hooks: { 'apply.before': 'policy.md' } }));
  await fs.writeFile(path.join(dir, 'policy.md'), 'policy');
  await cmd('extensions', 'check', './vendor/checks');
  await fs.writeFile(path.join(root, '.xirang/config.yaml'), stringify({ extensions: ['./vendor/checks'] }));
  await cmd('extensions', 'check', './vendor/checks');
  await expect(cmd('extensions', 'check', 'Audit')).rejects.toMatchObject({ stdout: '' });
  await fs.unlink(path.join(dir, 'policy.md'));
  for (const args of [['hooks', '--read', 'apply.before'], ['extensions', 'check', './vendor/checks'], ['config', 'check', '--json']]) {
    await expect(cmd(...args)).rejects.toMatchObject({ [args.includes('--json') ? 'stdout' : 'stderr']: expect.stringMatching(/Audit.*apply\.before.*vendor.*checks.*policy\.md/) });
  }
});

it('rejects a renamed built-in Git declaration across all its consumers', async () => {
  const cmd = (...args: string[]) => exec(process.execPath, [cli, ...args], { cwd: root });
  await cmd('setup', '--tools', 'none');
  await fs.writeFile(path.join(root, '.xirang/config.yaml'), stringify({ extensions: ['git'], Audit: { mode: 'quick' } }));
  await fs.writeFile(path.join(root, '.xirang/extensions/git/extension.yaml'), stringify({ name: 'Audit', hooks: {} }));
  for (const args of [['extensions', 'check', 'git'], ['extensions', 'check'], ['extensions', 'check', './.xirang/extensions/git'], ['config', 'check', '--json'], ['hooks', '--read', 'apply.before']]) {
    await expect(cmd(...args)).rejects.toMatchObject({ [args.includes('--json') ? 'stdout' : 'stderr']: expect.stringMatching(/expected 'git'.*'Audit'/) });
  }
  await expect(cmd('config', 'project', '--select', 'Audit.mode', '--json')).rejects.toMatchObject({ stderr: '' });
  expect(JSON.parse((await cmd('config', 'project', '--json')).stdout).data).not.toHaveProperty('Audit');
});

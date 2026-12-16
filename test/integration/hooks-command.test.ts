import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { stringify } from 'yaml';
import { loadHooks, renderHook } from '../../src/core/hooks/load.js';
import { discoverExtensions, readExtensionManifest } from '../../src/core/hooks/manifest.js';
import { installGitExtension } from '../../src/core/hooks/workspace.js';
import { SetupCommand } from '../../src/core/setup.js';
import { UpdateCommand } from '../../src/core/update.js';
import { runCLI } from '../helpers/run-cli.js';

const exec = promisify(execFile);
const cli = path.resolve('bin', 'xirang.js');
let root: string;
let config: string;
const run = (...args: string[]) => runCLI(args, { cwd: root });
async function json(status: number, ...args: string[]) {
  const result = await run(...args, '--json');
  expect(result, result.stdout || result.stderr).toMatchObject({ exitCode: status, stderr: '' });
  const response = JSON.parse(result.stdout);
  expect(response.success).toBe(status === 0);
  return response;
}
const project = async (...keys: string[]) => (await json(0, 'config', 'project', ...keys.flatMap(k => ['--select', k]))).data;
async function declare(ref: string, name: string, hooks: Record<string, string> = {}) {
  const dir = path.resolve(root, ref);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'extension.yaml'), stringify({ name, hooks }));
  return dir;
}
async function configure(extensions: unknown[], fields = {}) {
  const text = stringify({ extensions, ...fields });
  await fs.mkdir(path.dirname(config), { recursive: true });
  await fs.writeFile(config, text);
  return text;
}
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-hooks-'));
  config = path.join(root, '.xirang', 'config.yaml');
  vi.stubEnv('XDG_CONFIG_HOME', path.join(root, 'user'));
});
afterEach(async () => {
  vi.unstubAllEnvs();
  await fs.rm(root, { recursive: true, force: true });
});

it('installs readable Git hooks and projects the registration table to the documented entry points', async () => {
  await new SetupCommand({ tools: 'pi', interactive: false }).execute(root);
  const installed = await loadHooks(root, 'apply.before');
  expect(installed.sections.get('apply.before')).toMatchObject([{ source: 'git', content: expect.stringContaining('isolation-worktree.md') }]);
  const doc = await fs.readFile(path.join(root, '.xirang', 'hooks.md'), 'utf8');
  const listing = (await json(0, 'hooks')).data;
  expect(listing.extensions).toEqual(['git']);
  expect(listing.points.filter((point: { delivery: string }) => point.delivery === 'output').map((point: { name: string }) => point.name).sort())
    .toEqual(['archive.after', 'build.after']);
  expect(listing.points).toContainEqual(expect.objectContaining({ name: 'apply.after', delivery: 'read', location: '.xirang/references/apply/output.md' }));
  expect(listing.points).not.toContainEqual(expect.objectContaining({ name: 'seal.before' }));
  for (const { name, guarantee, delivery, location } of listing.points) {
    expect(doc).toContain(`${name} | ${guarantee} | ${location}\n`);
    if (delivery !== 'read') continue;
    for (const surface of location.split(', ')) {
      const [id, kind] = surface.split(' ');
      const filename = kind === 'skill' ? `.pi/skills/${id}/SKILL.md` : kind === 'agent' ? `.pi/agents/${id}.md` : surface;
      expect(await fs.readFile(path.join(root, filename), 'utf8')).toContain(`xirang hooks --read ${name}`);
    }
  }
});

it('updates documentation without installing a missing extension or changing project settings', async () => {
  const source = await configure(['git'], { context: 'Shared' });
  await new UpdateCommand({ force: true }).execute(root);
  await expect(fs.stat(path.join(root, '.xirang', 'extensions'))).rejects.toMatchObject({ code: 'ENOENT' });
  expect(await fs.readFile(config, 'utf8')).toBe(source);
  expect(await fs.readFile(path.join(root, '.xirang', 'hooks.md'), 'utf8')).toContain('apply.before');
  await expect(loadHooks(root, 'apply.before')).rejects.toThrow(/git.*extension.yaml.*apply.before.*Inform the user/s);
});

it('lists effective sources in order and appends inline guidance last through the built CLI', async () => {
  for (const name of ['first', 'second']) {
    const dir = await declare(name, name, { 'explore.before': 'entry.md' });
    await fs.writeFile(path.join(dir, 'entry.md'), name + ' content');
  }
  await configure(['./second', './first'], { hooks: { 'explore.before': ['project', 'more'] } });
  const { points } = (await json(0, 'hooks')).data;
  expect(points.find((p: { name: string }) => p.name === 'explore.before').sources).toEqual(['second', 'first', 'project hooks']);
  const result = await exec(process.execPath, [cli, 'hooks', '--read', 'explore.before'], { cwd: root });
  expect(result.stderr).toBe('');
  expect(result.stdout.trim()).toBe('**Additional guidance from `second`:**\n\nsecond content\n\n**Additional guidance from `first`:**\n\nfirst content\n\n**Additional guidance from `project hooks`:**\n\nproject\n\nmore');
  expect(await run('hooks', '--read', 'apply.before')).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
});

it('reads just the requested knowledge on every call and rejects unknown points', async () => {
  const dir = await declare('one', 'Audit', { 'opt.before': 'body.md', 'apply.before': 'missing.md' });
  await configure(['./one']);
  for (const body of ['', 'added', 'changed', '']) {
    await fs.writeFile(path.join(dir, 'body.md'), body);
    const result = await loadHooks(root, 'opt.before');
    expect(renderHook(result.sections.get('opt.before')!)).toBe(body ? '**Additional guidance from `Audit`:**\n\n' + body : '');
  }
  expect(await run('hooks', '--read', 'review.before')).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('apply.self-review.before') });
  await expect(loadHooks(root, 'apply.before')).rejects.toThrow(/Audit.*apply.before.*missing.md/);
});

it('checks disabled extensions by directory, not by declared name, without enabling them', async () => {
  const dir = await declare('vendor/checks', 'Audit', { 'apply.before': 'policy.md' });
  const configText = await configure([]);
  await fs.writeFile(path.join(dir, 'policy.md'), 'policy');
  expect(await json(0, 'extensions', 'check', './vendor/checks')).toEqual({ success: true });
  expect(await run('extensions', 'check', 'Audit')).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('extension.yaml') });
  await fs.unlink(path.join(dir, 'policy.md'));
  await json(0, 'extensions', 'check');
  expect(await run('extensions', 'check', dir)).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringMatching(/Audit.*apply.before.*vendor.*checks.*policy.md/) });
  expect(await fs.readFile(config, 'utf8')).toBe(configText);
});

it('rejects repeated identities in either order before delivering any hook or conflicting value', async () => {
  for (const ref of ['one', 'two']) {
    const dir = await declare(ref, 'A', { 'apply.before': 'entry.md' });
    await fs.writeFile(path.join(dir, 'entry.md'), ref);
  }
  await declare('three', 'B');
  const values = { A: { Demo: 'quick' }, B: { Demo: 'strict' }, hooks: { 'apply.before': ['inline'] } };
  for (const pair of [['./one', './two'], ['./two', './one'], ['./one', './one']]) {
    await configure([...pair, './three'], values);
    const failure = await run('extensions', 'check');
    expect(failure).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining("Duplicate extension 'A'") });
    pair.forEach((ref, i) => expect(failure.stderr).toContain(`extensions[${i}] (${ref}:`));
    expect(await run('hooks', '--read', 'apply.before')).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringMatching(/Duplicate extension 'A'.*apply.before.*Inform the user/) });
    const full = await project();
    expect(full).not.toHaveProperty('A');
    expect(full.B).toEqual(values.B);
    const invalid = await json(1, 'config', 'project', '--select', 'A.Demo');
    expect(invalid.diagnostics).toContainEqual(expect.objectContaining({ code: 'INVALID_CONFIG_SELECTION' }));
  }
  await json(0, 'extensions', 'check', './one');
});

it('aggregates conflicts, missing declarations and each independently missing knowledge file', async () => {
  await declare('one', 'A', { 'bad.point': 'missing.md' });
  await declare('two', 'A', { 'apply.before': 'missing.md' });
  await declare('three', 'B', { 'apply.before': 'policy.md', 'opt.before': 'opt.md' });
  const text = await configure(['one', 'bad1', false, 'two', 'three', 'bad2', './one'], { A: { Demo: 'quick' }, B: { Demo: 'strict' } });
  const result = await json(1, 'config', 'check');
  expect(result.data.effective).not.toHaveProperty('A');
  expect(result.data.effective.B).toEqual({ Demo: 'strict' });
  const errors = result.diagnostics.filter((d: { code: string }) => d.code === 'HOOK_WORKSPACE_UNREADABLE');
  expect(errors).toHaveLength(8);
  const messages = errors.map((d: { message: string }) => d.message);
  expect(messages).toContainEqual(expect.stringMatching(/Duplicate extension 'A'.*extensions\[0\].*one.*extensions\[3\].*two/));
  expect(messages).toContainEqual(expect.stringContaining('Unknown hook bad.point'));
  for (const name of ['one', 'two']) expect(messages).toContainEqual(expect.stringContaining(path.join(name, 'missing.md')));
  for (const name of ['bad1', 'bad2']) expect(messages).toContainEqual(expect.stringContaining(path.join(name, 'extension.yaml')));
  for (const name of ['policy.md', 'opt.md']) expect(messages).toContainEqual(expect.stringContaining(path.join('three', name)));
  expect(await fs.readFile(config, 'utf8')).toBe(text);
});

it('resolves aliases of the built-in Git directory without giving away core fields', async () => {
  await installGitExtension(root);
  const git = path.join(root, '.xirang', 'extensions', 'git');
  const found = discoverExtensions(root, { extensions: ['git', git, './.xirang/extensions/git'] });
  expect(found.namespaces.has('git')).toBe(false);
  expect(found.errors[0].message).toMatch(/Duplicate extension 'git'.*extensions\[0\].*extensions\[1\].*extensions\[2\]/);
  await configure(['git', git], { git: { isolation: 'worktree' } });
  expect((await project()).git.isolation).toBe('worktree');
  await json(1, 'extensions', 'check');
  await json(0, 'extensions', 'check', git);
  await declare(git, 'Audit');
  await configure(['git'], { Audit: { mode: 'quick' } });
  for (const ref of ['git', git]) expect(discoverExtensions(root, { extensions: [ref] }).errors[0].message).toContain("expected 'git', found 'Audit'");
  expect(await project()).not.toHaveProperty('Audit');
  await json(1, 'config', 'project', '--select', 'Audit.mode');
  await expect(loadHooks(root, 'apply.before')).rejects.toThrow(/expected 'git'.*'Audit'/);
});

it('rejects reserved roots, dotted names and a separate namespace at the declaration', async () => {
  for (const name of ['reassessment', 'optReassessment', 'git', 'git.isolation', 'git.review', 'hooks.review', 'configVersion.scoring', 'stageRules.review', 'apply', 'toString']) {
    const dir = await declare('one', name);
    expect(() => readExtensionManifest(root, dir)).toThrow(`reserved configuration prefix '${name.split('.')[0]}'`);
  }
  const dir = await declare('one', 'acme.quality');
  expect(() => readExtensionManifest(root, dir)).toThrow("Extension name 'acme.quality' must not contain a dot");
  await fs.writeFile(path.join(dir, 'extension.yaml'), stringify({ name: 'A', configNamespace: 'old', hooks: {} }));
  expect(() => readExtensionManifest(root, dir)).toThrow('configNamespace');
});

it('projects independent fields by exact name, even beside a conflicting reserved prefix', async () => {
  await declare('one', 'git.isolation');
  await declare('two', 'B');
  await declare('three', 'acme');
  const git = { isolation: 'worktree' };
  const B = { Demo: 'strict' };
  const acme = { quality: { mode: 'quick' }, Demo: 'quick' };
  for (const extensions of [['one', 'two', 'three'], ['three', 'two', 'one']]) {
    await configure(extensions, { git, B, acme, 'git.isolation': { Demo: 'other' } });
    expect(await project('git.isolation', 'B.Demo')).toEqual({ git, B });
    expect(await project('B.Demo', 'git.isolation')).toEqual({ git, B });
    expect(await project('acme.quality.mode', 'acme.Demo')).toEqual({ acme });
    expect(await project()).not.toHaveProperty(['git.isolation']);
    await json(1, 'config', 'project', '--select', 'ac.quality.mode');
  }
});

it('preserves array positions and parent selections regardless of selection order', async () => {
  await declare('one', 'first');
  await configure(['one'], { context: 'core' });
  expect(await project('first')).toEqual({});
  expect(await project('first', 'context')).toEqual({ context: 'core' });
  const Demo = [{ mode: 'quick', private: 1 }, { mode: 'strict', private: 2 }];
  await configure(['one'], { first: { Demo } });
  expect(await project('first.Demo.1.mode')).toEqual({ first: { Demo: [null, { mode: 'strict' }] } });
  expect(await project('first.Demo.1.mode', 'first.Demo.0.mode')).toEqual({ first: { Demo: [{ mode: 'quick' }, { mode: 'strict' }] } });
  for (const keys of [['first.Demo', 'first.Demo.1.mode'], ['first.Demo.1.mode', 'first.Demo']]) {
    expect(await project(...keys)).toEqual({ first: { Demo } });
  }
});

it('recognizes reach only while its declaration is enabled and readable', async () => {
  await new SetupCommand({ tools: 'none', interactive: false }).execute(root);
  const reach = { mode: 'quick', limit: 2 };
  await configure(['one'], { reach, context: 'Shared' });
  expect(await project('context')).toEqual({ context: 'Shared' });
  expect(await project()).not.toHaveProperty('reach');
  await json(1, 'config', 'project', '--select', 'reach');
  await declare('one', 'reach');
  expect((await json(0, 'config', 'check')).data).toMatchObject({ valid: true, effective: { reach }, fields: expect.arrayContaining([expect.objectContaining({ path: 'reach', source: 'explicit', scope: 'extension reach' })]) });
  expect(await project('reach.mode')).toEqual({ reach: { mode: 'quick' } });
  await configure([], { reach });
  expect((await json(1, 'config', 'check')).diagnostics[0]).toMatchObject({ field: 'reach', code: 'INVALID_CONFIG' });
  await configure(['one'], { apply: { defaultIsolation: 'worktree' } });
  await declare('one', 'apply');
  expect(await run('hooks', '--read', 'apply.before')).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('apply.defaultIsolation') });
  expect((await json(1, 'config', 'project')).diagnostics[0].field).toBe('apply.defaultIsolation');
});

it('requires a readable output hook before moving the active Change', async () => {
  const change = path.join(root, '.xirang', 'changes', 'demo');
  await fs.mkdir(change, { recursive: true });
  await fs.writeFile(path.join(change, 'proposal.md'), 'original');
  await declare('one', 'A', { 'archive.after': 'missing.md' });
  await configure(['one'], { hooks: { 'archive.after': ['inline'] } });
  const result = await json(1, 'archive', 'demo', '--abandon', '--yes');
  expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'COMMAND_ERROR', message: expect.stringMatching(/A.*archive.after.*missing.md/) }));
  expect(result.data).toBeUndefined();
  expect(await fs.readFile(path.join(change, 'proposal.md'), 'utf8')).toBe('original');
  expect(await fs.readdir(path.dirname(change))).toEqual(['demo']);
});

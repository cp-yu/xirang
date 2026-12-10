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

it('lists ordered sources and reads current knowledge without regenerating the workbench', async () => {
  const { points } = JSON.parse((await run('--json')).stdout);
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

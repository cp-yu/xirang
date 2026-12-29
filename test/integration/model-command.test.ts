import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { readModelTree } from '../../src/core/model/parser.js';
import { modelRoot } from '../../src/core/model/paths.js';
import { runCLI } from '../helpers/run-cli.js';
import { deltaElementUnit, elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

async function withInteractiveTTY(callback: () => Promise<void>): Promise<void> {
  const originalIsTTY = process.stdin.isTTY;
  Object.defineProperty(process.stdin, 'isTTY', { configurable: true, value: true });
  try {
    await callback();
  } finally {
    Object.defineProperty(process.stdin, 'isTTY', { configurable: true, value: originalIsTTY });
  }
}

const queries = [
  ['show-outline'], ['get-elements', 'root'], ['search-elements', 'root'], ['list-relationships'], ['list-references'],
  ['list-relationship-kinds'], ['show-neighborhood', 'root'],
];
let root: string;
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-model-'));
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'relationships' }, { identity: 'metamodel' }] }));
  await writeChangeDelta(root, 'edit', { 'elements/edit.md': deltaElementUnit({ identity: 'root', parent: null, definition: 'Edited.' }, 'MODIFIED') });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));
const run = (...args: string[]) => runCLI(['model', ...args, '--json'], { cwd: root });

it('reads only the selected source, with no persisted state, collection or locale-dependent ordering', async () => {
  const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null));
  const home = path.join(root, 'private');
  const before = await readModelTree(modelRoot(root));
  try {
    await withInteractiveTTY(async () => {
      for (const args of queries) for (const change of [false, true]) {
        const flags = change ? ['--change', 'edit'] : [];
        const command = ['model', ...args, ...flags];
        const env = { CI: undefined, DO_NOT_TRACK: undefined, HOME: home, USERPROFILE: home, XDG_CONFIG_HOME: home, APPDATA: home };
        const text = await runCLI(command, { cwd: root, env });
        expect(text.exitCode, text.stderr).toBe(0);
        expect(text.stdout.split('\n')[0]).toContain(change ? 'expected (`edit`)' : 'current');
        const json = await runCLI([...command, '--json'], { cwd: root, env });
        expect(json.exitCode, json.stdout).toBe(0);
        expect(JSON.parse(json.stdout).data.source).toEqual(change ? { model: 'expected', change: 'edit' } : { model: 'current' });
        expect(json.stdout).toBe((await run(...args, ...flags)).stdout);
      }
    });
    expect(fetch).not.toHaveBeenCalled();
    expect(await fs.readdir(root)).toEqual(['.xirang']);
    expect(await readModelTree(modelRoot(root))).toEqual(before);
  } finally { fetch.mockRestore(); }
  for (const args of [['search-elements', 'e'], ['show-neighborhood', 'relationships', 'metamodel']]) {
    const projection = (locale: string) => execFileSync(process.execPath, [fileURLToPath(new URL('../../bin/xirang.js', import.meta.url)),
      'model', ...args, '--json'], { cwd: root, env: { ...process.env, LC_ALL: locale, LANG: locale }, encoding: 'utf8' });
    expect(projection('en_US.UTF-8')).toBe(projection('tr_TR.UTF-8'));
  }
});

it('rejects invalid models atomically on every read; a Change can nevertheless repair an empty Section', async () => {
  const damaged = path.join(modelRoot(root), 'elements/metamodel.md');
  const saved = await fs.readFile(damaged);
  for (const sections of ['', '## Contract\n\n### Section: Missing\n\n<!-- pending -->']) {
    await fs.writeFile(damaged, elementUnit({ identity: 'metamodel', sections }));
    for (const args of queries) for (const flags of [[], ['--change', 'edit']]) {
      const result = await run(...args, ...flags);
      expect(result.exitCode, result.stdout).toBe(1);
      expect(JSON.parse(result.stdout).data).toBeUndefined();
      expect(result.stdout).toContain(sections ? 'SECTION_EMPTY' : 'ELEMENT_CONTRACT_MISSING');
    }
  }
  await writeChangeDelta(root, 'repair', { 'elements/fix.md': deltaElementUnit({ identity: 'metamodel',
    sections: '## MODIFIED Sections\n\n### Section: Missing\n\nRestored.' }) });
  expect(JSON.parse((await run('get-elements', 'metamodel', 'relationships', '--change', 'repair')).stdout).data.elements)
    .toMatchObject([{ identity: 'metamodel', contract: { sections: [{ body: 'Restored.' }] } }, { identity: 'relationships' }]);
  await fs.writeFile(damaged, saved);
});

it('does not fall back for archived, unknown or invalid Changes or interpret retired commands as queries', async () => {
  await writeChangeDelta(root, 'archive/old', { 'proposal.md': '# Done' });
  await writeChangeDelta(root, 'bad', { 'elements/invalid.md': 'invalid' });
  for (const args of queries) for (const change of ['old', 'bad', 'absent']) {
    const result = await run(...args, '--change', change);
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    if (change !== 'bad') expect(result.stdout).toContain('CHANGE_UNKNOWN');
  }
  for (const args of [['arch', 'outline'], ['expected', 'edit'], ['model', 'impact', 'root'], ['model', 'snapshot']]) {
    expect((await runCLI(args, { cwd: root })).exitCode).toBe(1);
  }
});

it('distinguishes an empty model from missing identities and ordinary empty results', async () => {
  expect(JSON.parse((await run('list-relationships')).stdout).diagnostics).toBeUndefined();
  await fs.rm(modelRoot(root), { recursive: true });
  await writeProjectModel(root, {});
  await writeChangeDelta(root, 'empty', { '.delta-noop': '' });
  for (const flags of [[], ['--change', 'empty']]) {
    for (const args of queries) {
      const result = await run(...args, ...flags);
      const missing = ['get-elements', 'show-neighborhood'].includes(args[0]);
      expect(result.exitCode).toBe(missing ? 1 : 0);
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject(missing ? { code: 'ELEMENT_UNKNOWN' } : { code: 'MODEL_EMPTY', level: 'info' });
    }
  }
});

import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { deltaElementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

let root: string;
const line = 'x'.repeat(200) + ' Key KEY 🚀';
const sections = '## Contract\n\n### Section: Key rule\n\nKey one key\nKEY two\n\n#### Example\n\n--literal.';
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-retrieval-'));
  await writeProjectModel(root, minimalModel({ elements: [
    { identity: 'a-key', title: 'Key title', definition: 'Outer.\nScope.' },
    { identity: 'Key', parent: 'a-key', tags: ['Key', 'Other'], note: 'Note.\nKey', definition: line, sections },
    { identity: 'b', parent: 'Key', tags: ['Keys'] }, { identity: 'c', parent: 'b' },
    { identity: 'd', parent: 'Key' }, { identity: 'e', tags: [], note: '' },
  ], relationshipKinds: [{ identity: 'other', definition: 'Key must not match.' }] }));
  await writeChangeDelta(root, 'edit', {
    'elements/new.md': deltaElementUnit({ identity: 'new', tags: ['KEY'], parent: 'c' }, 'ADDED'),
    'elements/delete.md': '---\nidentity: d\noperation: REMOVED\n---\n',
  });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));
const run = (...args: string[]) => runCLI(['model', ...args], { cwd: root });
async function data(...args: string[]) {
  const result = await run(args[0], '--json', ...args.slice(1));
  expect(result.exitCode, result.stdout).toBe(0);
  return JSON.parse(result.stdout).data;
}

it('projects only requested complete Elements, in stable order, with optional fields present as authored', async () => {
  const { elements } = await data('get-elements', 'e', 'Key', 'a-key', 'Key');
  expect(elements.map(e => e.identity)).toEqual(['Key', 'a-key', 'e']);
  expect(elements[0]).toEqual({ entity: 'element', identity: 'Key', parent: 'a-key', definition: line, tags: ['Key', 'Other'], note: 'Note.\nKey',
    contract: { sectionCount: 1, sections: [{ title: 'Key rule', body: 'Key one key\nKEY two\n\n#### Example\n\n--literal.' }] } });
  expect(elements[1]).not.toHaveProperty('tags');
  expect(elements[1]).not.toHaveProperty('title');
  expect(elements[2]).toMatchObject({ tags: [], note: '' });
  expect((await run('get-elements', 'Key')).stdout).toContain('### Section: Key rule\n\nKey one key');
  const result = await run('get-elements', 'Key', 'missing', '--json');
  expect(result.exitCode).toBe(1);
  expect(result.stdout).not.toContain(line);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
});

it('ranks every intact matching line by field, identity and content order before limiting', async () => {
  const search = (...args: string[]) => data('search-elements', 'KEY', ...args);
  const all = await search();
  expect(all.matches.map(m => [m.field, m.text])).toEqual([
    ['identity', 'Key'], ['identity', 'a-key'], ['definition', line], ['section', 'Key rule'],
    ['tags', 'Key'], ['tags', 'Keys'], ['body', 'Key one key'], ['body', 'KEY two'], ['note', 'Key'],
  ]);
  expect(all.matches[7]).toMatchObject({ identity: 'Key', line: 2, section: 'Key rule' });
  expect(all.result).toEqual({ total: 9, returned: 9, limit: null, truncated: false });
  for (const limit of [1, 7, 9, 10]) {
    const limited = await search('--limit', String(limit));
    expect(limited.matches).toEqual(all.matches.slice(0, limit));
    expect(limited.result).toEqual({ total: 9, returned: Math.min(limit, 9), limit, truncated: limit < 9 });
  }
  const exact = await search('--tag', 'kEy');
  expect(exact.matches).toEqual(all.matches.filter(m => m.identity === 'Key'));
  expect((await data('search-elements', '--tag', 'key', '--change', 'edit')).matches)
    .toMatchObject([{ identity: 'Key', text: 'Key' }, { identity: 'new', text: 'KEY' }]);
  expect((await data('search-elements', '--', '--literal')).matches).toMatchObject([{ text: '--literal.' }]);
  expect((await data('search-elements', '.*')).matches).toEqual([]);
  expect((await run('search-elements', 'KEY')).stdout).toContain(line);
  expect((await run('search-elements', '.*')).stdout).toContain('show-outline');
});

it('prints one reversible tag per Element but still searches its individual lines', async () => {
  const tag = 'Alpha\nbeta\r"\\n"';
  await writeProjectModel(root, { elements: [{ identity: 'tagged', tags: [tag] }] });
  for (const source of [[], ['--change', 'edit']]) {
    const args = ['search-elements', '--tag', tag.toLowerCase(), ...source];
    expect((await data(...args)).matches).toMatchObject([{ identity: 'tagged', text: tag }]);
    const text = await run(...args);
    expect(text.stdout.trimEnd().split(/\r?\n/).at(-1)).toBe(`tagged:tags:1: ${JSON.stringify(tag)}`);
    expect((await run(...args, 'beta')).stdout).toContain('tagged:tags:2: beta');
  }
});

it.each([false, true])('shows preorder, global counts and exact cutoffs, with root prose only at the root (expected: %s)', async expected => {
  const flags = expected ? ['--change', 'edit'] : [];
  const outline = (...args: string[]) => data('show-outline', ...args, ...flags);
  const tree = await outline();
  expect(tree.selection).toEqual({ root: 'root', ancestors: ['root'], depth: 2, total: 7, shown: 4 });
  expect(tree.elements.map(e => [e.identity, e.hiddenDescendants])).toEqual([['root', 0], ['a-key', 0], ['Key', 3], ['e', 0]]);
  expect(tree.counts).toEqual({ elements: 7, relationships: 0, relationshipKinds: 1 });
  expect(tree.rootContract.sections).toEqual([{ title: 'Default', body: 'Default content.' }]);
  expect((await outline('root', '--depth', '0')).rootContract).toEqual(tree.rootContract);
  const branch = await outline('Key', '--depth', '1');
  expect(branch.selection).toEqual({ root: 'Key', ancestors: ['root', 'a-key', 'Key'], depth: 1, total: 4, shown: expected ? 2 : 3 });
  expect(branch.elements[1].hiddenDescendants).toBe(expected ? 2 : 1);
  expect(branch.elements[0].definition).toBe(line);
  expect(JSON.stringify(branch)).not.toMatch(/tags|note|Contract|Outer|Key one|Key must not match/);
  expect((await outline('Key', '--all-descendants')).elements.map(e => e.identity)).toEqual(['Key', 'b', 'c', expected ? 'new' : 'd']);
  for (const format of ['markdown', 'text']) {
    const output = (await run('show-outline', '--format', format, ...flags)).stdout;
    expect(output).toContain('Outer.\n    Scope.');
    expect(output).toContain('Key (+3)');
    expect(output).toContain('### Section: Default');
  }
});

it('rereads depth, applies explicit overrides and warns on invalid and retired configuration', async () => {
  const config = path.join(root, '.xirang/config.yaml');
  for (const [value, depth, warning] of [['model:\n  outline:\n    depth: 0', 0, false], ['model:\n  outline:\n    depth: -1', 2, true],
    ['architecture:\n  outline:\n    definitionDepth: 1', 2, true]] as const) {
    await fs.writeFile(config, `schema: semantic-model\n${value}\n`);
    for (const flags of [[], ['--change', 'edit']]) {
      const result = await run('show-outline', ...flags, '--json');
      const response = JSON.parse(result.stdout);
      expect(response.data.selection.depth).toBe(depth);
      expect(!!response.diagnostics?.length).toBe(warning);
      expect((await data('show-outline', '--depth', '1', ...flags)).selection.depth).toBe(1);
    }
    expect(await fs.readFile(config, 'utf8')).toContain(value);
  }
});

it.each([['show-outline', '--all-descendants', '--depth', '1'], ['show-outline', '--depth', '-1'], ['show-outline', '--format', 'json'],
  ['show-outline', '--relationships'], ['show-outline', '--metamodel'], ['show-outline', '--kinds'], ['show-outline', '--all'],
  ['search-elements'], ['search-elements', '  '], ['search-elements', '--tag', ''], ['search-elements', 'key', '--limit', '0'],
  ['search-elements', 'key', '--limit', '1.2'], ['get-elements', 'Key', '--contract'], ['get-elements', 'd', '--change', 'edit'],
  ['show-outline', 'new'], ['show-diff'], ['show-diff', '--change', 'edit', '--all']])('rejects invalid or retired arguments: %s %s', async (...args) => {
  const result = await run(...args, '--json');
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
});

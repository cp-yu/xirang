import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

let root: string;
const ab = { source: 'a', kind: 'uses', target: 'b' };
const ac = { ...ab, target: 'c' };
const bc = { source: 'b', kind: 'calls', target: 'c' };
const ca = { ...bc, source: 'c', target: 'a' };
const cc = { ...bc, source: 'c' };
const bd = { source: 'b', target: 'd' };
const db = { source: 'd', target: 'b', section: 'Rule' };
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-graph-'));
  await writeProjectModel(root, minimalModel({
    relationshipKinds: ['uses', 'empty', 'calls'].map(identity => ({ identity, definition: `${identity} [a](element:a)` })),
    relationships: [ca, cc, bc, ac, ab], elements: [
      { identity: 'a', note: '[b](element:b)' }, { identity: 'b', definition: '[d](element:d) [again](element:d)' },
      { identity: 'c' }, { identity: 'd', sections: '## Contract\n\n### Section: Rule\n\n[b](element:b) `[a](element:a)`' },
    ],
  }));
  await writeChangeDelta(root, 'edit', { 'relationships/remove.yaml': 'identity: uses\nrelationships:\n  - operation: REMOVED\n    source: a\n    target: c\n' });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));
const run = (...args: string[]) => runCLI(['model', ...args, '--json'], { cwd: root });
async function data(...args: string[]) {
  const result = await run(...args);
  expect(result.exitCode, result.stdout).toBe(0);
  return JSON.parse(result.stdout).data;
}
const graph = (...args: string[]) => data('show-neighborhood', ...args);

it('separates incidence from induced connections and retains direction, definition and location', async () => {
  const rel = async (...args: string[]) => (await data('list-relationships', ...args)).relationships;
  const ref = async (...args: string[]) => (await data('list-references', ...args)).references;
  expect(await rel()).toEqual([ab, ac, bc, ca, cc]);
  expect(await rel('--element', 'a')).toEqual([ab, ac, ca]);
  expect(await rel('--element', 'a', '--direction', 'in')).toEqual([ca]);
  expect(await rel('--element', 'a', '--direction', 'out', '--relationship-kind', 'uses', '--change', 'edit')).toEqual([ab]);
  expect(await rel('--relationship-kind', 'calls', '--relationship-kind', 'uses', '--element', 'c')).toEqual([ac, bc, ca, cc]);
  expect(await rel('--relationship-kind', 'empty')).toEqual([]);
  expect((await data('list-relationship-kinds')).relationshipKinds).toEqual(['calls', 'empty', 'uses'].map(identity => ({ identity, definition: `${identity} [a](element:a)` })));
  expect(await ref()).toEqual([db, bd]);
  expect(await ref('--element', 'b', '--direction', 'out')).toEqual([bd]);
  expect(await ref('--element', 'b', '--direction', 'in', '--change', 'edit')).toEqual([db]);
  expect(await ref('--element', 'a')).toEqual([]);
});

it('keeps loops, reverse and neighbor connections, but never expands parents or returns paths', async () => {
  const all = await graph('a', '--traversal-direction', 'out');
  expect(all.elements).toEqual([{ identity: 'a', distance: 0 }, { identity: 'b', distance: 1 }, { identity: 'c', distance: 1 }]);
  expect(all.relationships).toEqual([ab, ac, bc, ca, cc]);
  expect(all.counts).toEqual({ relationships: 5, byKind: { uses: 2, calls: 3 } });
  expect(all.references).toEqual([]);
  expect(all).not.toHaveProperty('paths');
  expect((await graph('a', '--traversal-direction', 'in')).relationships).toEqual([ac, ca, cc]);
  expect((await graph('root', '--max-hops', '9007199254740991')).elements).toEqual([{ identity: 'root', distance: 0 }]);
  expect((await graph('a', '--change', 'edit', '--traversal-direction', 'out')).relationships).toEqual([ab]);
});

it('applies Kind restrictions before traversing, including across alternating edges', async () => {
  const flags = ['--change', 'edit', '--traversal-direction', 'out', '--max-hops', '2'];
  const mixed = await graph('a', ...flags, '--edges', 'both', '--relationship-kind', 'uses');
  expect(mixed.elements).toEqual([{ identity: 'a', distance: 0 }, { identity: 'b', distance: 1 }, { identity: 'd', distance: 2 }]);
  expect(mixed.relationships).toEqual([ab]);
  expect(mixed.references).toEqual([db, bd]);
  expect((await graph('a', ...flags, '--edges', 'references')).elements).toHaveLength(1);
  const rel = await graph('a', ...flags, '--relationship-kind', 'uses', '--relationship-kind', 'calls');
  expect(rel.elements[2]).toEqual({ identity: 'c', distance: 2 });
  expect(rel.relationships).toEqual([ab, bc, ca, cc]);
  expect((await graph('b', '--edges', 'references')).references).toEqual([db, bd]);
});

it('computes distance from the nearest distinct start even at zero hops', async () => {
  const zero = await graph('c', 'a', 'c', '--max-hops', '0');
  expect(zero.starts).toEqual(['a', 'c']);
  expect(zero.elements).toEqual([{ identity: 'a', distance: 0 }, { identity: 'c', distance: 0 }]);
  expect(zero.relationships).toEqual([ac, ca, cc]);
  expect((await graph('a', 'd', '--edges', 'both', '--max-hops', '4')).elements.map(e => e.distance)).toEqual([0, 1, 1, 0]);
});

it.each([['list-relationships', '--direction', 'in'], ['list-references', '--direction', 'both'], ['list-references', '--element', 'missing'],
  ['list-relationships', '--relationship-kind', 'unknown'], ['show-neighborhood', 'a', 'unknown'], ['show-neighborhood', 'a', '--max-hops', '-1'],
  ['show-neighborhood', 'a', '--relationship-kind', 'unknown'], ['show-neighborhood', 'a', '--edges', 'references', '--relationship-kind', 'uses'],
  ['show-neighborhood', 'a', '--paths']])('rejects invalid connection requests: %s %s', async (...args) => {
  const result = await run(...args);
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
});

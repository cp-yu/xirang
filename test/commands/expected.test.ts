import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

let root: string;
const run = (...args: string[]) => runCLI(['expected', 'demo', ...args], { cwd: root });
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-expected-'));
  const item = { identity: 'item', sections: '## Specification\n\n### Section: Behavior\n\nSHALL retain context.\nOld detail.\n\n### Section: Stable\n\nSHALL keep this promise.' };
  await writeProjectModel(root, minimalModel({ elements: [item], relationshipKinds: [{ identity: 'item' }] }));
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': elementUnit({ ...item, sections: '## MODIFIED Sections\n\n### Section: Behavior\n\nSHALL retain context.\nNew detail.' }) });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));

it.each([['expected', 'demo'], ['arch', 'validate', '--change', 'demo']])('%s identifies colliding Formal and Delta diagnostics alongside a Plan error', async (...args) => {
  const file = 'elements/broken.md';
  const change = path.join(root, '.xirang/changes/demo');
  const source = '---\nentity: authored-view\nidentity: [broken\n---\n';
  for (const dir of [path.join(root, '.xirang/model'), change]) await fs.writeFile(path.join(dir, file), source);
  await fs.writeFile(path.join(change, 'proposal.md'), Buffer.from([0xff]));
  const text = await runCLI(args, { cwd: root });
  const json = await runCLI([...args, '--json'], { cwd: root });
  expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
  for (const [source, path, line] of [['formal', file, 4], ['delta', file, 4], ['plan', 'proposal.md', 1]]) {
    expect.soft(text.stderr).toContain(source + ':' + path + ':' + line);
    expect.soft(JSON.parse(json.stdout).diagnostics).toContainEqual(expect.objectContaining({ source, path, line }));
  }
});

it('reports an invalid operation without echoing the aliased definition', async () => {
  const file = 'elements/changed.md';
  await writeChangeDelta(root, 'demo', { [file]: '---\nentity: element-declaration\nidentity: item\nkind: capability\ndefinition: &body |\n  PRIVATE\n  other detail\noperation: *body\n---\n' });
  const text = await run();
  const json = await run('--json');
  expect(text.stderr).toContain('delta:' + file + ':8: INVALID_OPERATION');
  expect(JSON.parse(json.stdout).diagnostics[0].repair.field).toEqual(['operation']);
  expect(text.stderr + json.stderr).not.toMatch(/PRIVATE|other detail/);
});

it('omits metadata-only operations from Expected and review without losing a real Section edit', async () => {
  const header = elementUnit({ identity: 'item' }).replace('entity:', 'operation: MODIFIED\nowner: private\nentity:');
  await writeChangeDelta(root, 'demo', {
    'proposal.md': '# Demo',
    'elements/changed.md': header,
    'metamodel/other.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: capability\ncontract: optional\ncontractFormat: private\n---\n',
  });
  expect(JSON.parse((await run('--json')).stdout).data.entries).toEqual([]);
  const selected = await run('element:item', 'capability', '--json');
  expect(JSON.parse(selected.stdout).data.entries).toMatchObject([{ operation: 'UNCHANGED' }, { operation: 'UNCHANGED' }]);
  expect(selected.stdout).not.toContain('private');
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': header + '\n## MODIFIED Sections\n\n### Section: Behavior\nSHALL adapt.\n' });
  const review = await runCLI(['show', 'demo', '--review', '--json'], { cwd: root });
  expect(review.stdout).not.toContain('private');
  expect(JSON.parse(review.stdout).data.sources).toMatchObject([
    { path: 'elements/changed.md', entries: [{ entity: 'section', identity: 'item#Behavior', operation: 'MODIFIED' }] },
    { path: 'metamodel/other.md', entries: [] },
  ]);
});

it('indexes a section-only change without prose; selected content retains context exactly once', async () => {
  const index = await run();
  expect(index.exitCode, index.stderr).toBe(0);
  expect(index.stdout).toContain('~ Behavior');
  expect(index.stdout.trim().split('\n')).toHaveLength(1);
  expect(index.stdout).not.toMatch(/detail|promise/);
  const detail = await run('element:item', 'root');
  expect(detail.exitCode, detail.stderr).toBe(0);
  expect(detail.stdout.match(/SHALL retain context\./g)).toHaveLength(1);
  expect(detail.stdout).toContain('-Old detail.\n+New detail.');
  expect(detail.stdout).toContain('SHALL keep this promise.');
  const all = JSON.parse((await run('--all', '--json')).stdout).data;
  expect(all.entries.map((e: {identity:string}) => e.identity)).toEqual(['item']);
  expect(all.entries[0].sections[0]).toMatchObject({title:'Behavior', operation:'MODIFIED', before:expect.stringContaining('Old detail.'), after:expect.stringContaining('New detail.')});
});

it.each([['item'], ['root', 'unknown'], ['root', '--all']])('rejects %j without partial output', async (...args) => {
  const result = await run(...args, '--json');
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics[0].message).toMatch(/element:item.*relationship-kind:item|unknown|--all/);
});

it('uses the same compiler on an initialized empty model and returns zero entries for an empty Delta', async () => {
  await fs.rm(path.join(root, '.xirang', 'model'), { recursive: true });
  const dir = path.join(root, '.xirang', 'changes', 'demo');
  await fs.rm(path.join(dir, 'elements'), { recursive: true });
  await fs.writeFile(path.join(dir, '.delta-noop'), '');
  const empty = await run();
  expect(empty.exitCode, empty.stderr).toBe(0);
  expect(empty.stdout.trim()).not.toBe('');
  expect(empty.stdout).not.toMatch(/\d|^[+~-] /m);
  expect(JSON.parse((await run('--json')).stdout).data).toEqual({ entries: [] });
  await fs.rm(path.join(dir, '.delta-noop'));
  await writeChangeDelta(root, 'demo', {
    'elements/root.md': elementUnit({ identity: 'root', parent: null, kind: 'project' }).replace('entity:', 'operation: ADDED\nentity:'),
    'metamodel/project.md': '---\noperation: ADDED\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\nShared kind semantics.\n',
  });
  expect(JSON.parse((await run('--all', '--json')).stdout).data).toMatchObject({ entries: expect.arrayContaining([
    expect.objectContaining({ entity: 'element-kind', after: expect.objectContaining({ body: 'Shared kind semantics.' }) }),
    expect.objectContaining({ entity: 'element', after: expect.objectContaining({ parent: null }), children: [] }),
  ]) });
});

it('keeps removed Element content, including its Contract, and the complete relationship tuple', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', sections: '## Specification\n\n### Section: Old\n\nSHALL keep original body.' }], relationshipKinds: [{ identity: 'item' }], relationships: [{ source: 'root', kind: 'item', target: 'item' }] }));
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: item\n---\n',
    'relationships/old.yaml': 'relationships:\n  - operation: REMOVED\n    source: root\n    kind: item\n    target: item\n',
    'views/new.md': '---\noperation: ADDED\nentity: authored-view\nidentity: overview\ninclude: "*"\n---\n',
  });
  const all = await run('--all');
  expect(all.exitCode, all.stderr).toBe(0);
  expect(all.stdout).toContain('-SHALL keep original body.');
  const entries = JSON.parse((await run('--json')).stdout).data.entries;
  expect(entries).toContainEqual(expect.objectContaining({ source: 'root', kind: 'item', target: 'item', operation: 'REMOVED' }));
  const detail = JSON.parse((await run('overview', 'relationship-kind:item', 'root', '--json')).stdout).data.entries;
  expect(detail.map((e: {entity:string}) => e.entity)).toEqual(['authored-view', 'relationship-kind', 'element']);
  expect(detail[2].children).toEqual([]);
});

it('preserves trailing spaces in multiline declaration and view field diffs', async () => {
  const before = 'first line\nlast line';
  const view = (title: string) => `---\nentity: authored-view\nidentity: overview\ninclude: "*"\ntitle: ${JSON.stringify(title)}\n---\n`;
  const modified = (unit: string) => unit.replace('entity:', 'operation: MODIFIED\nentity:');
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition: before }] }));
  await fs.writeFile(path.join(root, '.xirang', 'model', 'views', 'overview.md'), view(before));
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': modified(elementUnit({ identity: 'item', definition: before + '  ' })),
    'views/change.md': modified(view(before + '  ')),
  });
  for (const id of ['element:item', 'overview']) {
    const detail = await run(id);
    expect(detail.exitCode, detail.stderr).toBe(0);
    expect(detail.stdout).toMatch(/^- +last line\n\+ +last line {2}$/m);
  }
});

it('rejects a duplicate Delta operation before emitting an index', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/conflict.md': await fs.readFile(path.join(root, '.xirang', 'changes', 'demo', 'elements', 'changed.md'), 'utf8') });
  const result = await run('--json');
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics.length).toBeGreaterThan(0);
});

// Observe both OS pipes: YAML can emit process warnings outside an in-process CLI capture.
const builtExpected = (...args: string[]) => spawnSync(process.execPath, [
  fileURLToPath(new URL('../../bin/xirang.js', import.meta.url)), 'expected', 'demo', ...args, '--json',
], { cwd: root, encoding: 'utf8' });

it('keeps the unknown-tag warning and the invalid operation together on the JSON error channel', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': elementUnit({ identity: 'item' })
    .replace('entity:', 'operation: !MODIFIED\nentity:') });
  const result = builtExpected();
  expect(result.status).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics).toEqual(expect.arrayContaining([
    expect.objectContaining({ level: 'warning', message: expect.stringContaining('!MODIFIED') }),
    expect.objectContaining({ level: 'error', code: 'INVALID_OPERATION' }),
  ]));
});

it('separates a successful projection from structured Formal YAML warnings', async () => {
  await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'),
    elementUnit({ identity: 'root', kind: 'project', parent: null }).replace('title: "root"', 'title: !important Root'));
  const result = builtExpected('root');
  expect(result.status, result.stderr).toBe(0);
  expect(JSON.parse(result.stdout).data.entries[0].after.title).toBe('Root');
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
    level: 'warning', source: 'formal', message: expect.stringContaining('!important'),
  }));
});

it('reports unsupported relationship collection keys without leaking a YAML conversion notice', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/bad.yaml': 'relationships: []\n? [unexpected, key]\n: value\n' });
  const result = builtExpected('--all');
  expect(result.status).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD' }));
});

it('retains a relationship tag warning when identity selection subsequently fails', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/new.yaml':
    'relationships:\n  - operation: ADDED\n    source: root\n    kind: !vendor item\n    target: item\n' });
  for (const id of ['missing', 'item']) {
    const result = builtExpected(id);
    expect(result.status).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ source: 'delta', code: 'TAG_RESOLVE_FAILED' }));
    expect(result.stdout).toContain(id);
  }
});

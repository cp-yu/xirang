import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import filesystem, { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { parseSemanticModel } from '../../src/core/model/parser.js';
import { outsideProject } from '../../src/core/model/export.js';
import { runCLI } from '../helpers/run-cli.js';

let root: string;
const run = (...args: string[]) => runCLI(['expected', 'demo', ...args], { cwd: root });
beforeEach(async () => {
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-expected-'));
  const item = { identity: 'item', sections: '## Contract\n\n### Section: Behavior\n\nSHALL retain context.\nOld detail.\n\n### Section: Stable\n\nSHALL keep this promise.' };
  await writeProjectModel(root, minimalModel({ elements: [item], relationshipKinds: [{ identity: 'item' }] }));
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': elementUnit({ ...item, sections: '## MODIFIED Sections\n\n### Section: Behavior\n\nSHALL retain context.\nNew detail.' }) });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));

it('identifies colliding current Semantic Model and Delta diagnostics alongside a Plan error', async () => {
  const file = 'elements/broken.md';
  const change = path.join(root, '.xirang', 'changes', 'demo');
  const source = '---\nentity: element-kind\nidentity: [broken\n---\n';
  for (const dir of [path.join(root, '.xirang', 'model'), change]) await fs.writeFile(path.join(dir, file), source);
  await fs.writeFile(path.join(change, 'proposal.md'), Buffer.from([0xff]));
  const text = await run();
  const json = await run('--json');
  expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
  for (const [source, path, line] of [['current', file, 4], ['delta', file, 4], ['plan', 'proposal.md', 1]]) {
    expect.soft(text.stderr).toContain(source + ':' + path + ':' + line);
    expect.soft(JSON.parse(json.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ kind: source, file: path, line }) }));
  }
});

it('reports an invalid operation without echoing the aliased definition', async () => {
  const file = 'elements/changed.md';
  await writeChangeDelta(root, 'demo', { [file]: '---\nentity: element-declaration\nidentity: item\nkind: capability\ndefinition: &body |\n  PRIVATE\n  other detail\noperation: *body\n---\n' });
  const text = await run();
  const json = await run('--json');
  expect(text.stderr).toContain('delta:' + file + ':8: DELTA_OPERATION_INVALID');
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
  expect(JSON.parse((await run('--json')).stdout).data.objects).toEqual([]);
  const selected = await run('element:item', 'capability', '--json');
  expect(JSON.parse(selected.stdout).data.objects).toMatchObject([{ operation: 'UNCHANGED' }, { operation: 'UNCHANGED' }]);
  expect(selected.stdout).not.toContain('private');
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': header + '\n## MODIFIED Sections\n\n### Section: Behavior\nSHALL adapt.\n' });
  const review = await runCLI(['show', 'demo', '--editor', '--json'], { cwd: root });
  expect(review.stdout).not.toContain('private');
  expect(JSON.parse(review.stdout).data.sources).toMatchObject([
    { path: 'elements/changed.md', entries: [{ entity: 'section', identity: 'item#Behavior', operation: 'MODIFIED' }] },
    { path: 'metamodel/other.md', entries: [] },
  ]);
});

it('indexes a section-only change without prose; selected content retains context exactly once', async () => {
  const index = await run();
  expect(index.exitCode, index.stderr).toBe(0);
  expect(index.stdout).toContain('~ element item');
  expect(index.stdout).toContain('declaration: unchanged');
  expect(index.stdout).toContain('~ Behavior');
  expect(index.stdout).not.toMatch(/detail|promise|parent:/);
  expect(JSON.parse((await run('--json')).stdout).data).toEqual({ change: 'demo', counts: { objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0, parentChanges: 0 }, objects: [{
    entity: 'element', identity: 'item', operation: 'MODIFIED',
    change: { declaration: [], sections: [{ title: 'Behavior', operation: 'MODIFIED' }] },
  }] });

  const detail = await run('element:item', 'root');
  expect(detail.exitCode, detail.stderr).toBe(0);
  expect(detail.stdout.match(/SHALL retain context\./g)).toHaveLength(1);
  expect(detail.stdout.match(/^### .*Behavior$/gm)).toHaveLength(1);
  expect(detail.stdout).toContain('-Old detail.\n+New detail.');
  expect(detail.stdout).toContain('SHALL keep this promise.');
  const selectedData = JSON.parse((await run('element:item', '--json')).stdout).data;
  expect(selectedData).not.toHaveProperty('counts');
  const selected = selectedData.objects[0];
  expect(selected.target.sections).toContainEqual({ title: 'Stable', operation: 'UNCHANGED', content: 'SHALL keep this promise.' });

  const [all] = JSON.parse((await run('--all', '--json')).stdout).data.objects;
  expect(all).toMatchObject({ identity: 'item', change: { sections: [
    { title: 'Behavior', operation: 'MODIFIED', before: 'SHALL retain context.\nOld detail.' },
  ] } });
  expect(all.target.sections).toEqual([
    { title: 'Behavior', operation: 'MODIFIED', content: 'SHALL retain context.\nNew detail.' },
    { title: 'Stable', operation: 'UNCHANGED', included: false },
  ]);
  const textAll = await run('--all');
  expect(textAll.stdout).toContain('Stable');
  expect(textAll.stdout).not.toContain('SHALL keep this promise.');
});

it.each([
  { args: ['item'], code: 'IDENTITY_AMBIGUOUS', candidates: ['element:item', 'relationship-kind:item'] },
  { args: ['root', 'rooot'], code: 'IDENTITY_UNKNOWN', candidates: ['root'] },
  { args: ['root', '--export', 'out'], code: 'ARGUMENT_INVALID' },
  { args: ['--all', '--export', 'out'], code: 'ARGUMENT_INVALID' },
  { args: ['root', '--all'], code: 'ARGUMENT_INVALID' },
])('rejects $code without partial output', async ({ args, code, candidates }) => {
  const result = await run(...args, '--json');
  expect(result.exitCode).toBe(1);
  const response = JSON.parse(result.stdout);
  expect(response.data).toBeUndefined();
  expect(response.diagnostics[0]).toMatchObject({ code });
  if (args.includes('--export')) expect(response.diagnostics[0].message).toContain('cannot be combined');
  if (code === 'IDENTITY_AMBIGUOUS') expect(response.diagnostics[0].candidates).toEqual(candidates);
  if (code === 'IDENTITY_UNKNOWN') expect(response.diagnostics[0].candidates[0]).toBe(candidates?.[0]);
});

it('uses the same compiler on an initialized empty model and returns zero entries for an empty Delta', async () => {
  await fs.rm(path.join(root, '.xirang', 'model'), { recursive: true });
  const dir = path.join(root, '.xirang', 'changes', 'demo');
  await fs.rm(path.join(dir, 'elements'), { recursive: true });
  await fs.writeFile(path.join(dir, '.delta-noop'), '');
  const empty = await run();
  expect(empty.exitCode, empty.stderr).toBe(0);
  expect(empty.stdout).toContain('counts: objects=0 ADDED=0 MODIFIED=0 REMOVED=0 parentChanges=0');
  expect(JSON.parse((await run('--json')).stdout).data).toEqual({ change: 'demo', counts: { objects: 0, ADDED: 0, MODIFIED: 0, REMOVED: 0, parentChanges: 0 }, objects: [] });
  await fs.rm(path.join(dir, '.delta-noop'));
  await writeChangeDelta(root, 'demo', {
    'elements/root.md': elementUnit({ identity: 'root', parent: null, kind: 'project' }).replace('entity:', 'operation: ADDED\nentity:'),
    'metamodel/project.md': '---\noperation: ADDED\nentity: element-kind\nidentity: project\ncontract: optional\nroot: true\n---\nShared kind semantics.\n',
  });
  expect((await run()).stdout).toContain('  + parent: (none)');
  expect(JSON.parse((await run('--json')).stdout).data).toMatchObject({ counts: { parentChanges: 1 }, objects: [
    { entity: 'element', change: { parent: { after: null } } }, { entity: 'element-kind' },
  ] });
  expect(JSON.parse((await run('--all', '--json')).stdout).data).toMatchObject({ objects: expect.arrayContaining([
    expect.objectContaining({ entity: 'element-kind', operation: 'ADDED', target: expect.objectContaining({ body: 'Shared kind semantics.' }) }),
    expect.objectContaining({ entity: 'element', operation: 'ADDED', target: expect.objectContaining({ declaration: expect.objectContaining({ parent: null }) }), hierarchy: { basis: 'expected', parent: null, children: [] } }),
  ]) });
});

it('keeps removed Element content, including its Contract, and the complete relationship tuple', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', sections: '## Contract\n\n### Section: Old\n\nSHALL keep original body.' }], relationshipKinds: [{ identity: 'item' }], relationships: [{ source: 'root', kind: 'item', target: 'item' }] }));
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: item\n---\n',
    'relationships/old.yaml': 'relationships:\n  - operation: REMOVED\n    source: root\n    kind: item\n    target: item\n',
  });
  const all = await run('--all');
  expect(all.exitCode, all.stderr).toBe(0);
  expect(all.stdout).toContain('-SHALL keep original body.');
  const entries = JSON.parse((await run('--json')).stdout).data.objects;
  expect(entries[0].change.parent).toEqual({ before: 'root' });
  expect((await run()).stdout).toContain('  - parent: root');
  expect(entries).toContainEqual(expect.objectContaining({ source: 'root', kind: 'item', target: 'item', operation: 'REMOVED' }));
  const detail = JSON.parse((await run('relationship-kind:item', 'root', '--json')).stdout).data.objects;
  expect(detail.map((e: {entity:string}) => e.entity)).toEqual(['relationship-kind', 'element']);
  expect(detail[1].hierarchy).toEqual({ basis: 'expected', parent: null, children: [{ identity: 'item', membership: 'removed' }] });
});

it('counts added, modified and removed objects the same way as show without listing bodies', async () => {
  const relationshipFile = path.posix.join('relationships', 'item.yaml');
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'item', sections: '## Contract\n\n### Section: Behavior\n\nOld private body.' }],
    relationshipKinds: [{ identity: 'item' }],
    relationships: [{ source: 'root', kind: 'item', target: 'item' }],
  }));
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'changed.md')]: elementUnit({ identity: 'item', sections:
      '## MODIFIED Sections\n\n### Section: Behavior\n\nNew private body.\n\n## ADDED Sections\n\n### Section: More\n\nOther private body.' }),
    [path.posix.join('elements', 'new.md')]: elementUnit({ identity: 'new' }).replace(/^---/, '---\noperation: ADDED'),
    [relationshipFile]: 'relationships:\n  - operation: REMOVED\n    source: root\n    kind: item\n    target: item\n',
  });

  const expected = await run('--json');
  const show = await runCLI(['show', 'demo', '--json'], { cwd: root });
  const text = await run();
  expect(expected.exitCode, expected.stderr).toBe(0);
  expect(show.exitCode, show.stderr).toBe(0);
  expect(text.exitCode, text.stderr).toBe(0);
  const { counts, objects } = JSON.parse(expected.stdout).data;
  expect(counts).toEqual({ objects: 3, ADDED: 1, MODIFIED: 1, REMOVED: 1, parentChanges: 1 });
  expect(JSON.parse(show.stdout).data).toMatchObject({ counts, objects });
  expect(text.stdout.split('\n').slice(0, 2)).toEqual([
    expect.stringMatching(/^Expected changes — demo/),
    'counts: objects=3 ADDED=1 MODIFIED=1 REMOVED=1 parentChanges=1',
  ]);
  for (const output of [expected.stdout, text.stdout]) expect(output).not.toMatch(/private body|Definition of new/);
});

it('reports a rejected Relationship operation with a tuple, never its internal key', async () => {
  await writeChangeDelta(root, 'demo', { [path.posix.join('relationships', 'links.yaml')]:
    'relationships:\n  - operation: REMOVED\n    source: root\n    kind: item\n    target: item\n' });
  const text = await run();
  const json = await run('--json');
  expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
  expect(text.stderr).not.toContain('\0');
  expect(text.stderr).toContain('root --item--> item');
  expect(json.stdout).not.toContain('\\u0000');
  expect(JSON.parse(json.stdout).diagnostics).toMatchObject([{
    code: 'DELTA_REMOVED_TARGET_MISSING', relationship: { source: 'root', kind: 'item', target: 'item' },
  }]);
});

it('does not label a Section as modified just because its preceding Section was removed', async () => {
  await writeChangeDelta(root, 'demo', { [path.posix.join('elements', 'changed.md')]: elementUnit({ identity: 'item',
    sections: '## REMOVED Sections\n\n### Section: Behavior',
  }) });
  const result = await run('--all', '--json');
  expect(result.exitCode, result.stderr).toBe(0);
  const [item] = JSON.parse(result.stdout).data.objects;
  expect(item.change.sections).toEqual([{ title: 'Behavior', operation: 'REMOVED', before: expect.any(String) }]);
  expect(item.target.sections).toEqual([{ title: 'Stable', operation: 'UNCHANGED', included: false }]);
});

it('renders shared field lines only once when a value becomes multiline', async () => {
  const before = 'Context: still literal  ';
  const after = `${before}\nAdded line`;
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition: before }] }));
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'changed.md')]: elementUnit({ identity: 'item', definition: after })
      .replace('entity:', 'operation: MODIFIED\nentity:'),
  });
  const detail = await run('element:item');
  expect(detail.exitCode, detail.stderr).toBe(0);
  const lines = detail.stdout.split('\n');
  expect(lines.filter(line => line.includes(before))).toHaveLength(1);
  expect(lines).toContainEqual(expect.stringMatching(/^ +Context: still literal {2}$/));
  expect(lines).toContainEqual(expect.stringMatching(/^\+ +Added line$/));
});

it('preserves trailing spaces in multiline Declaration field diffs', async () => {
  const before = 'first line\nlast line';
  const modified = (unit: string) => unit.replace('entity:', 'operation: MODIFIED\nentity:');
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition: before }] }));
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': modified(elementUnit({ identity: 'item', definition: before + '  ' })),
  });
  const detail = await run('element:item');
  expect(detail.exitCode, detail.stderr).toBe(0);
  expect(detail.stdout).toMatch(/^- +last line\n\+ +last line {2}$/m);
  const [json] = JSON.parse((await run('element:item', '--json')).stdout).data.objects;
  expect(json.change.before.definition).toBe(before);
  expect(json.target.declaration.definition).toBe(before + '  ');
});

it('rejects a duplicate Delta operation before emitting an index', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/conflict.md': await fs.readFile(path.join(root, '.xirang', 'changes', 'demo', 'elements', 'changed.md'), 'utf8') });
  const result = await run('--json');
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [expect.objectContaining({ code: 'DELTA_OPERATION_CONFLICT' })] });
  expect(JSON.parse(result.stdout)).not.toHaveProperty('data');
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
    expect.objectContaining({ level: 'error', code: 'DELTA_OPERATION_INVALID' }),
  ]));
});

it('separates a successful projection from structured current Semantic Model YAML warnings', async () => {
  await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'),
    elementUnit({ identity: 'root', kind: 'project', parent: null }).replace(/^definition:.*$/m, 'definition: !important Root'));
  const result = builtExpected('root');
  expect(result.status, result.stderr).toBe(0);
  expect(JSON.parse(result.stdout).data.objects[0].target.declaration).toEqual({
    kind: 'project', parent: null, definition: 'Root',
  });
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
    level: 'warning', scope: expect.objectContaining({ kind: 'current', file: path.posix.join('elements', 'root.md') }), message: expect.stringContaining('!important'),
  }));
});

it('reports unsupported relationship collection keys without leaking a YAML conversion notice', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/bad.yaml': 'relationships: []\n? [unexpected, key]\n: value\n' });
  const result = builtExpected('--all');
  expect(result.status).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED' }));
});

it('retains a relationship tag warning when identity selection subsequently fails', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/new.yaml':
    'relationships:\n  - operation: ADDED\n    source: root\n    kind: !vendor item\n    target: item\n' });
  for (const id of ['missing', 'item']) {
    const result = builtExpected(id);
    expect(result.status).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ kind: 'delta' }), code: 'TAG_RESOLVE_FAILED' }));
    expect(result.stdout).toContain(id);
  }
});


it('separates membership changes from changes to the parent or its children', async () => {
  await writeProjectModel(root, minimalModel({ elements: [
    { identity: 'item' }, { identity: 'moved', parent: 'item' }, { identity: 'stays', parent: 'item' },
  ] }));
  const unit = (operation: string, identity: string, parent: string) =>
    elementUnit({ identity, parent }).replace('entity:', `operation: ${operation}\nentity:`);
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'changed.md')]: unit('ADDED', 'new', 'item'),
    [path.posix.join('elements', 'moved.md')]: unit('MODIFIED', 'moved', 'root'),
  });
  const index = JSON.parse((await run('--json')).stdout).data;
  expect(index.counts.parentChanges).toBe(2);
  expect(index.objects.map((o: { change: { parent: unknown } }) => o.change.parent)).toEqual([
    { before: 'item', after: 'root' }, { after: 'item' },
  ]);
  const text = (await run()).stdout;
  expect(text).toContain('  ~ parent: item -> root');
  expect(text).toContain('  + parent: item');
  expect(JSON.parse((await run('moved', '--json')).stdout).data.objects[0].change).toMatchObject({
    parent: { before: 'item', after: 'root' }, before: { parent: 'item' },
  });
  const detail = await run('element:item', '--json');
  expect(detail.exitCode, detail.stderr).toBe(0);
  expect(JSON.parse(detail.stdout).data.objects[0]).toMatchObject({
    operation: 'UNCHANGED', change: { declaration: [], sections: [] },
    hierarchy: { basis: 'expected', parent: 'root', children: [
      { identity: 'moved', membership: 'removed' }, { identity: 'new', membership: 'added' },
      { identity: 'stays', membership: 'unchanged' },
    ] },
  });
  expect((await run('element:item')).stdout).toContain('moved(-), new(+), stays');
});

it('exports the complete target outside the project and reports its absolute path', async ({ onTestFinished }) => {
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-snapshot-'));
  onTestFinished(() => fs.rm(outside, { recursive: true, force: true }));
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'extra.md')]: elementUnit({ identity: '.extra' }).replace('entity:', 'operation: ADDED\nentity:'),
  });
  const directory = path.join(await fs.realpath(outside), 'missing', 'snapshot');
  const result = await run('--export', path.relative(await fs.realpath(root), directory), '--json');
  expect(result.exitCode, result.stdout).toBe(0);
  expect(JSON.parse(result.stdout).data).toEqual({ change: 'demo', directory });
  const read = (...parts: string[]) => fs.readFile(path.join(directory, ...parts), 'utf8');
  expect((await parseSemanticModel(directory)).model.elements.map(e => e.declaration.identity).sort()).toEqual(['.extra', 'item', 'root']);
  const item = await read('elements', 'item.md');
  expect(item).toContain('New detail.');
  expect(item).not.toContain('Old detail.');
  expect(item).toContain('SHALL keep this promise.');
  expect(await read('elements', 'root.md')).toContain('Project root definition.');
  expect(await read('metamodel', 'item.md')).toContain('relationship-kind');
  expect(await read('relationships', 'item.yaml')).toContain('relationships: []');
  const empty = path.join(outside, 'empty');
  await fs.mkdir(empty);
  const text = await run('--export', empty);
  expect(text.stdout.trimEnd()).toBe(`Expected Semantic Model — demo\ndirectory: ${empty}`);
});

it('refuses unsafe destinations and does not start an export on a compilation error', async ({ onTestFinished }) => {
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-snapshot-'));
  onTestFinished(() => fs.rm(outside, { recursive: true, force: true }));
  const link = path.join(outside, 'link');
  const file = path.join(outside, 'keep');
  await fs.symlink(root, link, 'junction');
  await fs.writeFile(file, 'original');
  for (const directory of [path.join(root, 'out'), path.join(link, 'out', 'nested'), outside, file, path.join(file, 'snapshot')]) {
    const rejected = await run('--export', directory, '--json');
    expect(rejected.exitCode).toBe(1);
    const response = JSON.parse(rejected.stdout);
    expect(response.data).toBeUndefined();
    const message = response.diagnostics[0].message;
    expect(message).toContain(`\`${directory}\``);
    expect(message.split(directory)).toHaveLength(2);
  }
  expect(await fs.readFile(file, 'utf8')).toBe('original');
  expect(await fs.readdir(root)).toEqual(['.xirang']);
  await writeChangeDelta(root, 'demo', { [path.posix.join('elements', 'broken.md')]: 'broken' });
  const result = await run('--export', path.join(outside, 'new', 'snapshot'));
  expect(result).toMatchObject({ exitCode: 1, stdout: '' });
  expect((await fs.readdir(outside)).sort()).toEqual(['keep', 'link']);
});

it('checks Windows containment across case, sibling prefixes and drive boundaries', () => {
  const win = path.win32;
  const project = win.join('C:\\', 'work', 'app');
  expect(outsideProject(project, project, win)).toBe(false);
  expect(outsideProject(project, win.join(project.toUpperCase(), 'out'), win)).toBe(false);
  expect(outsideProject(project, win.join('C:\\', 'work', 'app-other'), win)).toBe(true);
  expect(outsideProject(project, win.join('D:\\', 'out'), win)).toBe(true);
});

it.for([false, true])('rolls back partial writes without removing foreign files (collision: %s)', async (collision, { onTestFinished }) => {
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-snapshot-'));
  onTestFinished(() => fs.rm(outside, { recursive: true, force: true }));
  const directory = path.join(await fs.realpath(outside), 'new', 'snapshot');
  const other = path.join(directory, 'elements', 'root.md');
  const write = filesystem.writeFileSync;
  let files = 0;
  const spy = vi.spyOn(filesystem, 'writeFileSync').mockImplementation((fd, data, options) => {
    if (typeof fd === 'number') {
      if (++files === 1 && collision) write(other, 'foreign');
      if (files === 2) {
        write(fd, 'partial');
        throw new Error('disk full');
      }
    }
    write(fd, data, options);
  });
  onTestFinished(() => spy.mockRestore());
  const result = await run('--export', directory);
  expect(result).toMatchObject({ exitCode: 1, stdout: '' });
  expect(result.stderr).toContain('MODEL_EXPORT_FAILED');
  if (collision) {
    expect(files).toBe(1);
    expect(result.stderr).toContain(`\`${other}\``);
    expect(result.stderr).toContain(`\`${path.dirname(other)}\``);
    expect(result.stderr).toContain('cannot clean up');
    expect(await fs.readFile(other, 'utf8')).toBe('foreign');
    expect(await fs.readdir(path.dirname(other))).toEqual(['root.md']);
  } else {
    expect(result.stderr).toContain('disk full');
    expect(await fs.readdir(outside)).toEqual([]);
  }
});

it('distinguishes removing the old root from moving a child to the root', async () => {
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'old.md')]: '---\noperation: REMOVED\nentity: element-declaration\nidentity: root\n---\n',
    [path.posix.join('elements', 'changed.md')]: elementUnit({ identity: 'item', kind: 'project', parent: null })
      .replace('entity:', 'operation: MODIFIED\nentity:'),
  });
  const text = await run();
  expect(text.exitCode, text.stderr).toBe(0);
  expect(text.stdout).toContain('  - parent: (none)');
  expect(text.stdout).toContain('  ~ parent: root -> (none)');
  const { counts, objects } = JSON.parse((await run('--json')).stdout).data;
  expect(counts.parentChanges).toBe(2);
  expect(objects[0].change.parent).toEqual({ before: 'root', after: null });
  expect(objects[1].change.parent).toEqual({ before: null });
});

it('round-trips identities that cannot share portable snapshot filenames', async ({ onTestFinished }) => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-names-'));
  onTestFinished(() => fs.rm(out, { recursive: true, force: true }));
  const long = 'a'.repeat(253);
  const kind = 'b'.repeat(253);
  const link = 'c'.repeat(253);
  const added = (identity: string) => elementUnit({ identity, kind }).replace('entity:', 'operation: ADDED\nentity:');
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'long.md')]: added(long),
    [path.posix.join('elements', 'device.md')]: added('CON'),
    [path.posix.join('elements', 'case.md')]: added('ITEM'),
    [path.posix.join('metamodel', 'kind.md')]: `---\nentity: element-kind\nidentity: ${kind}\noperation: ADDED\ncontract: optional\n---\n`,
    [path.posix.join('metamodel', 'link.md')]: `---\nentity: relationship-kind\nidentity: ${link}\noperation: ADDED\n---\n`,
    [path.posix.join('relationships', 'edge.yaml')]: `relationships:\n  - operation: ADDED\n    source: ${long}\n    kind: ${link}\n    target: CON\n`,
  });
  const result = await run('--export', out);
  expect(result.exitCode, result.stderr).toBe(0);
  const { model, diagnostics } = await parseSemanticModel(out);
  expect(diagnostics).toEqual([]);
  expect(model.elements.map(e => e.declaration.identity).sort()).toEqual(['CON', 'ITEM', long, 'item', 'root']);
  expect(model.elementKinds.map(k => k.identity)).toContain(kind);
  expect(model.relationshipKinds.map(k => k.identity)).toContain(link);
  expect(model.relationships).toEqual([{ source: long, kind: link, target: 'CON' }]);
  const names = (await fs.readdir(path.join(out, 'elements'))).map(name => name.toLowerCase());
  expect(new Set(names).size).toBe(5);
  expect(names).not.toContain('con.md');
});

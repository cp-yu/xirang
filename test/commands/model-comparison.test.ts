import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import filesystem, { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { deltaElementUnit, elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import { parseSemanticModel } from '../../src/core/model/parser.js';
import { outsideProject } from '../../src/core/model/export.js';
import { runCLI } from '../helpers/run-cli.js';

let root: string;
const run = (...args: string[]) => runCLI(['model', 'show-diff', '--change', 'demo', ...args], { cwd: root });
const snapshot = (...args: string[]) => runCLI(['model', 'export-snapshot', '--change', 'demo', ...args], { cwd: root });
beforeEach(async () => {
  root = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xr-expected-')));
  const item = { identity: 'item', sections: '## Contract\n\n### Section: Behavior\n\nSHALL retain context.\nOld detail.\n\n### Section: Stable\n\nSHALL keep this promise.' };
  await writeProjectModel(root, minimalModel({ elements: [item], relationshipKinds: [{ identity: 'item' }] }));
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': deltaElementUnit({ ...item, sections: '## MODIFIED Sections\n\n### Section: Behavior\n\nSHALL retain context.\nNew detail.' }) });
});
afterEach(() => fs.rm(root, { recursive: true, force: true }));

it('distinguishes an absent parent from an Element named null when changing roots', async () => {
  await writeProjectModel(root, { elements: [{ identity: '"null"', fileName: 'other' }] });
  await writeChangeDelta(root, 'demo', {
    'elements/root.md': '---\nidentity: root\noperation: MODIFIED\nparent: "null"\n---\n',
    'elements/other.md': '---\nidentity: "null"\noperation: MODIFIED\nparent: null\n---\n',
  });
  const text = await run('root', 'null');
  expect(text.stdout).toContain('-parent: (none)\n+parent: null');
  expect(text.stdout).toContain('-parent: root\n+parent: (none)');
  expect((await run('root', '--summary')).stdout).toContain('parent: (none) -> null');
  expect(JSON.parse((await run('root', '--json')).stdout).data.objects[0].change.parent).toEqual({ before: null, after: 'null' });
});

it('identifies colliding current Semantic Model and Delta diagnostics alongside a Plan error', async () => {
  const file = 'elements/broken.md';
  const change = path.join(root, '.xirang', 'changes', 'demo');
  const source = '---\ndefinition: Broken.\nidentity: [broken\n---\n';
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
  await writeChangeDelta(root, 'demo', { [file]: '---\nidentity: item\ndefinition: &body |\n  PRIVATE\n  other detail\noperation: *body\n---\n' });
  const text = await run();
  const json = await run('--json');
  expect(text.stderr).toContain('delta:' + file + ':6: DELTA_OPERATION_INVALID');
  expect(JSON.parse(json.stdout).diagnostics[0].repair.field).toEqual(['operation']);
  expect(text.stderr + json.stderr).not.toMatch(/PRIVATE|other detail/);
});

it('rejects metadata fields in Delta sources while retaining Section-only edits', async () => {
  const header = '---\nidentity: item\nowner: private\n---\n';
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': header + '\n## MODIFIED Sections\n\n### Section: Behavior\nSHALL adapt.\n',
  });
  const response = JSON.parse((await run('--json')).stdout);
  expect(response.success).toBe(false);
  expect(response.diagnostics).toEqual(expect.arrayContaining([
    expect.objectContaining({ code: 'DELTA_FIELD_UNSUPPORTED' }),
  ]));
});

it('returns only changes and only includes the original and new prose in detail mode', async () => {
  const summary = JSON.parse((await run('--summary', '--json')).stdout).data;
  const detail = JSON.parse((await run('--json')).stdout).data;
  expect(summary.counts).toEqual({ objects: 1, MODIFIED: 1, ADDED: 0, REMOVED: 0, parentChanges: 0 });
  expect(summary.objects).toEqual([{ entity: 'element', identity: 'item', operation: 'MODIFIED',
    change: { declaration: [], sections: [{ title: 'Behavior', operation: 'MODIFIED' }] } }]);
  expect(detail.objects[0].change.sections).toEqual([{ title: 'Behavior', operation: 'MODIFIED',
    before: 'SHALL retain context.\nOld detail.', after: 'SHALL retain context.\nNew detail.' }]);
  expect(JSON.stringify(detail)).not.toMatch(/Stable|keep this promise/);
  const text = (await run()).stdout;
  expect(text).toContain(' SHALL retain context.\n-Old detail.\n+New detail.');
  expect(text).not.toContain('Stable');
  await writeChangeDelta(root, 'demo', { 'proposal.md': '# Demo\n' });
  const show = await runCLI(['show', 'demo', '--json'], { cwd: root });
  expect(JSON.parse(show.stdout).data).toMatchObject({ counts: summary.counts, objects: summary.objects });
});

it('resolves both sides, disambiguates categories and never infers changes from membership', async () => {
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': '---\nidentity: item\noperation: REMOVED\n---\n',
    'elements/new.md': deltaElementUnit({ identity: 'new' }, 'ADDED'),
    'relationships/links.yaml': 'identity: item\nrelationships:\n  - operation: ADDED\n    source: root\n    target: new\n',
  });
  const full = JSON.parse((await run('--json')).stdout).data;
  expect(full.counts).toEqual({ objects: 3, ADDED: 2, MODIFIED: 0, REMOVED: 1, parentChanges: 2 });
  expect(full.objects[2]).toEqual({ entity: 'relationship', operation: 'ADDED', source: 'root', kind: 'item', target: 'new' });
  for (const flags of [[], ['--summary']]) {
    const result = await run('root', 'relationship-kind:item', 'new', 'element:item', ...flags, '--json');
    const { objects, counts } = JSON.parse(result.stdout).data;
    expect(counts.objects).toBe(2);
    expect(objects).toMatchObject([{ identity: 'root', operation: 'UNCHANGED' }, { entity: 'relationship-kind', operation: 'UNCHANGED' },
      { identity: 'new', operation: 'ADDED' }, { identity: 'item', operation: 'REMOVED' }]);
    expect(objects[0]).not.toHaveProperty('change');
    expect(result.stdout.includes('keep this promise')).toBe(!flags.length);
    expect(result.stdout.includes('Definition of new')).toBe(!flags.length);
  }
  for (const [id, code] of [['item', 'IDENTITY_AMBIGUOUS'], ['roott', 'IDENTITY_UNKNOWN']]) {
    const result = await run('new', id, '--json');
    expect(result.exitCode).toBe(1);
    const response = JSON.parse(result.stdout);
    expect(response.data).toBeUndefined();
    expect(response.diagnostics[0]).toMatchObject({ code, candidates: id === 'item' ? ['element:item', 'relationship-kind:item'] : expect.arrayContaining(['root']) });
  }
});

it('coalesces overlapping context, omits distant lines and preserves every changed value in JSON', async () => {
  const lines = Array.from({ length: 24 }, (_, i) => `line-${i}.`);
  const definition = lines.join('\n');
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition, tags: ['Tag'], note: 'Original' }] }));
  for (const n of [5, 9, 19]) lines[n] += ' ';
  const next = lines.join('\n');
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': deltaElementUnit({ identity: 'item', definition: next, tags: [] }, 'MODIFIED').replace('tags: []', 'tags: []\nnote: null'),
  });
  const text = (await run()).stdout;
  for (const i of [0, 1, 13, 15, 23]) expect(text).not.toContain(`line-${i}.`);
  for (const i of [2, 7, 12, 16, 22]) expect(text.split(`line-${i}.`)).toHaveLength(2);
  expect(JSON.parse((await run('--json')).stdout).data.objects[0].change).toEqual({
    declaration: ['definition', 'tags', 'note'], sections: [], before: { definition, tags: ['Tag'], note: 'Original' }, after: { definition: next, tags: [] },
  });
});

it('distinguishes no changes from no Delta and compares definitions separately from instances', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': deltaElementUnit({ identity: 'item' }, 'MODIFIED') });
  expect(JSON.parse((await run('--json')).stdout).data).toMatchObject({ objects: [], counts: { objects: 0, parentChanges: 0 } });
  await writeChangeDelta(root, 'demo', { 'relationships/k.yaml': 'identity: item\noperation: MODIFIED\ndefinition: Updated.\n' });
  expect(JSON.parse((await run('--json')).stdout).data.objects).toEqual([{ entity: 'relationship-kind', identity: 'item', operation: 'MODIFIED',
    change: { fields: ['definition'], before: { definition: 'Definition of item.' }, after: { definition: 'Updated.' } } }]);
});

it('reports a rejected Relationship operation with a tuple, never its internal key', async () => {
  await writeChangeDelta(root, 'demo', { [path.posix.join('relationships', 'links.yaml')]:
    'identity: item\nrelationships:\n  - operation: REMOVED\n    source: root\n    target: item\n' });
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
  await writeChangeDelta(root, 'demo', { [path.posix.join('elements', 'changed.md')]: deltaElementUnit({ identity: 'item',
    sections: '## REMOVED Sections\n\n### Section: Behavior',
  }) });
  const result = await run('--json');
  expect(result.exitCode, result.stderr).toBe(0);
  const [item] = JSON.parse(result.stdout).data.objects;
  expect(item.change.sections).toEqual([{ title: 'Behavior', operation: 'REMOVED', before: expect.any(String) }]);
  expect(item).not.toHaveProperty('target');
});

it('renders shared field lines only once when a value becomes multiline', async () => {
  const before = 'Context: still literal  ';
  const after = `${before}\nAdded line`;
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition: before }] }));
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'changed.md')]: deltaElementUnit({ identity: 'item', definition: after }, 'MODIFIED'),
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
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', definition: before }] }));
  await writeChangeDelta(root, 'demo', {
    'elements/changed.md': deltaElementUnit({ identity: 'item', definition: before + '  ' }, 'MODIFIED'),
  });
  const detail = await run('element:item');
  expect(detail.exitCode, detail.stderr).toBe(0);
  expect(detail.stdout).toMatch(/^- +last line\n\+ +last line {2}$/m);
  const [json] = JSON.parse((await run('element:item', '--json')).stdout).data.objects;
  expect(json.change.before.definition).toBe(before);
  expect(json.change.after.definition).toBe(before + '  ');
});

it('rejects a duplicate Delta operation before emitting an index', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/conflict.md': await fs.readFile(path.join(root, '.xirang', 'changes', 'demo', 'elements', 'changed.md'), 'utf8') });
  const result = await run('--json');
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [expect.objectContaining({ code: 'DELTA_OPERATION_CONFLICT' })] });
  expect(JSON.parse(result.stdout)).not.toHaveProperty('data');
});

// Observe both OS pipes: YAML can emit process warnings outside an in-process CLI capture.
const builtDiff = (...args: string[]) => spawnSync(process.execPath, [
  fileURLToPath(new URL('../../bin/xirang.js', import.meta.url)), 'model', 'show-diff', '--change', 'demo', ...args, '--json',
], { cwd: root, encoding: 'utf8' });

it('keeps the unknown-tag warning and the invalid operation together on the JSON error channel', async () => {
  await writeChangeDelta(root, 'demo', { 'elements/changed.md': deltaElementUnit({ identity: 'item' })
    .replace('identity:', 'operation: !MODIFIED\nidentity:') });
  const result = builtDiff();
  expect(result.status).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics).toEqual(expect.arrayContaining([
    expect.objectContaining({ level: 'warning', message: expect.stringContaining('!MODIFIED') }),
    expect.objectContaining({ level: 'error', code: 'DELTA_OPERATION_INVALID' }),
  ]));
});

it('separates a successful projection from structured current Semantic Model YAML warnings', async () => {
  await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'),
    elementUnit({ identity: 'root', parent: null }).replace(/^definition:.*$/m, 'definition: !important Root'));
  const result = builtDiff('root');
  expect(result.status, result.stderr).toBe(0);
  expect(JSON.parse(result.stdout).data.objects[0]).toEqual({ entity: 'element', identity: 'root', operation: 'UNCHANGED' });
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
    level: 'warning', scope: expect.objectContaining({ kind: 'current', file: path.posix.join('elements', 'root.md') }), message: expect.stringContaining('!important'),
  }));
});

it('reports unsupported relationship collection keys without leaking a YAML conversion notice', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/bad.yaml': 'identity: item\nrelationships: []\n? [unexpected, key]\n: value\n' });
  const result = builtDiff();
  expect(result.status).toBe(1);
  expect(JSON.parse(result.stdout).data).toBeUndefined();
  expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED' }));
});

it('retains a relationship tag warning when identity selection subsequently fails', async () => {
  await writeChangeDelta(root, 'demo', { 'relationships/new.yaml':
    'identity: !vendor item\nrelationships:\n  - operation: ADDED\n    source: root\n    target: item\n' });
  for (const id of ['missing', 'item']) {
    const result = builtDiff(id);
    expect(result.status).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ kind: 'delta' }), code: 'TAG_RESOLVE_FAILED' }));
    expect(result.stdout).toContain(id);
  }
});


it.for(['CON', 'ITEM', 'a'.repeat(253)])('rejects a nonportable or colliding filename before any write: %s', async (identity, { onTestFinished }) => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-names-'));
  onTestFinished(() => fs.rm(out, { recursive: true, force: true }));
  await writeChangeDelta(root, 'demo', { 'elements/nonportable.md': deltaElementUnit({ identity }, 'ADDED') });
  const result = await snapshot(path.join(out, 'missing', 'snapshot'));
  expect(result.exitCode).toBe(1);
  expect(result.stderr).toContain('MODEL_EXPORT_FAILED');
  expect(await fs.readdir(out)).toEqual([]);
});

it('exports current content and never overwrites it with expected content', async ({ onTestFinished }) => {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-current-'));
  onTestFinished(() => fs.rm(out, { recursive: true, force: true }));
  const result = await runCLI(['model', 'export-snapshot', out, '--json'], { cwd: root });
  expect(JSON.parse(result.stdout).data.source).toEqual({ model: 'current' });
  expect((await snapshot(out)).exitCode).toBe(1);
  expect(await fs.readFile(path.join(out, 'elements/item.md'), 'utf8')).toContain('Old detail.');
  expect(await fs.readdir(out)).toEqual(['elements', 'relationships']);
});

it('exports the complete target outside the project and reports its absolute path', async ({ onTestFinished }) => {
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-snapshot-'));
  onTestFinished(() => fs.rm(outside, { recursive: true, force: true }));
  await writeChangeDelta(root, 'demo', {
    [path.posix.join('elements', 'extra.md')]: deltaElementUnit({ identity: '.extra' }, 'ADDED'),
  });
  const directory = path.join(await fs.realpath(outside), 'missing', 'snapshot');
  const result = await snapshot(path.relative(root, directory), '--json');
  expect(result.exitCode, result.stdout).toBe(0);
  expect(JSON.parse(result.stdout).data).toEqual({ source: { model: 'expected', change: 'demo' }, directory });
  const read = (...parts: string[]) => fs.readFile(path.join(directory, ...parts), 'utf8');
  expect((await parseSemanticModel(directory)).model.elements.map(e => e.declaration.identity).sort()).toEqual(['.extra', 'item', 'root']);
  const item = await read('elements', 'item.md');
  expect(item).toContain('New detail.');
  expect(item).not.toContain('Old detail.');
  expect(item).toContain('SHALL keep this promise.');
  expect(await read('elements', 'root.md')).toContain('Project root definition.');
  expect(await read('relationships', 'item.yaml')).toContain('Definition of item.');
  const empty = path.join(outside, 'empty');
  await fs.mkdir(empty);
  const text = await snapshot(empty);
  expect(text.stdout.trimEnd()).toBe(`Source: expected (\`demo\`)\ndirectory: ${empty}`);
});

it('refuses unsafe destinations and does not start an export on a compilation error', async ({ onTestFinished }) => {
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-snapshot-'));
  onTestFinished(() => fs.rm(outside, { recursive: true, force: true }));
  const link = path.join(outside, 'link');
  const file = path.join(outside, 'keep');
  await fs.symlink(root, link, 'junction');
  await fs.writeFile(file, 'original');
  for (const directory of [path.join(root, 'out'), path.join(link, 'out', 'nested'), outside, file, path.join(file, 'snapshot')]) {
    const rejected = await snapshot(directory, '--json');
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
  const result = await snapshot(path.join(outside, 'new', 'snapshot'));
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
  const result = await snapshot(directory);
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
    [path.posix.join('elements', 'old.md')]: '---\noperation: REMOVED\nidentity: root\n---\n',
    [path.posix.join('elements', 'changed.md')]: deltaElementUnit({ identity: 'item', parent: null }, 'MODIFIED'),
  });
  const text = await run('--summary');
  expect(text.exitCode, text.stderr).toBe(0);
  expect(text.stdout).toContain('  - parent: (none)');
  expect(text.stdout).toContain('  ~ parent: root -> (none)');
  const { counts, objects } = JSON.parse((await run('--json')).stdout).data;
  expect(counts.parentChanges).toBe(2);
  expect(objects[0].change.parent).toEqual({ before: 'root', after: null });
  expect(objects[1].change.parent).toEqual({ before: null });
});

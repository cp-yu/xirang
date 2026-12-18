import { execFileSync, spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { fileURLToPath } from 'node:url';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { listArchiveChoices, listDatedArchiveChoices, pendingArchivePath, readArchiveHistory, resolveArchiveHistory } from '../../src/core/archive-paths.js';
import { compileChange } from '../../src/core/change-compiler.js';
import { prepareChangeSync } from '../../src/core/change-sync.js';
import { parseSemanticDeltaFiles } from '../../src/core/model/delta.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readModelTree } from '../../src/core/model/parser.js';
import { serializeElementUnit } from '../../src/core/model/serializer.js';
import type { ModelDiagnostic } from '../../src/core/model/types.js';
import { getActiveChangeIds } from '../../src/utils/item-discovery.js';
import { elementKindUnit, elementUnit, minimalModel, writeChangeDelta as writeDelta, writeProjectModel as writeModel } from '../helpers/model-fixture.js';
import { addGuidance, resultData, withOutput } from '../../src/utils/output.js';
import { diagnosticRegistry } from '../../src/utils/diagnostic-registry.js';
import { runCLI } from '../helpers/run-cli.js';

vi.mock('@inquirer/prompts', async importOriginal => {
  const real = await importOriginal<typeof import('@inquirer/prompts')>();
  type Context = Parameters<typeof real.confirm>[1];
  const enter = (text: string, run: (input: PassThrough) => Promise<unknown>) => {
    const input = new PassThrough();
    const result = run(input);
    queueMicrotask(() => input.write(text));
    return result.finally(() => input.end());
  };
  return {
    ...real,
    select: (config: Parameters<typeof real.select>[0], context?: Context) => enter('\r', input => real.select(config, { ...context, input })),
    confirm: (config: Parameters<typeof real.confirm>[0], context?: Context) => enter('y\r', input => real.confirm(config, { ...context, input })),
  };
});

async function writeProjectModel(...args: Parameters<typeof writeModel>) {
  await writeModel(...args);
  await fs.writeFile(path.join(args[0], '.xirang/config.yaml'), 'extensions: []\n');
}

function initDelivery(cwd: string) {
  execFileSync('git', ['init', '-q'], { cwd });
  execFileSync('git', ['add', '--', '.xirang/config.yaml', '.xirang/model'], { cwd });
  execFileSync('git', ['-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid', 'commit', '-qm', 'Model baseline'], { cwd });
}

async function writeChangeDelta(...args: Parameters<typeof writeDelta>) {
  const dir = await writeDelta(...args);
  await fs.writeFile(path.join(args[0], '.xirang/config.yaml'), 'extensions: []\n', { flag: 'wx' }).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== 'EEXIST') throw error;
  });
  return dir;
}

let root: string;
beforeEach(async () => { root = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-output-'))); });
afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

it.each([
  ['config', 'path', '--scope'], ['config', 'project', '--select'], ['hooks', '--read'], ['arch', 'search', 'term', '--limit'],
])('does not consume --json as the value for %s', async (...args) => {
  const result = await runCLI([...args, '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout)).toMatchObject({ success: false,
    diagnostics: [{ code: 'INVALID_ARGUMENT', scope: { kind: 'command' }, message: expect.stringContaining(args.at(-1)!),
      suggestion: expect.stringContaining(args.at(-1)!) }] });
});

it('delivers a single failure without payload or guidance if the result cannot be encoded', async () => {
  const previous = process.exitCode;
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});
  try {
    await withOutput(true, async () => {
      const loop = {};
      resultData(Object.assign(loop, { self: loop }));
      addGuidance('test', [{ source: 'test', kind: 'inline', content: 'next' }]);
    }, 'example');
    expect(process.exitCode).toBe(1);
    expect(log).toHaveBeenCalledTimes(1);
    expect(JSON.parse(log.mock.calls[0][0])).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'INTERNAL_ERROR', level: 'error', scope: { kind: 'command', ref: 'example' },
    })] });
    await withOutput(true, async () => resultData(42));
    expect(process.exitCode).toBe(0);
    expect(JSON.parse(log.mock.calls[1][0])).toEqual({ success: true, data: 42 });
  } finally {
    log.mockRestore();
    process.exitCode = previous;
  }
});

it('reports a YAML warning once per tool file across detection, ownership checks and refresh', async () => {
  const home = path.join(root, 'config');
  const env = { XDG_CONFIG_HOME: home, APPDATA: home };
  const setup = await runCLI(['setup', '--tools', 'pi', '--json'], { cwd: root, env });
  expect(setup.exitCode, setup.stderr || setup.stdout).toBe(0);
  const files = [path.join(root, '.pi', 'agents', 'xirang-reviewer.md'),
    path.join(root, '.pi', 'skills', 'xirang-apply-change', 'SKILL.md')];
  for (const file of files) {
    const tagged = (await fs.readFile(file, 'utf8')).replace(/^name: /m, 'name: !vendor ');
    await fs.writeFile(file, tagged.replace(/\r?\n/g, '\r\n'));
  }
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  const result = spawnSync(process.execPath, [cli, 'update', '--json'], { cwd: root, encoding: 'utf8', env: { ...process.env, ...env } });
  expect(result).toMatchObject({ status: 0, stderr: '' });
  const warnings = JSON.parse(result.stdout).diagnostics.filter((d: { code: string }) => d.code === 'TAG_RESOLVE_FAILED');
  expect(warnings).toHaveLength(2);
  for (const file of files) {
    expect(warnings).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file, line: 2 }) }));
    expect(await fs.readFile(file, 'utf8')).not.toContain('!vendor');
  }
});

it('allows setup to target other projects but restricts update to the current project before any refresh', async () => {
  const home = path.join(root, 'config');
  const env = { XDG_CONFIG_HOME: home, APPDATA: home };
  const cwd = path.join(root, 'project A');
  const other = path.join(root, 'project B');
  const reference = (dir: string) => path.join(dir, '.xirang', 'references', 'cli', 'use.md');
  for (const dir of [cwd, other]) {
    const setup = await runCLI(['setup', dir, '--tools', 'pi', '--json'], { cwd: root, env });
    expect(setup.exitCode, setup.stderr || setup.stdout).toBe(0);
    await fs.unlink(reference(dir));
  }
  for (const target of [other, path.relative(cwd, other)]) {
    const result = await runCLI(['update', target, '--json'], { cwd, env });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{
      code: 'INVALID_ARGUMENT', suggestion: expect.stringContaining('xirang update'),
    }] });
    for (const dir of [cwd, other]) await expect(fs.access(reference(dir))).rejects.toMatchObject({ code: 'ENOENT' });
  }
  for (const args of [[], ['.'], [cwd]]) {
    const updated = await runCLI(['update', ...args, '--json'], { cwd, env });
    expect(updated.exitCode, updated.stderr || updated.stdout).toBe(0);
    await fs.unlink(reference(cwd));
    await expect(fs.access(reference(other))).rejects.toMatchObject({ code: 'ENOENT' });
  }
});

it('points to the nearest project without reading it or interfering with global commands', async () => {
  const nested = path.join(root, 'nested project');
  const cwd = path.join(nested, 'src', 'subdir');
  for (const dir of [root, nested]) await writeProjectModel(dir, minimalModel());
  await fs.mkdir(cwd, { recursive: true });
  for (const args of [['config', 'project', '--select', 'context'], ['arch', 'validate'], ['new', 'change', 'example']]) {
    const result = await runCLI([...args, '--json'], { cwd });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'PROJECT_ROOT_NOT_FOUND', scope: { kind: 'directory', ref: cwd }, suggestion: expect.stringContaining(nested),
    })] });
  }
  for (const args of [['config', 'path'], ['config'], ['status', '--help'], ['--version']]) {
    expect((await runCLI(args, { cwd })).exitCode).toBe(0);
  }
});

it('uses registered diagnostic codes without inventing a suggestion for invalid input', async () => {
  await writeProjectModel(root, minimalModel());
  const { stdout } = await runCLI(['new', 'change', 'BAD NAME', '--json'], { cwd: root });
  const result = JSON.parse(stdout);
  expect(Object.keys(result).sort()).toEqual(['diagnostics', 'success']);
  expect(result.diagnostics).toMatchObject([{ code: 'INVALID_CHANGE_NAME', level: 'error' }]);
  expect(result.diagnostics[0]).not.toHaveProperty('suggestion');
  expect(diagnosticRegistry).not.toHaveProperty('COMMAND_ERROR');
});

it('isolates argument failures, valid empty queries and text output across invocations', async () => {
  await writeProjectModel(root, minimalModel());
  await fs.mkdir(path.join(root, '.xirang/changes'), { recursive: true });
  for (const args of [['unknown', 'view', '--json'], ['list', '--bad', '--json'], ['arch', 'outline', '--format=json', '--bad'],
    ['arch', 'snapshot', '--bad', '--format', 'json'], ['config', 'project', '--read', 'reassessment', '--json']]) {
    const result = await runCLI(args, { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{
      code: 'INVALID_ARGUMENT', level: 'error', suggestion: expect.stringContaining('--help'),
    }] });
  }
  const empty = await runCLI(['list', '--json'], { cwd: root });
  expect(empty).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(empty.stdout)).toEqual({ success: true, data: { changes: [] } });
  const text = await runCLI(['list'], { cwd: root });
  expect(text.stdout).toContain('No active changes');
  for (const args of [['arch', 'query', '--', '--json']]) {
    const result = await runCLI(args, { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).not.toBe('');
  }
});

it.each(['outline', 'snapshot'])('delivers the same arch %s data for all JSON spellings', async name => {
  await writeProjectModel(root, minimalModel());
  const read = async (...flags: string[]) => {
    const result = await runCLI(['arch', name, ...flags], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    return JSON.parse(result.stdout);
  };
  const response = await read('--json');
  expect(response).toMatchObject({ success: true, data: { elements: expect.any(Array) } });
  expect(await read('--format=json')).toEqual(response);
  expect(await read('--format', 'json')).toEqual(response);
});

it('separates invalid configuration from the requested value on each call', async () => {
  await writeProjectModel(root, minimalModel());
  await fs.writeFile(path.join(root, '.xirang/config.yaml'), 'extensions: []\nproseLanguage: 中文\nretiredKey: true\n');
  for (let n = 0; n < 2; n++) {
    const result = await runCLI(['config', 'project', '--select', 'proseLanguage', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: true, data: { proseLanguage: '中文' },
      diagnostics: [{ code: 'CONFIG_ISSUES_OMITTED', level: 'info', suggestion: expect.stringContaining('config check') }] });
  }
});

it('rejects JSON editor and reset requests without changing global configuration', async () => {
  const env = { XDG_CONFIG_HOME: root, APPDATA: root, EDITOR: process.execPath };
  const file = JSON.parse((await runCLI(['config', 'path', '--json'], { cwd: root, env })).stdout).data.path;
  const edit = await runCLI(['config', 'edit', '--json'], { cwd: root, env });
  expect(edit).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(edit.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'INTERACTIVE_ONLY' }] });
  await expect(fs.access(file)).rejects.toMatchObject({ code: 'ENOENT' });
  await fs.mkdir(path.dirname(file), { recursive: true });
  const source = '{"featureFlags":{"enabled":false}}';
  await fs.writeFile(file, source);
  const reset = await runCLI(['config', 'reset', '--all', '--json'], { cwd: root, env });
  expect(reset).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(reset.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'CONFIRMATION_REQUIRED' }] });
  await expect(fs.readFile(file, 'utf8')).resolves.toBe(source);
  const read = await runCLI(['config', 'get', 'featureFlags.enabled', '--json'], { cwd: root, env });
  expect(JSON.parse(read.stdout)).toEqual({ success: true, data: false });
});

it('creates changes with a minimal JSON result and no default receipt', async () => {
  await fs.mkdir(path.join(root, '.xirang'));
  await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'extensions: []\n');
  for (const json of [[], ['--json']]) {
    const name = json.length ? 'json-change' : 'text-change';
    const result = await runCLI(['new', 'change', name, ...json], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    if (json.length) expect(JSON.parse(result.stdout)).toEqual({ success: true });
    else expect(result.stdout).toBe('');
    expect((await fs.stat(path.join(root, '.xirang/changes', name))).isDirectory()).toBe(true);
  }
});
it.each([false, true])('keeps noninteractive bulk validation silent (valid Change present=%s)', async present => {
  await writeProjectModel(root, minimalModel());
  if (present) {
    await writeChangeDelta(root, 'valid', { 'proposal.md': '# Valid Change\n', '.delta-noop': '' });
  }
  expect(await getActiveChangeIds(root)).toEqual(present ? ['valid'] : []);
  expect(await runCLI(['validate', '--changes'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
});
it('returns the existing archive location on retries in either mode', async () => {
  const archive = path.join('.xirang', 'changes', 'archive', '2026-01-01-demo');
  await fs.mkdir(path.join(root, archive), { recursive: true });
  for (const json of [[], ['--json']]) {
    const result = await runCLI(['archive', 'demo', ...json], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: json.length ? '' : expect.stringContaining('Already archived') });
    expect(json.length ? JSON.parse(result.stdout).data : result.stdout.trim()).toEqual(json.length ? { archive, alreadyArchived: true } : archive);
  }
});
it('archives the no-op marker unchanged rather than treating it as a model unit', async () => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  await writeChangeDelta(root, 'no-delta', { '.delta-noop': '' });
  const result = await runCLI(['archive', 'no-delta', '--yes', '--json'], { cwd: root });
  expect(result.exitCode).toBe(0);
  const { archive } = JSON.parse(result.stdout).data;
  await expect(fs.readFile(path.join(root, archive, '.delta-noop'), 'utf8')).resolves.toBe('');
  await expect(fs.access(path.join(root, '.xirang', 'model', '.delta-noop'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each([
  ['elements/root.md', 'elements/duplicate.md'],
  ['metamodel/project.md', 'metamodel/duplicate.md'],
  ['metamodel/links.md', 'metamodel/duplicate.md'],
  ['relationships/links.yaml', 'relationships/duplicate.yaml'],
  ['views/overview.md', 'views/duplicate.md'],
])('rejects a duplicate Formal identity at %s even for a no-Delta delivery', async (original, duplicate) => {
  await writeProjectModel(root, minimalModel({
    relationshipKinds: [{ identity: 'links' }],
    relationships: [{ source: 'root', kind: 'links', target: 'root' }],
    views: [{ identity: 'overview' }],
  }));
  const model = path.join(root, '.xirang', 'model');
  await fs.copyFile(path.join(model, original), path.join(model, duplicate));
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'no-delta', { '.delta-noop': '' });

  const result = await compileChange(root, 'no-delta');
  const [first, second] = [original, duplicate].sort();
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'DUPLICATE_FORMAL_IDENTITY', source: 'formal', path: second, message: expect.stringContaining(first),
  }));
  if (original === rootFile) {
    const refused = await runCLI(['archive', 'no-delta', '--yes', '--json'], { cwd: root });
    expect(refused).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(refused.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'DUPLICATE_FORMAL_IDENTITY', scope: expect.objectContaining({ file: second }), message: expect.stringContaining(first),
    }));
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, '.delta-noop'), 'utf8')).resolves.toBe('');
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('previews the readable Delta entry but rejects delivery when a POSIX name is not UTF-8', async context => {
  if (process.platform === 'win32') return context.skip();
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const add = (identity: string) => '---\noperation: ADDED\n' + elementUnit({ identity }).slice(4);
  const source = await writeChangeDelta(root, 'bad-path', {
    'proposal.md': '# Bad path\n',
    'elements/unit-�.md': add('utf8-unit'),
  });
  const opaque = Buffer.concat([Buffer.from(path.join(source, 'elements', 'unit-')), Buffer.from([0x80]), Buffer.from('.md')]);
  try { await fs.writeFile(opaque, add('raw-unit')); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EILSEQ') {
      return context.skip('Temporary filesystem cannot represent non-UTF-8 filenames');
    }
    throw error;
  }

  const preview = await runCLI(['validate', '--change', 'bad-path', '--preview', '--json'], { cwd: root });
  expect(preview.exitCode).toBe(1);
  expect(JSON.parse(preview.stdout).diagnostics).toEqual([expect.objectContaining({
    scope: expect.objectContaining({ file: 'elements' }), message: expect.stringMatching(/NON_UTF8_UNIT_PATH.*756e69742d802e6d64/),
  })]);
  expect(JSON.parse(preview.stdout).data.preview.objects).toMatchObject([
    { entity: 'element', operation: 'ADDED', identity: 'utf8-unit' },
  ]);

  const result = await runCLI(['archive', 'bad-path', '--yes', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('NON_UTF8_UNIT_PATH') });
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(opaque, 'utf8')).resolves.toBe(add('raw-unit'));
  await expect(fs.readFile(path.join(source, 'elements', 'unit-�.md'), 'utf8')).resolves.toBe(add('utf8-unit'));
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });

  initDelivery(root);
  await fs.rename(opaque, path.join(source, 'elements', 'unit-raw.md'));
  expect(await runCLI(['archive', 'bad-path', '--yes', '--json'], { cwd: root })).toMatchObject({ exitCode: 0 });
  await expect(fs.readFile(path.join(model, 'elements', 'raw-unit.md'), 'utf8')).resolves.toContain('identity: raw-unit');
  await expect(fs.readFile(path.join(model, 'elements', 'utf8-unit.md'), 'utf8')).resolves.toContain('identity: utf8-unit');
});

it('previews and delivers extensionless hidden Delta units without applying CLI staging files', async () => {
  await writeProjectModel(root, minimalModel({ relationshipKinds: [{ identity: 'links' }] }));
  const add = (identity: string) => '---\noperation: ADDED\n' + elementUnit({ identity }).slice(4);
  const source = await writeChangeDelta(root, 'hidden-units', {
    'proposal.md': '# Hidden Delta units\n',
    'elements/.author-unit': add('hidden-unit'),
    'elements/.drafts/another-unit': add('nested-unit'),
    'relationships/.edges': '{"relationships":[{"operation":"ADDED","source":"hidden-unit","kind":"links","target":"nested-unit"}]}\n',
    'elements/.author-unit.12345678-1234-4321-8765-0123456789ab.tmp': add('staged-unit'),
    'elements/.gitkeep': '',
  });

  initDelivery(root);
  const preview = await runCLI(['validate', '--change', 'hidden-units', '--preview', '--json'], { cwd: root });
  expect(preview.exitCode, preview.stderr).toBe(0);
  expect(JSON.parse(preview.stdout).data.preview.counts).toMatchObject({ ADDED: 3, objects: 3 });
  const result = await runCLI(['archive', 'hidden-units', '--yes', '--json'], { cwd: root });
  expect(result.exitCode).toBe(0);
  const model = path.join(root, '.xirang', 'model');
  await expect(fs.readFile(path.join(model, 'elements', 'hidden-unit.md'), 'utf8')).resolves.toContain('identity: hidden-unit');
  await expect(fs.readFile(path.join(model, 'elements', 'nested-unit.md'), 'utf8')).resolves.toContain('identity: nested-unit');
  await expect(fs.readFile(path.join(model, 'relationships', 'links.yaml'), 'utf8')).resolves.toContain('target: nested-unit');
  await expect(fs.access(path.join(model, 'elements', 'staged-unit.md'))).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.access(source)).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each(['relationships: [\n', '{"relationships": [\n', 'relationships\n  - operation: ADDED\n'])('rejects a malformed extensionless hidden Relationship unit (%j)', async delta => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'broken-hidden-relation', {
    'proposal.md': '# Hidden relationship\n',
    'relationships/.edges': delta,
  });
  const result = await compileChange(root, 'broken-hidden-relation');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'MALFORMED_UNIT', source: 'delta', path: 'relationships/.edges',
  }));
  if (delta.startsWith('relationships:')) {
    for (const args of [['validate', '--change', 'broken-hidden-relation', '--preview'], ['archive', 'broken-hidden-relation', '--yes']]) {
      const rejected = await runCLI([...args, '--json'], { cwd: root });
      expect(rejected).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(rejected.stdout).diagnostics).toContainEqual(expect.objectContaining({
        code: 'MALFORMED_UNIT', scope: expect.objectContaining({ file: 'relationships/.edges' }),
      }));
    }
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'relationships/.edges'), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('compiles a split Element and its Sections with the same order after renaming all source files', async () => {
  const host = elementUnit({ identity: 'split-host' });
  const sections = (headings: string[]) => host + '## ADDED Sections\n\n' + headings.map(heading =>
    `### Section: ${heading}\nThe system SHALL provide this behavior.\n`).join('\n');
  let expected: string | undefined;
  for (const [declaration, one, two] of [['01', '02', '03'], ['30', '20', '10']]) {
    const project = path.join(root, declaration);
    await writeProjectModel(project, minimalModel());
    await writeChangeDelta(project, 'split-element', {
      'proposal.md': '# Split Element\n',
      [`elements/${declaration}.md`]: '---\noperation: ADDED\n' + host.slice(4),
      [`elements/${one}.md`]: sections(['B first', 'A second']),
      [`elements/${two}.md`]: sections(['C third']),
    });
    initDelivery(project);
    const preview = await runCLI(['validate', '--change', 'split-element', '--preview', '--json'], { cwd: project });
    expect(preview.exitCode, preview.stderr).toBe(0);
    expect(JSON.parse(preview.stdout).data.preview.counts).toMatchObject({ ADDED: 1, objects: 1 });
    const archived = await runCLI(['archive', 'split-element', '--yes', '--json'], { cwd: project });
    expect(archived.exitCode, archived.stderr).toBe(0);
    const installed = await fs.readFile(path.join(project, '.xirang/model/elements/split-host.md'), 'utf8');
    expect([...installed.matchAll(/^### Section: (.*)$/gm)].map(match => match[1])).toEqual(['B first', 'A second', 'C third']);
    if (expected === undefined) expected = installed;
    else expect(installed).toBe(expected);
  }
});

it.each([
  ['ADDED', '01', '02'], ['ADDED', '02', '01'], ['MODIFIED', '01', '02'], ['MODIFIED', '02', '01'],
])('rejects a %s Section whose host is removed, regardless of filenames (%s, %s)', async (operation, declaration, section) => {
  const oldSection = '### Section: Still needed\nThe system SHALL provide previous behavior.';
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'removed-host', sections: '## Specification\n\n' + oldSection }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const sectionFile = `elements/${section}.md`;
  const delta = elementUnit({ identity: 'removed-host' }) + `## ${operation} Sections\n\n`
    + `### Section: ${operation === 'ADDED' ? 'New' : 'Still needed'}\nThe system SHALL provide new behavior.\n`;
  const source = await writeChangeDelta(root, 'remove-host', {
    'proposal.md': '# Remove a host\n',
    [`elements/${declaration}.md`]: '---\nentity: element-declaration\noperation: REMOVED\nidentity: removed-host\n---\n',
    [sectionFile]: delta,
  });
  const result = await compileChange(root, 'remove-host');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'SECTION_HOST_REMOVED', source: 'delta', path: sectionFile,
    identity: `removed-host#${operation === 'ADDED' ? 'New' : 'Still needed'}`,
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, sectionFile), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('requires .delta-noop for a preview that contains only writeback staging and placeholders', async () => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'staging-only', {
    'proposal.md': '# Staging-only change\n',
    'elements/.draft.12345678-1234-4321-8765-0123456789ab.tmp': '---\noperation: ADDED\n' + elementUnit({ identity: 'staged' }).slice(4),
    'views/.gitkeep': '',
  });
  const preview = () => runCLI(['validate', '--change', 'staging-only', '--preview', '--json'], { cwd: root });
  const rejected = await preview();
  expect(rejected.exitCode).toBe(1);
  expect(rejected.stdout).toContain('at least one delta');
  expect(JSON.parse(rejected.stdout).data.preview.counts.objects).toBe(0);

  await fs.writeFile(path.join(source, '.delta-noop'), '');
  const marked = await preview();
  expect(marked).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(marked.stdout).data.preview.counts.objects).toBe(0);
});

it('rejects a new owner of the exact path of a removed Formal unit', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'old-id', fileName: 'new-id' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'path-reuse', {
    'elements/add.md': '---\noperation: ADDED\n' + elementUnit({ identity: 'new-id' }).slice(4),
    'elements/remove.md': '---\nentity: element-declaration\noperation: REMOVED\nidentity: old-id\n---\n',
  });
  await expect(prepareChangeSync(root, 'path-reuse')).rejects.toThrow(
    /collision:.*element-declaration old-id.*element-declaration new-id.*elements\/new-id\.md/);
  await expect(readModelTree(model)).resolves.toEqual(before);
  expect((await fs.readdir(path.join(source, 'elements'))).sort()).toEqual(['add.md', 'remove.md']);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each([true, false])('rejects reusing a Relationship container for a foreign Kind (remove original=%s)', async remove => {
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'child' }],
    relationshipKinds: [{ identity: 'old' }, { identity: 'new' }],
    relationships: [{ source: 'root', kind: 'old', target: 'child' }],
  }));
  const model = path.join(root, '.xirang', 'model');
  const location = 'relationships/new.yaml';
  await fs.rename(path.join(model, 'relationships/old.yaml'), path.join(model, location));
  const before = await readModelTree(model);
  const delta = 'relationships:\n  - operation: ADDED\n    source: child\n    kind: new\n    target: root\n'
    + (remove ? '  - operation: REMOVED\n    source: root\n    kind: old\n    target: child\n' : '');
  const source = await writeChangeDelta(root, 'relationship-reuse', { [location]: delta });
  await expect(prepareChangeSync(root, 'relationship-reuse')).rejects.toThrow(
    /collision:.*root -\[old\]-> child.*child -\[new\]-> root.*relationships\/new\.yaml/);
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, location), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('allows a replacement tuple to use the existing container for the same Relationship Kind', async () => {
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'child' }],
    relationshipKinds: [{ identity: 'links' }],
    relationships: [{ source: 'root', kind: 'links', target: 'child' }],
  }));
  const location = 'relationships/links.yaml';
  await writeChangeDelta(root, 'replace-relationship', {
    [location]: 'relationships:\n  - operation: REMOVED\n    source: root\n    kind: links\n    target: child\n'
      + '  - operation: ADDED\n    source: child\n    kind: links\n    target: root\n',
  });
  initDelivery(root);
  const result = await runCLI(['archive', 'replace-relationship', '--yes', '--json'], { cwd: root });
  expect(result.exitCode, result.stderr).toBe(0);
  await expect(fs.readFile(path.join(root, '.xirang/model', location), 'utf8'))
    .resolves.toBe('relationships:\n  - source: child\n    kind: links\n    target: root\n');
});

it.each(['Delta', 'Formal'])('preserves an independent Section preview when a %s partition is a regular file', async damaged => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'bad-partition', {
    'proposal.md': '# Bad partition\n',
    'elements/root.md': elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root',
      definition: 'Project root definition.', sections: '## ADDED Sections\n\n### Section: New\n\nRoot SHALL keep the record.' }),
  });
  const badPartition = path.join(damaged === 'Delta' ? source : model, 'views');
  if (damaged === 'Formal') await fs.rmdir(badPartition);
  await fs.writeFile(badPartition, 'Not a directory.');

  const preview = await runCLI(['validate', '--change', 'bad-partition', '--preview', '--json'], { cwd: root });
  expect(preview.exitCode).toBe(1);
  expect(JSON.parse(preview.stdout).diagnostics[0]).toMatchObject({ scope: { ref: 'bad-partition', kind: 'change', file: 'views' }, message: expect.stringContaining('INVALID_SEMANTIC_DIRECTORY') });
  expect(JSON.parse(preview.stdout).data.preview.objects).toMatchObject([
    { entity: 'element', identity: 'root', change: { sections: [{ operation: 'ADDED', title: 'New' }] } },
  ]);
  const delivery = await runCLI(['archive', 'bad-partition', '--yes', '--json'], { cwd: root });
  expect(delivery).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_SEMANTIC_DIRECTORY') });
  await expect(fs.readFile(badPartition, 'utf8')).resolves.toBe('Not a directory.');
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  await fs.unlink(badPartition);
  await expect(readModelTree(model)).resolves.toEqual(before);
});

it.each(['delta-partition', 'formal-partition', 'formal-root'])('rejects linked semantic roots before reading or writing their target (%s)', async linked => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'linked-item' }] }));
  const model = path.join(root, '.xirang', 'model');
  const formalUnit = 'elements/linked-item.md';
  const initial = await readModelTree(model);
  const delta = '---\noperation: MODIFIED\n' + elementUnit({ identity: 'linked-item', definition: 'Planned definition.' }).slice(4);
  const source = await writeChangeDelta(root, 'linked-root', {
    'proposal.md': '# Linked root\n', 'design.md': 'Update the existing definition.\n', [formalUnit]: delta,
  });
  const symbolic = linked === 'delta-partition' ? path.join(source, 'elements') : linked === 'formal-root' ? model : path.join(model, 'elements');
  const external = path.join(root, 'outside-semantic-tree');
  await fs.rename(symbolic, external);
  await fs.symlink(process.platform === 'win32' ? external : path.relative(path.dirname(symbolic), external), symbolic,
    process.platform === 'win32' ? 'junction' : 'dir');
  const externalFile = path.join(external, linked === 'formal-root' ? formalUnit : 'linked-item.md');
  const outsideBefore = await fs.readFile(externalFile);
  if (linked === 'delta-partition') {
    const status = await runCLI(['status', '--change', 'linked-root', '--no-quality', '--details', '--json'], { cwd: root });
    expect(status.exitCode, status.stderr).toBe(0);
    expect(JSON.parse(status.stdout).data.formation.artifacts.find((item: { id: string }) => item.id === 'semantic-delta'))
      .toMatchObject({ status: 'ready', outputs: [] });
  }
  const preview = await runCLI(['validate', '--change', 'linked-root', '--preview', '--json'], { cwd: root });
  expect(preview.exitCode).toBe(1);
  expect(JSON.parse(preview.stdout).diagnostics).toContainEqual(expect.objectContaining({
    scope: expect.objectContaining({ file: linked === 'formal-root' ? '.' : 'elements' }),
    message: expect.stringContaining(`INVALID_SEMANTIC_DIRECTORY: ${symbolic}`),
  }));
  expect(JSON.parse(preview.stdout).data.preview.objects).toEqual([]);
  const delivery = await runCLI(['archive', 'linked-root', '--yes', '--json'], { cwd: root });
  expect(delivery).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_SEMANTIC_DIRECTORY') });
  expect(JSON.parse(delivery.stdout).diagnostics).toContainEqual(expect.objectContaining({ message: expect.stringContaining(symbolic) }));
  await expect(fs.readFile(externalFile)).resolves.toEqual(outsideBefore);
  expect((await fs.lstat(symbolic)).isSymbolicLink()).toBe(true);
  await expect(fs.readFile(path.join(source, formalUnit), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  if (linked === 'delta-partition') await expect(readModelTree(model)).resolves.toEqual(initial);
});

it('rejects a linked active Change before resolving status artifacts or goals', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/root.md';
  const source = await writeChangeDelta(root, 'linked-change', {
    'proposal.md': '# Linked Change\n', 'design.md': '# Design\n',
    'tasks.md': '## Goals\n\n- [x] G1: Example\n  - Contract: Example contract\n  - Verification: Example check\n',
    [file]: elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root',
      definition: 'Project root definition.', sections: '## ADDED Sections\n\n### Section: Sample\n\nRoot SHALL do this.' }),
  });
  const external = path.join(root, 'external-active-change');
  await fs.rename(source, external);
  await fs.symlink(external, source, process.platform === 'win32' ? 'junction' : 'dir');
  const status = await runCLI(['status', '--change', 'linked-change', '--no-quality', '--json'], { cwd: root });
  expect(status).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_CHANGE_DIRECTORY') });
  expect(JSON.parse(status.stdout).diagnostics[0].message).toContain(source);
  expect(status.stdout).not.toContain('external-active-change');
  const archive = await runCLI(['archive', 'linked-change', '--yes', '--json'], { cwd: root });
  expect(archive).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(archive.stdout).diagnostics[0]).toMatchObject({ code: 'UNKNOWN_CHANGE', message: "Change 'linked-change' not found." });
  expect(JSON.parse(status.stdout).data).toBeUndefined();
  expect((await fs.lstat(source)).isSymbolicLink()).toBe(true);
  await expect(fs.access(path.join(external, file))).resolves.toBeUndefined();
});

it.each([
  ['element-kind', 'group', 'parents', 'capability'],
  ['element-kind', 'group', 'children', 'null'],
  ['relationship-kind', 'links', 'sourceKinds', '[capability, 7]'],
  ['relationship-kind', 'links', 'targetKinds', '{capability: true}'],
])('rejects a malformed %s constraint on %s (%s)', async (entity, identity, field, malformed) => {
  await writeProjectModel(root, minimalModel({
    elementKinds: [{ identity: 'group', parents: ['capability'], children: ['capability'] }],
    relationshipKinds: [{ identity: 'links', sourceKinds: ['capability'], targetKinds: ['capability'] }],
  }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = `metamodel/${identity}.md`;
  const delta = `---\noperation: MODIFIED\nentity: ${entity}\nidentity: ${identity}\n`
    + (entity === 'element-kind' ? 'contract: optional\n' : '') + `${field}: ${malformed}\n---\n`;
  const source = await writeChangeDelta(root, 'bad-constraint', { 'proposal.md': '# Kind constraint\n', [file]: delta });
  const result = await compileChange(root, 'bad-constraint');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'INVALID_KIND_CONSTRAINT', source: 'delta', path: file, identity,
    repair: expect.objectContaining({ field: expect.arrayContaining([field]) }),
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each([
  ['ADDED', '', '#### Acceptance Case:'],
  ['MODIFIED', 'Item SHALL follow the updated rule.\n\n', '   #### Acceptance Case:   '],
  ['MODIFIED', 'Item MUST follow the updated rule.\n\n', '#### Acceptance Case: ###'],
])('rejects an untitled Acceptance Case in %s Sections (%j, %j)', async (operation, prose, header) => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item', sections:
    '## Specification\n\n### Section: Existing rule\n\nItem SHALL follow the existing rule.' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'elements/item.md';
  const section = operation === 'ADDED' ? 'New rule' : 'Existing rule';
  const delta = elementUnit({ identity: 'item', sections:
    `## ${operation} Sections\n\n### Section: ${section}\n\n${prose}${header}\n\nItem SHALL pass the case.`
      + '\n\n## ' + (operation === 'ADDED' ? 'MODIFIED' : 'ADDED') + ' Sections\n\n### Section: '
      + (operation === 'ADDED' ? 'Existing rule' : 'Independent rule') + '\n\nItem SHALL also keep an independent rule.' });
  const source = await writeChangeDelta(root, 'untitled-case', { 'proposal.md': '# Untitled case\n', [file]: delta });
  const result = await compileChange(root, 'untitled-case');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'MALFORMED_ACCEPTANCE_CASE_HEADER', source: 'delta', path: file, line: prose ? 16 : 14,
  }));
  const independent = operation === 'ADDED' ? 'Existing rule' : 'Independent rule';
  expect(result.diff).toMatchObject({ summary: { total: 1 }, entries: [
    { kind: 'section', identity: `item#${independent}`, operation: operation === 'ADDED' ? 'MODIFIED' : 'ADDED' },
  ] });
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('keeps a readable Formal Relationship when its YAML comment resembles a Contract heading', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const file = 'relationships/links.yaml';
  const edge = '    source: root\n    kind: links\n    target: item\n';
  await fs.writeFile(path.join(root, '.xirang/model', file), 'unexpected: true\nrelationships:\n  - ' + edge.trimStart() + '\n## Specification\n');
  await writeChangeDelta(root, 'existing-edge', {
    'proposal.md': '# Existing edge\n',
    [file]: 'relationships:\n  - operation: ADDED\n' + edge,
  });
  const result = await runCLI(['validate', '--change', 'existing-edge', '--preview', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).diagnostics).toEqual([
    expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'formal', message: expect.stringContaining('UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD') }),
    expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'delta', message: expect.stringContaining('ADDED_IDENTITY_EXISTS') }),
  ]);
  expect(JSON.parse(result.stdout).data.preview.objects).toEqual([]);
  expect(await runCLI(['validate', '--contracts', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });
});

it('rejects unsupported Relationship container fields even with valid entries', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'relationships/links.yaml';
  const delta = 'operation: RENAMED\nrelationships:\n  - operation: ADDED\n    source: root\n    kind: links\n    target: item\n';
  const source = await writeChangeDelta(root, 'bad-container', { 'proposal.md': '# Invalid container\n', [file]: delta });
  for (const command of [['validate', '--change', 'bad-container', '--preview'], ['archive', 'bad-container', '--yes']]) {
    const result = await runCLI([...command, '--json'], { cwd: root });
    expect.soft(result.exitCode, result.stderr).toBe(1);
    expect.soft(result.stdout).toContain('UNSUPPORTED_RELATIONSHIP_CONTAINER_FIELD');
    expect.soft(result.stdout).toContain(file);
    expect.soft(result.stdout).toContain('operation');
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('names the actual noncanonical Delta source on target validation failure', async () => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'metamodel/nested/display.md';
  const delta = '---\noperation: ADDED\nentity: authored-view\nidentity: overview\ninclude: "*"\nof: missing-item\n---\n';
  const source = await writeChangeDelta(root, 'dangling-view', { 'proposal.md': '# Dangling view\n', [file]: delta });
  const result = await compileChange(root, 'dangling-view');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'UNRESOLVED_VIEW_REFERENCE', source: 'delta', path: file, identity: 'overview',
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each(['Delta', 'Formal'])('locates a target Relationship diagnostic in its actual %s container', async origin => {
  const formalFile = 'relationships/nested/actual-formal.yaml';
  const deltaFile = 'relationships/nested/actual-delta.yaml';
  const relationship = 'relationships:\n  - source: item\n    kind: links\n    target: root\n';
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  if (origin === 'Formal') {
    const container = path.join(model, formalFile);
    await fs.mkdir(path.dirname(container), { recursive: true });
    await fs.writeFile(container, relationship);
  }
  const before = await readModelTree(model);
  const units: Record<string, string> = origin === 'Delta' ? {
    [deltaFile]: 'relationships:\n  - operation: ADDED\n    source: item\n    kind: missing-kind\n    target: root\n',
  } : { 'metamodel/links.md': '---\noperation: REMOVED\nentity: relationship-kind\nidentity: links\n---\n' };
  const name = 'invalid-relationship';
  const source = await writeChangeDelta(root, name, { 'proposal.md': '# Invalid relationship\n', ...units });
  const expectedPath = origin === 'Delta' ? deltaFile : formalFile;
  const result = await compileChange(root, name);
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'UNDECLARED_RELATIONSHIP_KIND', source: origin.toLowerCase(), path: expectedPath,
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  for (const [file, unit] of Object.entries(units)) await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(unit);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each([
  ...(process.platform === 'win32' ? [] : ['symbolic-link'] as const), 'directory',
] as const)('does not use a .delta-noop %s as proof of an empty Delta', async markerType => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'invalid-marker', {
    'proposal.md': '# No semantic entries\n', 'design.md': 'Preserve the current model.\n',
  });
  const marker = path.join(source, '.delta-noop');
  if (markerType === 'symbolic-link') {
    const external = path.join(root, 'external-marker');
    await fs.writeFile(external, 'not a local marker');
    await fs.symlink(external, marker);
  } else await fs.mkdir(marker);
  const check = async (present: boolean) => {
    const status = await runCLI(['status', '--change', 'invalid-marker', '--no-quality', '--details', '--json'], { cwd: root });
    expect(status.exitCode, status.stderr).toBe(0);
    expect.soft(JSON.parse(status.stdout).data.formation.artifacts.find((item: { id: string }) => item.id === 'semantic-delta'))
      .toMatchObject({ status: present ? 'done' : 'ready', outputs: [], completionMarker: { present } });
    const preview = await runCLI(['validate', '--change', 'invalid-marker', '--preview', '--json'], { cwd: root });
    expect.soft(preview.exitCode, preview.stderr).toBe(present ? 0 : 1);
    if (!present) expect.soft(preview.stdout).toContain('at least one delta');
    expect(JSON.parse(preview.stdout).data.preview.counts.objects).toBe(0);
  };
  await check(false);
  await fs.rm(marker, { recursive: true });
  await fs.writeFile(marker, '');
  await check(true);
});

it.each(['header', 'body'])('refuses delivery of a partial preview when the Formal %s is unreadable', async damaged => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang/model');
  const file = 'views/not-the-identity.md';
  const unit = elementUnit({ identity: 'existing', sections: '## Specification\n\n### Section: Rule\n\nItem SHALL retain the rule.' });
  await fs.writeFile(path.join(model, file), damaged === 'body' ? Buffer.concat([Buffer.from(unit), Buffer.from([0x80])]) : unit.replace('title: "existing"', 'title: ['));
  const source = await writeChangeDelta(root, 'partial', {
    'proposal.md': '# Partial\n', 'elements/claim.md': elementUnit({ identity: 'existing' }).replace('---', '---\noperation: ADDED'),
    'elements/independent.md': elementUnit({ identity: 'root', kind: 'project', parent: null, sections: '## ADDED Sections\n\n### Section: Safe\n\nRoot SHALL retain the rule.' }),
  });
  const before = await readModelTree(model);
  const preview = await runCLI(['validate', '--change', 'partial', '--json', '--preview'], { cwd: root });
  expect(preview.exitCode).toBe(1);
  expect(JSON.parse(preview.stdout).data.preview.objects).toMatchObject([{ identity: 'root', change: { sections: [{ title: 'Safe', operation: 'ADDED' }] } }]);
  const result = await runCLI(['archive', 'partial', '--yes', '--json'], { cwd: root });
  for (const response of [preview, result]) {
    expect(response).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(response.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: damaged === 'body' ? 'NON_UTF8_UNIT_CONTENT' : 'MALFORMED_FRONTMATTER', scope: expect.objectContaining({ file }),
    }));
  }
  expect(await readModelTree(model)).toEqual(before);
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Partial\n');
});

const rootDeclaration = { identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.' };
const rootFile = 'elements/root.md';
const projectKind = elementKindUnit({ identity: 'project', root: true });

function expectInvalidDelta(file: string, unit: string, code: string, line: number, identity = 'root', field?: string) {
  const { diagnostics } = parseSemanticDeltaFiles(new Map([[file, unit]]));
  const issue = diagnostics.find(item => item.code === code);
  expect(issue, JSON.stringify(diagnostics)).toMatchObject({
    level: 'ERROR', path: file, line,
    ...(code === 'MALFORMED_FRONTMATTER' ? {} : { identity }),
    repair: { templatePath: expect.stringContaining('delta'), ...(field && { field: [field] }) },
  });
}

function compileSections(delta: string, formal?: string) {
  const base = parseSemanticModelFiles([
    ['metamodel/project.md', projectKind], [rootFile, elementUnit({ ...rootDeclaration, sections: formal })],
  ]);
  expect(base.diagnostics).toEqual([]);
  return compileChange(root, 'sections', { base, plan: { plans: [], diagnostics: [] }, deltaFiles: new Map([[rootFile, delta]]) });
}

async function renderSections(delta: string, expected: string, formal?: string) {
  const result = await compileSections(delta, formal);
  expect(result.diagnostics).toEqual([]);
  const target = result.target!.elements[0];
  const rendered = serializeElementUnit(target);
  expect(rendered.slice(rendered.indexOf('## Specification'))).toBe(`## Specification\n\n${expected}\n`);
  const reread = parseSemanticModelFiles([[rootFile, rendered]]);
  expect(reread.diagnostics).toEqual([]);
  expect(reread.model.elements).toEqual([target]);
  return { rendered, sections: target.sections, diff: result.diff };
}

it.each([
  ['views/overview.md', 'authored-view', 'identity: overview\ninclude: "*"\n', 'of: [not-present]', 'INVALID_VIEW_OF'],
  ['views/overview.md', 'authored-view', 'identity: overview\ninclude: "*"\n', 'title: false', 'INVALID_VIEW_TITLE'],
  ['views/overview.md', 'authored-view', 'identity: overview\ninclude: "*"\n', 'autoLayout: {direction: LR}', 'INVALID_VIEW_AUTO_LAYOUT'],
  ['metamodel/capability.md', 'element-kind', 'identity: capability\ncontract: optional\n', 'root: "true"', 'INVALID_KIND_ROOT'],
  ['elements/root.md', 'element-declaration', 'identity: root\nkind: project\ntitle: Root\ndefinition: Updated definition.\n', 'parent: [not-present]', 'INVALID_ELEMENT_PARENT'],
  ['elements/root.md', 'element-declaration', 'identity: root\nkind: project\nparent: null\ndefinition: Updated definition.\n', 'title: 100', 'INVALID_ELEMENT_TITLE'],
])('rejects malformed %s frontmatter (%s, %s, %s)', (file, entity, fields, malformed, code) => {
  const operation = entity === 'authored-view' ? 'ADDED' : 'MODIFIED';
  expectInvalidDelta(file, `---\noperation: ${operation}\nentity: ${entity}\n${fields}${malformed}\n---\n`, code,
    entity === 'element-declaration' ? 8 : 6, path.parse(file).name, malformed.split(':')[0]);
});

it.each(['---not a delimiter', '----', '--- # hidden prose'])('rejects a Delta with a malformed closing delimiter (%s)', delimiter => {
  const unit = `---\noperation: ADDED\nentity: element-kind\nidentity: new-kind\ncontract: optional\n${delimiter}\nKind semantics.\n`;
  expectInvalidDelta('metamodel/new-kind.md', unit, 'MALFORMED_FRONTMATTER', 6);
});

it.each(['[project]', 'null', 'false', '"project/root"'])('rejects an invalid Element kind (%s) in a Section-only Delta', kind => {
  const sections = '## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.';
  const delta = elementUnit({ identity: 'root', kind, parent: null, title: 'Root', definition: 'Project root definition.', sections });
  expectInvalidDelta('elements/root.md', delta, 'INVALID_ELEMENT_KIND', 4, 'root', 'kind');
});

it.each(['invalid/parent', '"invalid\\\\parent"', '""'])('rejects an invalid parent identity (%s) in a Section-only Delta', parent => {
  const delta = elementUnit({ identity: 'root', kind: 'project', parent, title: 'Root', definition: 'Project root definition.',
    sections: '## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.' });
  expectInvalidDelta('elements/root.md', delta, 'INVALID_ELEMENT_PARENT', 5, 'root', 'parent');
});

it.each(['##', '   ##', '##\t'])('rejects an empty level-two heading (%j) that ends an operation block', heading => {
  const file = 'elements/root.md';
  const sections = `## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\nStray text.`;
  expectInvalidDelta(file, elementUnit({ ...rootDeclaration, sections }), 'MALFORMED_SECTION_OPERATION_HEADER', 16);
});

it.each([
  ['views/overview.md', 'authored-view', 'ADDED', 'identity: overview\ninclude: "*"\nautoLayot: TB\n'],
  ['metamodel/links.md', 'relationship-kind', 'ADDED', 'identity: links\ntargetKind: capability\n'],
])('rejects unknown frontmatter fields in %s (%s, %s)', (file, entity, operation, fields) => {
  const lines = fields.trimEnd().split('\n');
  expectInvalidDelta(file, `---\noperation: ${operation}\nentity: ${entity}\n${fields}---\n`, 'UNSUPPORTED_DELTA_FIELD',
    3 + lines.length, path.parse(file).name, lines.at(-1)!.split(':')[0]);
});

it.each(['# Not an operation', '   #'])('rejects a level-one heading (%j) that ends an operation block', heading => {
  const sections = `## ADDED Sections\n\n### Section: First rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\nStray text.\n\n### Section: Unscoped rule\n\nRoot SHALL NOT accept this rule.`;
  expectInvalidDelta('elements/root.md', elementUnit({ ...rootDeclaration, sections }), 'UNSCOPED_SECTION_CONTENT', 16);
});

it.each(['Delta', 'Formal'] as const)('rejects a nonbreaking-space paragraph before the first %s Section', target => {
  const sections = `${target === 'Delta' ? '## ADDED Sections' : '## Specification'}\n\n\u00a0\n\n### Section: R\n\nRoot MUST act.`;
  const unit = elementUnit({ ...rootDeclaration, sections });
  if (target === 'Delta') expectInvalidDelta(rootFile, unit, 'UNSCOPED_SECTION_CONTENT', 12);
  else expect(parseSemanticModelFiles([[rootFile, unit]]).diagnostics).toContainEqual(expect.objectContaining({
    code: 'UNSUPPORTED_CONTRACT_CONTENT', path: rootFile, identity: 'root',
  }));
});

it.each(['Delta', 'Formal'] as const)('rejects invalid UTF-8 in a %s semantic unit', target => {
  const section = '### Section: Rule\n\nRoot SHALL follow';
  const unit = elementUnit({ ...rootDeclaration, sections: `${target === 'Delta' ? '## ADDED Sections' : '## Specification'}\n\n${section}` });
  const bytes = Buffer.concat([Buffer.from(unit.trimEnd() + ' '), Buffer.from([0x80]), Buffer.from('.\n')]);
  const diagnostics: ModelDiagnostic[] = [];
  const decoded = decodeSemanticFiles(new Map([[rootFile, bytes]]), diagnostics, target === 'Delta' ? 'delta' : 'formal');
  expect(decoded.size).toBe(0);
  expect(diagnostics).toMatchObject([{
    code: 'NON_UTF8_UNIT_CONTENT', path: rootFile, line: 14, omittedOwner: { identity: 'root', entity: 'element-declaration' },
    repair: { templatePath: expect.stringContaining(`${target === 'Delta' ? 'delta' : 'model'}-element-declaration.md`) },
  }]);
});

it.each(['RENAMED Sections\n-----------', 'RENAMED Sections\n==========='])('rejects a Setext heading (%j) that could hide a Section operation', heading => {
  const sections = `## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\n### Section: Old rule\nRoot SHALL NOT treat this as ADDED.`;
  expectInvalidDelta('elements/root.md', elementUnit({ ...rootDeclaration, sections }), 'MALFORMED_SECTION_OPERATION_HEADER', 16);
});

it.each(['<div>\n```\n</div>', '<!--\n```\n-->'])('rejects a retired operation after a Markdown HTML block (%j)', example => {
  const sections = `## ADDED Sections\n\n### Section: Real rule\n\nRoot SHALL keep the record.\n\n${example}\n\n## RENAMED Sections\n\n### Section: Old rule\nRoot SHALL keep the old rule.`;
  expectInvalidDelta('elements/root.md', elementUnit({ ...rootDeclaration, sections }), 'UNSUPPORTED_OPERATION', 20);
});

it.each([
  ['```md\nRoot SHALL show an example.\n```', 'SECTION_NO_PROSE'],
  ['Use the literal `MUST` here.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['Read [the guide](/guide "MUST")', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['Read <https://example.invalid/MUST>.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['Read https://example.invalid/MUST.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['Root MAY keep the record.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['Read the guide.\n\n#### Acceptance Case: Example outcome\n\nRoot MUST keep the record.', 'SECTION_NO_NORMATIVE_KEYWORD'],
  ['<!--\nRoot MUST remain an example.\n-->', 'SECTION_NO_PROSE'],
  ['<template>\n<p>example</p>\n\n<p>Only MUST in template</p>\n</template>', 'SECTION_NO_PROSE'],
])('rejects keywords outside normative Section prose (%j)', async (body, code) => {
  const sections = `## ADDED Sections\n\n### Section: Missing rule\n\n${body}`;
  const result = await compileSections(elementUnit({ ...rootDeclaration, sections }));
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toMatchObject([{
    code, source: 'delta', path: rootFile, identity: 'root#Missing rule', line: 12,
    repair: { templatePath: expect.stringContaining('delta-element-declaration.md') },
  }]);
});

it.each([
  ['### Section: Existing\n\n\u00a0', 'UNEXPECTED_REMOVED_CONTENT'],
  ['###\u00a0Section: Existing', 'MALFORMED_SECTION_HEADER'],
  ['###\u000bSection: Existing', 'MALFORMED_SECTION_HEADER'],
  ['- ###\u00a0Section: Existing', 'UNEXPECTED_REMOVED_CONTENT'],
  ['- `###\u00a0Section: Existing`', 'UNEXPECTED_REMOVED_CONTENT'],
  ['-     ### Section: Existing', 'UNEXPECTED_REMOVED_CONTENT'],
])('rejects malformed removal syntax in a Section operation (%j)', (removal, code) => {
  expectInvalidDelta(rootFile, elementUnit({ ...rootDeclaration, sections: `## REMOVED Sections\n\n${removal}` }), code, removal.includes('\n') ? 14 : 12);
});

it('rejects a mapped Section that would swallow its Formal successor', async () => {
  const formal = elementUnit({ ...rootDeclaration, sections: '## Specification\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.' });
  const delta = elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL keep A.\n\n```md\nExample reaches EOF.' });
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  await fs.writeFile(path.join(model, rootFile), formal);
  initDelivery(root);
  const proposal = '# Swallowed Section\n';
  const source = await writeChangeDelta(root, 'invalid-delta', { 'proposal.md': proposal, [rootFile]: delta });
  const before = await readModelTree(model);
  for (const args of [['validate', '--change', 'invalid-delta', '--preview'], ['archive', 'invalid-delta', '--yes']]) {
    const result = await runCLI([...args, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
      code: 'CONTRACT_ROUNDTRIP_MISMATCH', scope: { file: rootFile, line: 12 }, identity: 'root#A',
      repair: { templatePath: expect.stringContaining('delta-element-declaration.md') },
    }]);
    await expect(readModelTree(model)).resolves.toEqual(before);
    await expect(fs.readFile(path.join(source, rootFile), 'utf8')).resolves.toBe(delta);
    await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe(proposal);
    await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  }
});

it('locates a round-trip mismatch at the Section that opened the fence, not an earlier Delta unit', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections:
    '## Specification\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.\n\n### Section: C\n\nRoot SHALL keep C.' }] }));
  await writeChangeDelta(root, 'split-contract', {
    'proposal.md': '# Split Contract\n',
    'elements/a.md': elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL update A.' }),
    'elements/b.md': elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: B\n\nRoot SHALL update B.\n\n```md\nExample reaches EOF.' }),
  });

  const result = await compileChange(root, 'split-contract');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ path: 'elements/b.md', identity: 'root#B', code: 'CONTRACT_ROUNDTRIP_MISMATCH' }),
  ]);
  expect(result.diff).toMatchObject({ summary: { total: 1, MODIFIED: 1 }, entries: [
    { kind: 'section', identity: 'root#A', operation: 'MODIFIED' },
  ] });
});

it('validates a surviving Section after omitting another that does not round-trip', async () => {
  const declaration = { identity: 'item' };
  await writeProjectModel(root, minimalModel({ elements: [{ ...declaration, sections:
    '## Specification\n\n### Section: A\n\nItem SHALL keep A.\n\n### Section: B\n\nItem SHALL keep B.' }] }));
  await writeChangeDelta(root, 'partial-prose', {
    'proposal.md': '# Partial Contract\n',
    'elements/a.md': elementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nItem SHALL update A.\n\n```md\nExample reaches EOF.' }),
    'elements/b.md': elementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: B\n\nItem may update B.' }),
  });

  const result = await compileChange(root, 'partial-prose');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ source: 'delta', path: 'elements/a.md', identity: 'item#A', code: 'CONTRACT_ROUNDTRIP_MISMATCH' }),
    expect.objectContaining({ source: 'delta', path: 'elements/b.md', identity: 'item#B', code: 'SECTION_NO_NORMATIVE_KEYWORD' }),
  ]);
  expect(result.diff).toMatchObject({ summary: { total: 1, MODIFIED: 1 }, entries: [
    { kind: 'section', identity: 'item#B', operation: 'MODIFIED' },
  ] });
});

it.each([
  ['A', true, 'C'], ['B', true, 'C'], ['B', false, 'B'],
] as const)('attributes a hidden addition with an edit to %s (fence already present: %s)', async (modified, existingFence, rejected) => {
  const fence = '\n\n```md\nExample reaches EOF.';
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections:
    `## Specification\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.${existingFence ? fence : ''}` }] }));
  await writeChangeDelta(root, 'split-edits', {
    'proposal.md': '# Split edits\n',
    'elements/modified.md': elementUnit({ ...rootDeclaration, sections: `## MODIFIED Sections\n\n### Section: ${modified}\n\nRoot SHALL update ${modified}.${modified === 'B' ? fence : ''}` }),
    'elements/added.md': elementUnit({ ...rootDeclaration, sections: '## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
  });
  const result = await compileChange(root, 'split-edits');
  const pathToFix = rejected === 'C' ? 'elements/added.md' : 'elements/modified.md';
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([expect.objectContaining({
    source: 'delta', path: pathToFix, identity: `root#${rejected}`, code: 'CONTRACT_ROUNDTRIP_MISMATCH',
  })]);
  expect(result.diff.entries).toMatchObject([rejected === 'C'
    ? { kind: 'section', identity: `root#${modified}`, operation: 'MODIFIED' }
    : { kind: 'section', identity: 'root#C', operation: 'ADDED' }]);
});

it('excludes ambiguous Formal hosts without discarding diffs of uniquely addressed hosts', async () => {
  const section = (text: string) => `### Section: A\n\n${text}`;
  await writeProjectModel(root, minimalModel({ elements: [
    { identity: 'duplicate', sections: '## Specification\n\n' + section('First SHALL keep A.')
      + '\n\n### Section: Only in the first file\n\nThis MUST not become a derived removal.' },
    { identity: 'unique', sections: '## Specification\n\n' + section('Unique SHALL keep A.') },
  ] }));
  const model = path.join(root, '.xirang/model/elements');
  await fs.writeFile(path.join(model, 'second.md'), elementUnit({ identity: 'duplicate',
    sections: '## Specification\n\n' + section('Second MUST keep A.') }));
  await writeChangeDelta(root, 'ambiguous-host', {
    'proposal.md': '# Ambiguous host\n',
    'elements/duplicate.md': elementUnit({ identity: 'duplicate', sections: '## MODIFIED Sections\n\n' + section('Updated SHALL keep A.') }),
    'elements/unique.md': elementUnit({ identity: 'unique', sections: '## MODIFIED Sections\n\n' + section('Updated SHALL keep A.') }),
  });
  const result = await compileChange(root, 'ambiguous-host');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'DUPLICATE_FORMAL_IDENTITY' }));
  expect(result.diff).toMatchObject({ summary: { total: 1, MODIFIED: 1 }, entries: [
    { kind: 'section', identity: 'unique#A', operation: 'MODIFIED' },
  ] });
});

it.each([
  '- ### Section: A\n\n  Not allowed in the removal item.\n\n- ### Section: B',
  '### Section: A\n\nNot allowed after the removal heading.\n\n### Section: B',
  '### Section: A\n\n\u00a0\n\n### Section: B',
])('does not preview a Section removal with forbidden content (%j)', async selectors => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections:
    '## Specification\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.' }] }));
  await writeChangeDelta(root, 'bad-removal-item', {
    'proposal.md': '# Bad removal item\n',
    'elements/root.md': elementUnit({ ...rootDeclaration, sections:
      '## REMOVED Sections\n\n' + selectors }),
  });
  const result = await compileChange(root, 'bad-removal-item');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'UNEXPECTED_REMOVED_CONTENT' }));
  expect(result.diff).toMatchObject({ summary: { total: 1, REMOVED: 1 }, entries: [
    { kind: 'section', identity: 'root#B', operation: 'REMOVED' },
  ] });
});

it('excludes entity removals with forbidden payload while keeping an independent addition', async () => {
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'item', sections: '## Specification\n\n### Section: Rule\n\nItem SHALL keep the rule.' }],
    views: [{ identity: 'overview' }],
  }));
  await writeChangeDelta(root, 'bad-entity-removals', {
    'proposal.md': '# Bad removals\n',
    'elements/item.md': '---\nentity: element-declaration\noperation: REMOVED\nidentity: item\ntitle: Forbidden\n---\n',
    'views/overview.md': '---\nentity: authored-view\noperation: REMOVED\nidentity: overview\ninclude: "*"\ntitle: PRIVATE\n---\n\nPRIVATE\n',
    'elements/independent.md': '---\noperation: ADDED\n' + elementUnit({ identity: 'independent' }).slice(4),
  });
  const result = await runCLI(['validate', '--change', 'bad-entity-removals', '--preview', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  const issues = JSON.parse(result.stdout).diagnostics;
  expect(issues).toMatchObject([
    { scope: { file: 'elements/item.md', line: 5 }, repair: { field: ['title'] } },
    { scope: { file: 'views/overview.md', line: 5 }, repair: { field: ['include'] } },
    { scope: { file: 'views/overview.md', line: 6 }, repair: { field: ['title'] } },
    { scope: { file: 'views/overview.md', line: 9 } },
  ]);
  for (const issue of issues) expect(issue).toMatchObject({ source: 'delta', message: expect.stringContaining('UNEXPECTED_REMOVED_CONTENT') });
  const text = await runCLI(['validate', '--change', 'bad-entity-removals'], { cwd: root });
  expect(text.stderr).toContain('views/overview.md:9:');
  expect(text.stderr).toContain('Field: ["include"]');
  expect(text.stderr + result.stdout).not.toContain('PRIVATE');
  expect(JSON.parse(result.stdout).data.preview).toMatchObject({ complete: false, counts: { objects: 1, REMOVED: 0 }, objects: [
    { entity: 'element', identity: 'independent', operation: 'ADDED' },
  ] });
});

it('previews a Section edit on a Formal host when its Declaration edit is invalid', async () => {
  const declaration = { identity: 'item' };
  await writeProjectModel(root, minimalModel({ elements: [{ ...declaration, sections:
    '## Specification\n\n### Section: Rule\n\nItem SHALL keep the rule.' }] }));
  const file = 'elements/redefine.md';
  await writeChangeDelta(root, 'partial-declaration', {
    'proposal.md': '# Invalid Declaration and valid Section\n',
    [file]: '---\noperation: MODIFIED\n' + elementUnit(declaration).slice(4).replace('title: "item"', 'title: 100'),
    'elements/rule.md': elementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: Rule\n\nItem SHALL update the rule.' }),
  });

  const result = await compileChange(root, 'partial-declaration');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ source: 'delta', path: file, identity: 'item', code: 'INVALID_ELEMENT_TITLE' }),
  ]);
  expect(result.diff).toMatchObject({ summary: { total: 1, MODIFIED: 1 }, entries: [
    { kind: 'section', identity: 'item#Rule', operation: 'MODIFIED' },
  ] });
});

it('locates the second Project Root at the Delta unit that added it', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/noncanonical.md';
  await writeChangeDelta(root, 'add-root', {
    'proposal.md': '# Add root\n',
    [file]: '---\noperation: ADDED\n' + elementUnit({ identity: 'second-root', kind: 'project', parent: null }).slice(4),
  });
  const result = await compileChange(root, 'add-root');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    source: 'delta', path: file, identity: 'second-root', code: 'MULTIPLE_PROJECT_ROOTS',
  }));
});

it('locates the missing Project Root at the Delta unit that removed it', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/remove-root.md';
  await writeChangeDelta(root, 'remove-root', {
    'proposal.md': '# Remove root\n',
    [file]: '---\nentity: element-declaration\nidentity: root\noperation: REMOVED\n---\n',
  });
  const result = await compileChange(root, 'remove-root');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    source: 'delta', path: file, identity: 'root', code: 'MISSING_PROJECT_ROOT',
  }));
});

it('locates lost Project Root eligibility at the Metamodel Delta that changed it', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'metamodel/no-longer-root.md';
  await writeChangeDelta(root, 'disable-root-kind', {
    'proposal.md': '# Disable root Kind\n',
    [file]: '---\nentity: element-kind\nidentity: project\noperation: MODIFIED\ncontract: optional\nroot: false\n---\n',
  });
  const result = await compileChange(root, 'disable-root-kind');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ source: 'delta', path: file, identity: 'root', code: 'MISSING_PARENT' }),
    expect.objectContaining({ source: 'delta', path: file, identity: 'project', code: 'MISSING_PROJECT_ROOT' }),
  ]);
});

it.each(['\n', '\r\n', '\r'])('delivers the same Sections previewed, retaining Markdown with %j line endings', async ending => {
  const first = '### Section: Real rule\n\nFormatting\n----------\n\nRelated Sections\n----------------\n\nRoot SHALL keep the record. <!--\n###Section: Inline comment example -->\n\n<!--\n### Section: Commented example\nRoot SHALL NOT be installed.\n#### Acceptance Case: Commented case\nThis is an example.\n-->\n\n<div>\n```\n</div>';
  const second = '### Section: Next\n\n[The system MUST keep the record](/guide)\n\n    indented Section example' + '  '
    + '\n\n#### Acceptance Case: Literal example\n\n    indented case example' + ' \t';
  const sections = `## ADDED Sections\n\n${first}\n\n${second}`;
  const delta = elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.', sections }).replaceAll('\n', ending);
  const rendered = await renderSections(delta, `${first}\n\n${second}`);
  expect(rendered.sections.map(({ name, acceptanceCases }) => [name, acceptanceCases.map(item => item.name)]))
    .toEqual([['Real rule', []], ['Next', ['Literal example']]]);
  if (ending !== '\r\n') return;
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const source = await writeChangeDelta(root, 'preserve-markdown', { 'proposal.md': '# Preserve Markdown\n', 'elements/root.md': delta });
  const preview = await runCLI(['validate', '--change', 'preserve-markdown', '--preview', '--json'], { cwd: root });
  expect(preview).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(preview.stdout).data.preview.objects).toMatchObject([{ identity: 'root', change: { sections: [{ title: 'Next' }, { title: 'Real rule' }] } }]);
  const result = await runCLI(['archive', 'preserve-markdown', '--yes', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 0, stderr: '' });
  const location = path.join(root, '.xirang', 'model', 'elements', 'root.md');
  const formal = await fs.readFile(location, 'utf8');
  expect(formal.slice(formal.indexOf('## Specification'))).toBe(`## Specification\n\n${first}\n\n${second}\n`);
  const archives = await fs.readdir(path.join(path.dirname(source), 'archive'));
  expect(archives).toHaveLength(1);
  await expect(fs.readFile(path.join(path.dirname(source), 'archive', archives[0], 'elements', 'root.md'), 'utf8')).resolves.toBe(delta);
  expect(await runCLI(['validate', '--type', 'contract', 'root'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });
});

it.each(['', '\n', '    ', '    \n\n'])('retains EOF fence content through compilation and serialization (%j tail)', async tail => {
  const example = `\`\`\`md\nExample content.\n${tail}`;
  const section = `### Section: Rule\n\nRoot SHALL keep the example.\n\n${example}`;
  const delta = elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.',
    sections: `## ADDED Sections\n\n${section}` });
  const { rendered: formal, diff } = await renderSections(delta, section);
  expect(diff.entries).toMatchObject([{ kind: 'section', identity: 'root#Rule', operation: 'ADDED' }]);
  const fenceValue = (input: string) => unified().use(remarkParse).parse(input).children.find(node => node.type === 'code')?.value;
  expect(fenceValue(formal)).toBe(fenceValue(delta));
  expect(fenceValue(formal)).toBe(`Example content.\n${tail}`);
});

it.each([
  '    ## RENAMED Sections\n    ### Section: Literal',
  '\t## RENAMED Sections\n\t### Section: Literal',
  'Code | Value\n--- | ---\n###Section: Example | value',
  '###Section: An example\n--------------',
  'Example heading\n###Section: Another line\n==============',
  'Examples for\nADDED Sections\n----------------',
  'Examples for\nRENAMED Sections\n----------------',
])('preserves Markdown nodes containing Section-like text (%j)', async example => {
  const section = `### Section: Rule\n\nRoot SHALL keep the rule.\n\n${example}\n\n#### Acceptance Case: Observable\n\nThe example stays literal.`;
  const formal = '## Specification\n\n' + section;
  const modify = (text: string) => elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n' + text });
  const same = await compileSections(modify(section), formal);
  expect(same.diagnostics).toEqual([]);
  expect(same.diff.entries).toEqual([]);
  const updated = section.replace('Root SHALL keep the rule.', 'Root SHALL preserve the updated rule.');
  const result = await renderSections(modify(updated), updated, formal);
  expect(result.diff.entries).toMatchObject([{ identity: 'root#Rule', operation: 'MODIFIED' }]);
  expect(result.sections).toMatchObject([{ name: 'Rule', acceptanceCases: [{ name: 'Observable' }] }]);
});

it.each([
  ['plain top-level', '## REMOVED Sections\n\n- ### Section: Retired'],
  ['backticked top-level', '## REMOVED Sections\n\n- `### Section: Retired`'],
  ['nested', '## REMOVED Sections\n\n- `### Section: Retired`\n  - `### Section: Keep`'],
])('handles %s Section removal bullets alongside added Markdown', async (placement, removals) => {
  const retired = '### Section: Retired\n\nRoot SHALL follow the old rule.';
  const kept = '### Section: Keep\n\nRoot SHALL follow the surviving rule.';
  const added = '### Section: New\n\n<!-- Preserve this note. -->\nRoot SHALL follow the new rule.';
  const formal = `## Specification\n\n${kept}\n\n${retired}`;
  const delta = elementUnit({ ...rootDeclaration, sections: `## ADDED Sections\n\n${added}\n\n${removals}` });
  if (placement !== 'nested') {
    const result = await renderSections(delta, `${kept}\n\n${added}`, formal);
    expect(result.sections.map(section => section.name)).toEqual(['Keep', 'New']);
    expect(result.diff.summary).toEqual({ total: 2, ADDED: 1, MODIFIED: 0, REMOVED: 1 });
    expect(result.diff.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ identity: 'root#Retired', operation: 'REMOVED' }),
      expect.objectContaining({ identity: 'root#New', operation: 'ADDED' }),
    ]));
    if (placement === 'plain top-level') return;
  }
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections: formal }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  if (placement !== 'nested') initDelivery(root);
  const source = await writeChangeDelta(root, 'remove-section', { 'proposal.md': '# Retire a rule\n', [rootFile]: delta });
  const planned = await runCLI(['validate', '--change', 'remove-section', '--preview', '--json'], { cwd: root });
  const deliver = () => runCLI(['archive', 'remove-section', '--yes', '--json'], { cwd: root });
  if (placement === 'nested') {
    for (const result of [planned, await deliver()]) {
      expect.soft(result).toMatchObject({ exitCode: 1, stdout: expect.stringContaining('UNEXPECTED_REMOVED_CONTENT') });
      expect.soft(result.stdout).toContain(rootFile);
    }
    await expect(readModelTree(model)).resolves.toEqual(before);
    await expect(fs.readFile(path.join(source, rootFile), 'utf8')).resolves.toBe(delta);
    await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
    return;
  }
  expect(planned).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(planned.stdout).data.preview.counts).toEqual({ objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0 });
  expect(await deliver()).toMatchObject({ exitCode: 0, stderr: '' });
  const delivered = await fs.readFile(path.join(model, rootFile), 'utf8');
  expect(delivered.slice(delivered.indexOf('## Specification'))).toBe(`## Specification\n\n${kept}\n\n${added}\n`);
});

it('rejects a Section removal with an ambiguous Formal identity before preview or delivery', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{
    identity: 'item',
    sections: '## Specification\n\n### Section: Duplicated rule\n\nFirst rule.\n\n### Section: Duplicated rule\n\nSecond rule.',
  }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'elements/item.md';
  const delta = elementUnit({ identity: 'item', sections: '## REMOVED Sections\n\n### Section: Duplicated rule' });
  const source = await writeChangeDelta(root, 'ambiguous-section', { 'proposal.md': '# Remove rule\n', [file]: delta });
  for (const command of [
    ['validate', '--change', 'ambiguous-section', '--preview'],
    ['archive', 'ambiguous-section', '--yes'],
  ]) {
    const result = await runCLI([...command, '--json'], { cwd: root });
    expect.soft(result).toMatchObject({ exitCode: 1, stdout: expect.stringContaining('AMBIGUOUS_SECTION_IDENTITY') });
    expect.soft(result.stdout).toContain('item#Duplicated rule');
    expect.soft(result.stdout).toContain(file);
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('previews only independent Sections when two Delta units conflict on one identity', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration,
    sections: '## Specification\n\n### Section: A\n\nRoot SHALL keep A.' }] }));
  await writeChangeDelta(root, 'conflicting-sections', {
    'proposal.md': '# Conflicting sections\n',
    'elements/first.md': elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do one thing.' }),
    'elements/second.md': elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do another thing.\n\n## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
  });
  const result = await compileChange(root, 'conflicting-sections');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([expect.objectContaining({
    identity: 'root#A', code: 'CONFLICTING_OPERATIONS',
  })]);
  expect(result.diff).toMatchObject({ summary: { total: 1, ADDED: 1, MODIFIED: 0 }, entries: [
    { kind: 'section', identity: 'root#C', operation: 'ADDED' },
  ] });
});

it('excludes a malformed target and conflicting repeated blocks while retaining an independent entry', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration,
    sections: '## Specification\n\n### Section: A\n\nRoot SHALL keep A.' }] }));
  await writeChangeDelta(root, 'bad-targets', {
    'proposal.md': '# Bad targets\n',
    'elements/root.md': elementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do one thing.\n\n'
      + '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do another thing.\n\n## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
    'views/bad.md': '---\nentity: authored-view\noperation: ADDED\nidentity: bad\ninclude: 42\n---\n',
  });
  const result = await runCLI(['validate', '--change', 'bad-targets', '--preview', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).diagnostics).toEqual(expect.arrayContaining([
    expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/root.md' }), message: expect.stringContaining('DUPLICATE_OPERATION_BLOCK') }),
    expect.objectContaining({ scope: expect.objectContaining({ file: 'views/bad.md' }), message: expect.stringContaining('INVALID_VIEW_INCLUDE') }),
  ]));
  expect(JSON.parse(result.stdout).data.preview).toMatchObject({ complete: false, counts: { objects: 1, ADDED: 0, MODIFIED: 1 }, objects: [
    { entity: 'element', identity: 'root', change: { sections: [{ title: 'C', operation: 'ADDED' }] } },
  ] });
});

it('names both Delta source units when relationship operations conflict', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const unit = (operation: string) => `relationships:\n  - operation: ${operation}\n    source: root\n    kind: links\n    target: item\n`;
  const files = { 'views/edge-a': unit('ADDED'), 'relationships/edge-b': unit('REMOVED') };
  const source = await writeChangeDelta(root, 'conflicting-operations', { 'proposal.md': '# Conflicting operations\n', ...files });
  const result = await compileChange(root, 'conflicting-operations');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'CONFLICTING_OPERATIONS', source: 'delta', path: 'views/edge-a', message: expect.stringContaining('relationships/edge-b'),
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  for (const [file, content] of Object.entries(files)) await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(content);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('retains YAML parse and reference diagnostics without forwarding collection-key conversion notices', async () => {
  const dir = path.join(root, '.xirang');
  const file = path.join(dir, 'config.yaml');
  const source = 'extensions: []\ncontext: !note retained\ndecomposition: missing.md\noptimization:\n  ? [a, b]\n  : enabled\n';
  await fs.mkdir(dir);
  await fs.writeFile(file, source);
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  const run = (...args: string[]) => spawnSync(process.execPath, [cli, 'config', ...args, '--json'], {
    cwd: root, encoding: 'utf8', timeout: 10_000,
  });
  const projected = run('project', '--select', 'context');
  expect(projected.error).toBeUndefined();
  expect(projected.status).toBe(0);
  expect(projected.stderr).toBe('');
  await expect(fs.readFile(file, 'utf8')).resolves.toBe(source);
  expect(JSON.parse(projected.stdout).data).toEqual({ context: 'retained' });
  expect(JSON.parse(projected.stdout).diagnostics).toEqual([
    expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining('!note') }),
    expect.objectContaining({ code: 'CONFIG_ISSUES_OMITTED', level: 'info', suggestion: expect.stringContaining('config check') }),
  ]);
  const checked = run('check');
  expect(checked.error).toBeUndefined();
  expect(checked.status).toBe(1);
  expect(JSON.parse(checked.stdout).data).toMatchObject({ checkable: true, valid: false, fields: expect.any(Array) });
  expect(checked.stderr).toBe('');
  // This test owns only the diagnostics staged by its fixture (decomposition); unreadable default guidance files
  // (e.g. reassessment.md) are outside its scope and are filtered before the exact-sequence match.
  const scoped = JSON.parse(checked.stdout).diagnostics
    .filter((d: { code: string; scope: { ref: string } }) => d.code !== 'CONFIG_REFERENCE_UNREADABLE' || d.scope.ref === 'decomposition');
  expect(scoped).toEqual([
    expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining('!note') }),
    expect.objectContaining({ code: 'IGNORED_CONFIG', scope: expect.objectContaining({ ref: 'optimization' }) }),
    expect.objectContaining({ code: 'IGNORED_CONFIG', scope: expect.objectContaining({ ref: expect.stringMatching(/^optimization\./) }) }),
    expect.objectContaining({ code: 'CONFIG_REFERENCE_UNREADABLE', scope: expect.objectContaining({ ref: 'decomposition' }) }),
  ]);
  await expect(fs.readFile(file, 'utf8')).resolves.toBe(source);
}, 15_000);

it('writes a complete large archive error to piped JSON stdout in the built CLI', async () => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'views/invalid.md';
  const fields = Array.from({ length: 1400 }, (_, i) => `unknown-${'x'.repeat(400)}-${String(i).padStart(4, '0')}`);
  const unit = `---\noperation: ADDED\nentity: authored-view\nidentity: invalid\ninclude: "*"\n${fields.map(field => `${field}: true`).join('\n')}\n---\n`;
  const source = await writeChangeDelta(root, 'long-diagnostic', { [file]: unit });
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  const result = spawnSync(process.execPath, [cli, 'archive', 'long-diagnostic', '--yes', '--json'], {
    cwd: root, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024, timeout: 10_000,
  });
  expect(result.error).toBeUndefined();
  expect(result.status).toBe(1);
  expect(result.stderr).toBe('');
  const { success, diagnostics } = JSON.parse(result.stdout);
  expect(success).toBe(false);
  expect(diagnostics).toHaveLength(1);
  expect(diagnostics[0]).toMatchObject({ scope: { kind: 'delta', file, line: 6 }, identity: 'invalid', code: 'UNSUPPORTED_DELTA_FIELD' });
  expect(diagnostics[0].repair.field).toEqual([fields[0]]);
  expect(diagnostics[0].message.match(/unknown-x/g)).toHaveLength(fields.length);
  expect(diagnostics.at(-1).message).toContain(JSON.stringify(fields.at(-1)));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(unit);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
}, 15_000);

it('writes a complete archive argument error to piped JSON stdout in the built CLI', () => {
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  const flag = `--unknown-${'\u0001'.repeat(process.platform === 'win32' ? 8000 : 100_000)}-end`;
  const result = spawnSync(process.execPath, [cli, 'archive', '--json', flag], {
    cwd: root, encoding: 'utf8', maxBuffer: 2 * 1024 * 1024, timeout: 10_000,
  });
  expect(result.error).toBeUndefined();
  expect(result.status).toBe(1);
  expect(result.stderr).toBe('');
  expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'INVALID_ARGUMENT', message: `error: unknown option '${flag}'` });
}, 15_000);

it('reports missing non-interactive archive inputs as JSON without prompting or writing', async () => {
  await writeProjectModel(root, minimalModel());
  const tasks = '## Goals\n- [ ] G1: Pending goal\n';
  const source = await writeChangeDelta(root, 'needs-confirmation', { '.delta-noop': '', 'tasks.md': tasks });
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  for (const { args, message, pipe } of [
    { args: ['--abandon'], message: /Change name.*non-interactive/i, pipe: true },
    { args: ['--abandon', '--yes'], message: /Change name.*non-interactive/i },
    { args: ['needs-confirmation', '--abandon'], message: /Abandon.*--yes/i, pipe: true },
    { args: ['needs-confirmation'], message: /Invalid or unreadable tasks.md.*--yes/i },
  ]) {
    const command = ['archive', ...args, '--json'];
    const result = pipe
      ? spawnSync(process.execPath, [cli, ...command], { cwd: root, encoding: 'utf8', input: '', timeout: 10_000 })
      : await runCLI(command, { cwd: root });
    if ('status' in result) expect(result.error).toBeUndefined();
    expect('status' in result ? result.status : result.exitCode).toBe(1);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout).diagnostics.at(-1)).toMatchObject({
      code: args[0] === 'needs-confirmation' ? 'CONFIRMATION_REQUIRED' : 'CHANGE_REQUIRED', message: expect.stringMatching(message),
    });
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'tasks.md'), 'utf8')).resolves.toBe(tasks);
  await expect(fs.readdir(path.dirname(source))).resolves.toEqual([path.basename(source)]);
}, 20_000);

it('requires archive confirmation for a pending goal whose text starts on the next line', async () => {
  const tasks = '## Goals\n\n- [ ] G1:\n  Keep the rule.\n  - Contract: `root` / Section "Rule"\n  - Verify: The Formal Contract includes the rule.\n';
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'wrapped-pending-goal', {
    'proposal.md': '# Wrapped pending goal\n',
    'elements/root.md': elementUnit({ ...rootDeclaration, sections: '## ADDED Sections\n\n### Section: Rule\n\nRoot SHALL keep the rule.' }),
    'tasks.md': tasks,
  });
  expect(await runCLI(['validate', '--change', 'wrapped-pending-goal', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });

  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const result = await runCLI(['archive', 'wrapped-pending-goal', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics.at(-1)).toMatchObject({
    code: 'CONFIRMATION_REQUIRED', message: expect.stringMatching(/G1.*--yes/),
  });
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'tasks.md'), 'utf8')).resolves.toBe(tasks);
  await expect(fs.readdir(path.dirname(source))).resolves.toEqual([path.basename(source)]);
}, 15_000);

it('does not report partial progress as valid when abandoning an invalid checklist', async () => {
  await writeProjectModel(root, minimalModel());
  await writeChangeDelta(root, 'abandon-progress', {
    'proposal.md': '# Abandon with invalid tasks\n', '.delta-noop': '',
    'tasks.md': '## Goals\n\n- [x] G1:\n  Actual goal.\n  - Contract: `root` / Section "Rule"\n  - Verify: Check the rule.\n\n## Notes\n\n- [ ] G2: Not a goal.\n',
  });
  const status = await runCLI(['status', '--change', 'abandon-progress', '--json'], { cwd: root });
  expect(JSON.parse(status.stdout).data).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid' } });
  const abandon = await runCLI(['archive', 'abandon-progress', '--abandon', '--yes', '--json'], { cwd: root });
  expect(abandon.exitCode).toBe(0);
  expect(JSON.parse(abandon.stdout).diagnostics).toMatchObject([
    { repair: { templatePath: expect.stringContaining('tasks.md') } },
  ]);
});

it('rejects invalid final archive validation without moving the active Change', async () => {
  const active = path.join(root, '.xirang', 'changes', 'invalid');
  await fs.mkdir(active, { recursive: true });
  await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'extensions: []\n');
  const metamodel = path.join(active, 'metamodel');
  await fs.mkdir(metamodel);
  await fs.writeFile(path.join(metamodel, 'project.md'), '---\noperation: ADDED\nentity: element-kind\nidentity: project\nroot: true\ncontract: optional\n---\n');
  for (const json of [[], ['--json']]) {
    const result = await runCLI(['archive', 'invalid', '--yes', ...json], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(json.length ? result.stderr : result.stdout).toBe('');
    const messages = json.length ? JSON.stringify(JSON.parse(result.stdout).diagnostics) : result.stderr;
    expect(messages).toContain('MISSING_PROJECT_ROOT');
    expect((await fs.stat(active)).isDirectory()).toBe(true);
    await expect(fs.access(path.join(root, '.xirang', 'changes', 'archive'))).rejects.toThrow();
  }
});
it.each([false, true])('preserves successful archive warnings and problem-free silence (json=%s)', async json => {
  for (const warning of [false, true]) {
    const project = path.join(root, warning ? 'warning' : 'clean');
    await writeProjectModel(project, minimalModel());
    if (warning) await fs.rename(path.join(project, '.xirang/model/metamodel/project.md'), path.join(project, '.xirang/model/views/project.md'));
    initDelivery(project);
    const change = await writeChangeDelta(project, 'sample', {
      'proposal.md': '## Why\n\nPreserve the requested change and its real validation warnings.\n\n## What Changes\n\n- Revise root definition.\n',
      'elements/root.md': '---\noperation: MODIFIED\n' + elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'Updated project definition.' }).slice(4),
    });
    const flags = json ? ['--json'] : [];
    const diagnostics = ({ stdout, stderr }: { stdout: string; stderr: string }) => {
      if (json) {
        expect(stderr).toBe('');
        const issues = JSON.parse(stdout).diagnostics;
        if (!warning) expect(issues).toBeUndefined();
        else expect(issues).toContainEqual(expect.objectContaining({ code: 'ENTITY_PARTITION_MISMATCH', scope: expect.objectContaining({ file: 'views/project.md' }) }));
      } else if (!warning) expect(stderr).toBe('');
      else {
        expect(stderr).toContain('ENTITY_PARTITION_MISMATCH');
        expect(stderr).toContain('views/project.md');
      }
    };
    const archived = await runCLI(['archive', 'sample', '--yes', ...flags], { cwd: project });
    expect(archived.exitCode, archived.stderr).toBe(0);
    const location = json ? JSON.parse(archived.stdout).data.archive : archived.stdout.split('\n')[0];
    expect(location).toContain('sample');
    expect((await fs.stat(path.join(project, location))).isDirectory()).toBe(true);
    await expect(fs.access(change)).rejects.toMatchObject({ code: 'ENOENT' });
    diagnostics(archived);
    await expect(fs.readFile(path.join(project, '.xirang', 'model', 'elements', 'root.md'), 'utf8')).resolves.toContain('Updated project definition.');
  }
});
it.each([
  [['arch', 'outline', '--format', 'json'], 'PROJECT_ROOT_NOT_FOUND'],
  [['arch', 'snapshot', '--format=json'], 'PROJECT_ROOT_NOT_FOUND'],
  [['arch', 'outline', '--format', 'json', '--definition-depth', 'bad'], 'INVALID_ARGUMENT'],
  [['arch', 'snapshot', '--format', 'json', '--unknown'], 'INVALID_ARGUMENT'],
  [['new', 'change', 'BAD NAME', '--json'], 'INVALID_CHANGE_NAME'],
  [['new', 'change', '--json'], 'INVALID_ARGUMENT'],
] satisfies [string[], string][])('reports %j as %s without result data', async (args, code) => {
  if (code !== 'PROJECT_ROOT_NOT_FOUND') await writeProjectModel(root, minimalModel());
  const result = await runCLI(args, { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  const response = JSON.parse(result.stdout);
  expect(response.data).toBeUndefined();
  expect(response).toMatchObject({ success: false, diagnostics: [{ code, level: 'error' }] });
});

it('rejects retired closure syntax and conflicting modes before writing', async () => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'demo', {});
  await fs.mkdir(source, { recursive: true });
  for (const [args, message] of [
    [['sync', 'demo'], /unknown command/i],
    ...['--quick', '--no-sync', '--no-validate', '--no-verify'].map(flag => [['archive', 'demo', flag], /unknown option/i] as const),
  ] as const) {
    const result = await runCLI([...args, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics[0].message).toMatch(message);
    await expect(fs.stat(source)).resolves.toBeDefined();
  }
});

it('returns the abandoned location by exact Change name and leaves implementation untouched', async () => {
  const source = await writeChangeDelta(root, 'demo', { 'elements/broken.md': 'unparseable delta' });
  const unrelated = path.join(root, '.xirang', 'changes', 'archive', '2099-01-01-other-demo');
  await fs.mkdir(unrelated, { recursive: true });
  const impl = path.join(root, 'in-progress.ts');
  await fs.writeFile(impl, 'in-progress implementation');
  const result = await runCLI(['archive', 'demo', '--abandon', '--yes', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 0, stderr: '' });
  const { archive } = JSON.parse(result.stdout).data;
  expect(archive).toBe(path.join('.xirang', 'changes', 'archive', 'abandoned', `${new Date().toISOString().slice(0, 10)}-demo`));
  await expect(fs.readFile(path.join(root, archive, 'elements', 'broken.md'), 'utf8')).resolves.toBe('unparseable delta');
  await expect(fs.readFile(impl, 'utf8')).resolves.toBe('in-progress implementation');
  await expect(fs.stat(source)).rejects.toMatchObject({ code: 'ENOENT' });
  const retry = await runCLI(['archive', 'demo', '--json'], { cwd: root });
  expect(JSON.parse(retry.stdout).data).toEqual({ archive, alreadyArchived: true });
});


it('selects and confirms abandonment only outside JSON mode on an interactive terminal', async () => {
  const env = { CI: undefined, XIRANG_INTERACTIVE: undefined };
  const streams = [process.stdin, process.stdout].map(stream => ({ stream, tty: Object.getOwnPropertyDescriptor(stream, 'isTTY') }));
  const fixture = async (cwd: string) => {
    await writeProjectModel(cwd, minimalModel());
    return writeChangeDelta(cwd, 'demo', { 'proposal.md': '# Active\n', '.quality.json': 'unreadable quality' });
  };
  const control = path.join(root, 'control');
  const selected = await fixture(control);
  const change = await fixture(root);
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  try {
    for (const { stream } of streams) Object.defineProperty(stream, 'isTTY', { configurable: true, value: true });
    const interactive = await runCLI(['archive', '--abandon'], { cwd: control, env });
    expect(interactive.exitCode, interactive.stderr).toBe(0);
    await expect(fs.access(selected)).rejects.toMatchObject({ code: 'ENOENT' });
    const history = path.join(path.dirname(selected), 'archive', 'abandoned');
    const [receipt] = await fs.readdir(history);
    await expect(fs.readFile(path.join(history, receipt, 'proposal.md'), 'utf8')).resolves.toBe('# Active\n');

    for (const [names, code, message] of [
      [[], 'CHANGE_REQUIRED', /Change name.*non-interactive/i],
      [['demo'], 'CONFIRMATION_REQUIRED', /Abandon.*--yes/i],
    ] as const) {
      const result = await runCLI(['archive', ...names, '--abandon', '--json'], { cwd: root, env });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code, message: expect.stringMatching(message) }] });
    }
  } finally {
    for (const { stream, tty } of streams) {
      if (tty) Object.defineProperty(stream, 'isTTY', tty);
      else Reflect.deleteProperty(stream, 'isTTY');
    }
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(change, '.quality.json'), 'utf8')).resolves.toBe('unreadable quality');
  await expect(fs.readFile(path.join(change, 'proposal.md'), 'utf8')).resolves.toBe('# Active\n');
  await expect(fs.readdir(path.dirname(change))).resolves.toEqual(['demo']);
});

it.each([false, true])('reports the initiating failure and failed compensation (json=%s)', async json => {
  const source = await writeChangeDelta(root, 'move-failure', { 'proposal.md': 'Preserve me' });
  const rm = fs.rm;
  const copyFile = fs.copyFile;
  const archive = path.join(root, '.xirang', 'changes', 'archive', 'abandoned');
  const mocks = [
    vi.spyOn(fs, 'copyFile').mockImplementation(async (from, to, mode) => {
      if (path.basename(String(to)) === 'proposal.md' && String(to).startsWith(archive + path.sep)) {
        throw new Error('install injected failure');
      }
      return copyFile(from, to, mode);
    }),
    vi.spyOn(fs, 'rm').mockImplementation(async (target, options) => {
      const location = String(target);
      if (path.dirname(location) === archive && path.basename(location).endsWith('-move-failure')) {
        throw new Error('cleanup injected failure');
      }
      return rm(target, options);
    }),
  ];
  try {
    const result = await runCLI(['archive', 'move-failure', '--abandon', '--yes', ...(json ? ['--json'] : [])], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(json ? result.stderr : result.stdout).toBe('');
    if (json) expect(JSON.parse(result.stdout).diagnostics[0].code).toBe('ARCHIVE_ROLLBACK_FAILED');
    const message = json ? JSON.parse(result.stdout).diagnostics[0].message : result.stderr;
    expect(message).toContain('install injected failure');
    expect(message).toContain('cleanup injected failure');
    await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('Preserve me');
  } finally { for (const mock of mocks) mock.mockRestore(); }
});


it('completes both finished archive modes and omits incomplete or reserved history', async () => {
  const archive = path.join(root, '.xirang', 'changes', 'archive');
  const abandoned = path.join(archive, 'abandoned');
  const interrupted = path.join(archive, '2026-01-01-interrupted');
  const interruptedAbandon = path.join(abandoned, '2026-01-01-interrupted-abandon');
  for (const directory of [path.join(archive, '2026-01-01-delivered'), interrupted,
    path.join(abandoned, '2026-01-01-dropped'), interruptedAbandon, path.join(archive, 'not-a-dated-archive'),
    path.join(archive, '2026-01-01-archive'), path.join(abandoned, '2026-01-02-archive')]) {
    await fs.mkdir(directory, { recursive: true });
    if (directory !== path.join(abandoned, '2026-01-01-dropped')) {
      await fs.writeFile(path.join(directory, 'proposal.md'), 'Proposal already copied');
    }
  }
  await fs.mkdir(pendingArchivePath(interrupted));
  await fs.mkdir(pendingArchivePath(interruptedAbandon));

  const completion = await runCLI(['__complete', 'archived-changes'], { cwd: root });
  expect(completion).toMatchObject({
    exitCode: 0, stdout: '2026-01-01-delivered\tarchived change\n2026-01-01-dropped\tarchived change\n', stderr: '',
  });
  await writeChangeDelta(root, 'active', { 'proposal.md': '# Active\n' });
  await fs.mkdir(path.join(path.dirname(archive), 'scaffolded'));
  await fs.mkdir(path.join(path.dirname(archive), '.temporary'));
  await fs.mkdir(path.join(archive, '2026-02-01-active'));
  await fs.mkdir(path.join(archive, '2026-02-01-dropped'));
  const archiveNames = await runCLI(['__complete', 'archive-changes'], { cwd: root });
  expect.soft(archiveNames).toMatchObject({ exitCode: 0,
    stdout: 'active\tactive change\ndelivered\tarchived change\ndropped\tarchived change\nscaffolded\tactive change\n', stderr: '' });
  const activeOnly = await runCLI(['__complete', 'changes'], { cwd: root });
  expect(activeOnly.stdout).toBe('active\tactive change\n');
  for (const [shell, binding] of [
    ['bash', /archive\)[\s\S]*?_xirang_complete_archive_changes[ \t]*\n[ \t]*;;/],
    ['zsh', /_xirang_archive\(\)[\s\S]*?'\*: :_xirang_complete_archive_changes'/],
    ['fish', /__fish_xirang_using_subcommand archive' -a '\(__fish_xirang_archive_changes\)'/],
    ['powershell', /"archive" \{[\s\S]*?Get-OPSXArchiveChanges \| Where-Object/],
  ] as const) {
    const generated = await runCLI(['completion', 'generate', shell, '--json'], { cwd: root });
    expect(generated.exitCode, generated.stderr).toBe(0);
    const { script } = JSON.parse(generated.stdout).data as { script: string };
    expect.soft(script).toContain('xirang __complete archive-changes');
    expect.soft(script).toMatch(binding);
    if (shell === 'bash' && process.platform !== 'win32') {
      const completionPath = path.join(root, 'completion.bash');
      await fs.writeFile(completionPath, script);
      const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
      const names = execFileSync('bash', ['--noprofile', '--norc', '-c',
        'source "$1"; xirang() { command "$XIRANG_TEST_NODE" "$XIRANG_TEST_CLI" "$@"; }; COMP_WORDS=(xirang archive ""); COMP_CWORD=2; _xirang_completion; printf "%s\\n" "${COMPREPLY[@]}"',
        'bash', completionPath], { cwd: root, encoding: 'utf8', env: { ...process.env, XIRANG_TEST_NODE: process.execPath, XIRANG_TEST_CLI: cli } });
      expect.soft(names.trim().split('\n').sort()).toEqual(['active', 'delivered', 'dropped', 'scaffolded']);
    }
  }
  for (const name of ['delivered', 'dropped']) {
    const result = await runCLI(['archive', name, '--json'], { cwd: root });
    expect(result.exitCode, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).data).toMatchObject({ alreadyArchived: true });
  }
  for (const [name, mode] of [['interrupted', ''], ['interrupted-abandon', '--abandon']]) {
    const retry = await runCLI(['archive', name, ...(mode ? [mode] : [])], { cwd: root });
    expect(retry).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('Archive is incomplete') });
  }
});

it.each([false, true])('reports pending history ahead of every completed receipt (pending abandonment=%s)', async pendingAbandonment => {
  const history = path.join(root, '.xirang', 'changes', 'archive');
  const abandoned = path.join(history, 'abandoned');
  const pendingParent = pendingAbandonment ? abandoned : history;
  const destination = path.join(pendingParent, '2020-01-02-orphaned');
  const completed = [path.join(history, '2020-01-01-orphaned'), path.join(abandoned, '2020-01-01-orphaned'), path.join(pendingParent, '2020-01-03-orphaned')];
  for (const receipt of completed) await fs.mkdir(receipt, { recursive: true });
  await fs.mkdir(pendingArchivePath(destination));

  const changes = path.dirname(history);
  for (const abandon of [false, true]) {
    const index = await readArchiveHistory(history, abandon);
    expect(await resolveArchiveHistory(index, 'orphaned')).toEqual({ pending: destination });
  }
  expect(await listArchiveChoices(changes)).toEqual(new Map());
  expect(await listDatedArchiveChoices(history)).toEqual([]);
  const unrelated = path.join(history, '2020-01-01-unrelated');
  await fs.mkdir(unrelated);
  expect(await listArchiveChoices(changes)).toEqual(new Map([['unrelated', 'archived']]));
  expect(await listDatedArchiveChoices(history)).toEqual(['2020-01-01-unrelated']);
  await expect(fs.access(destination)).rejects.toMatchObject({ code: 'ENOENT' });
  await expect(fs.access(pendingArchivePath(destination))).resolves.toBeUndefined();
  for (const receipt of completed) await expect(fs.readdir(receipt)).resolves.toEqual([]);
  await fs.rmdir(pendingArchivePath(destination));
  expect(await listArchiveChoices(changes)).toEqual(new Map([['orphaned', 'archived'], ['unrelated', 'archived']]));
  expect(await listDatedArchiveChoices(history)).toEqual(['2020-01-01-orphaned', '2020-01-01-unrelated', '2020-01-03-orphaned']);
});

it.each([false, true])('blocks active retries across archive modes and dates (pending abandonment=%s)', async pendingAbandonment => {
  await writeProjectModel(root, minimalModel());
  const name = 'restored-change';
  const source = await writeChangeDelta(root, name, { 'proposal.md': '# Restored Change\n', '.delta-noop': '' });
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const history = path.join(path.dirname(source), 'archive');
  const parent = pendingAbandonment ? path.join(history, 'abandoned') : history;
  const destination = path.join(parent, `2000-01-01-${name}`);
  await fs.mkdir(pendingArchivePath(destination), { recursive: true });

  for (const flags of [[], ['--abandon']]) {
    const retry = await runCLI(['archive', name, '--yes', '--json', ...flags], { cwd: root });
    expect(retry).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(retry.stdout).diagnostics[0]).toMatchObject({
      code: 'ARCHIVE_INCOMPLETE', message: expect.stringContaining(`Archive is incomplete at ${destination}`),
    });
  }
  expect((await runCLI(['__complete', 'archive-changes'], { cwd: root })).stdout).toBe('');
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Restored Change\n');
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readdir(parent)).resolves.toEqual([path.basename(pendingArchivePath(destination))]);

  await fs.rmdir(pendingArchivePath(destination));
  expect((await runCLI(['__complete', 'archive-changes'], { cwd: root })).stdout).toBe(`${name}\tactive change\n`);
  initDelivery(root);
  const delivery = await runCLI(['archive', name, '--yes', '--json'], { cwd: root });
  expect(delivery.exitCode).toBe(0);
  expect(JSON.parse(delivery.stdout).data.archive).not.toContain('2000-01-01');
});

it('rechecks pending history after claiming the archive lock', async () => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const name = 'claim-race';
  const source = await writeChangeDelta(root, name, { 'proposal.md': '# Preserve me\n', '.delta-noop': '' });
  const changes = path.dirname(source);
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const destination = path.join(changes, 'archive', 'abandoned', `2000-01-01-${name}`);
  const mkdtemp = fs.mkdtemp;
  const hook = vi.spyOn(fs, 'mkdtemp').mockImplementation(async (...args) => {
    if (String(args[0]).startsWith(path.join(changes, '.archive-lock-'))) {
      await fs.mkdir(pendingArchivePath(destination), { recursive: true });
    }
    return mkdtemp(...args);
  });
  try {
    const retry = await runCLI(['archive', name, '--yes', '--json'], { cwd: root });
    expect(retry).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(retry.stdout).diagnostics[0].message).toContain(`Archive is incomplete at ${destination}`);
  } finally { hook.mockRestore(); }
  await expect(fs.readdir(changes)).resolves.toEqual(['archive', name]);
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Preserve me\n');
  await expect(readModelTree(model)).resolves.toEqual(before);
});

it.each([false, true])('ignores a history entry rolled back between listing and inspecting its marker (completion=%s)', async completion => {
  const changes = path.join(root, '.xirang', 'changes');
  const history = path.join(changes, 'archive', '2026-01-01-failed');
  const pending = pendingArchivePath(history);
  const active = path.join(changes, 'failed');
  await fs.mkdir(history, { recursive: true });
  await fs.mkdir(path.join(path.dirname(history), '2025-12-31-failed'));
  await fs.mkdir(pending);
  const lstat = fs.lstat;
  let rolledBack = false;
  const marker = vi.spyOn(fs, 'lstat').mockImplementation(async (location, options) => {
    if (location === pending && !rolledBack) {
      rolledBack = true;
      await fs.mkdir(active);
      await fs.rmdir(history);
      await fs.rmdir(pending);
    }
    return lstat(location, options);
  });
  try {
    const result = await runCLI(completion ? ['__complete', 'archived-changes'] : ['archive', 'failed', '--json'], { cwd: root });
    expect(rolledBack).toBe(true);
    expect(result).toMatchObject({ exitCode: completion ? 0 : 1, stderr: '' });
    if (completion) expect(result.stdout).toBe('');
    else expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
      code: 'ARCHIVE_CHANGED', message: expect.stringMatching(/changed during lookup.*retry/i),
    }]);
    await expect(fs.access(active)).resolves.toBeUndefined();
  } finally {
    marker.mockRestore();
  }
});

it.each([
  ['archive-changes', 'archive'],
  ['archive-changes', 'abandoned'],
  ['archived-changes', 'archive'],
  ['archived-changes', 'abandoned'],
])('omits same-name history from %s when a new %s attempt starts after listing', async (type, mode) => {
  const changes = path.join(root, '.xirang', 'changes');
  const history = path.join(changes, 'archive');
  const completed = path.join(history, '2026-01-01-demo');
  const unrelated = path.join(history, '2026-01-01-unrelated');
  const pendingParent = mode === 'abandoned' ? path.join(history, 'abandoned') : history;
  const destination = path.join(pendingParent, '2026-01-02-demo');
  const active = path.join(changes, 'demo');
  const captured = path.join(changes, '.archive-source-demo');
  for (const location of [completed, unrelated, active]) await fs.mkdir(location, { recursive: true });
  const lstat = fs.lstat;
  let started = false;
  const hook = vi.spyOn(fs, 'lstat').mockImplementation(async (location, options) => {
    if (location === pendingArchivePath(completed) && !started) {
      started = true;
      await fs.mkdir(pendingParent, { recursive: true });
      await fs.mkdir(pendingArchivePath(destination));
      await fs.mkdir(destination);
      await fs.rename(active, captured);
    }
    return lstat(location, options);
  });
  const choices = async () => type === 'archive-changes'
    ? [...await listArchiveChoices(changes)] : listDatedArchiveChoices(history);
  try {
    const result = await choices();
    expect(started).toBe(true);
    expect(result).toEqual(type === 'archive-changes' ? [['unrelated', 'archived']] : [path.basename(unrelated)]);
  } finally {
    hook.mockRestore();
  }
  await expect(fs.access(captured)).resolves.toBeUndefined();
  await fs.rmdir(pendingArchivePath(destination));
  expect(await choices()).toEqual(type === 'archive-changes'
    ? [['demo', 'archived'], ['unrelated', 'archived']]
    : [completed, unrelated, destination].map(location => path.basename(location)).sort());
});

it.each([
  { lookup: 'archive', rollbackBefore: 'listing' },
  { lookup: 'archive', rollbackBefore: 'marker' },
  { lookup: 'completion', rollbackBefore: 'listing' },
  { lookup: 'completion', rollbackBefore: 'marker' },
] as const)('prefers a restored source over an older archive during $lookup (before $rollbackBefore)', async ({ lookup, rollbackBefore }) => {
  const changes = path.join(root, '.xirang', 'changes');
  const history = path.join(changes, 'archive');
  const older = path.join(history, '2026-01-01-demo');
  const newer = path.join(history, '2026-01-02-demo');
  const pending = pendingArchivePath(newer);
  const active = path.join(changes, 'demo');
  await fs.mkdir(older, { recursive: true });
  await fs.mkdir(newer);
  await fs.mkdir(pending);
  const lstat = fs.lstat;
  let restored = false;
  const marker = vi.spyOn(fs, 'lstat').mockImplementation(async (location, options) => {
    if (location === (rollbackBefore === 'listing' ? history : pending) && !restored) {
      restored = true;
      await fs.mkdir(active);
      await fs.writeFile(path.join(active, 'proposal.md'), '# Restored\n');
      await fs.rmdir(newer);
      await fs.rmdir(pending);
    }
    return lstat(location, options);
  });
  try {
    const result = await runCLI(lookup === 'archive' ? ['archive', 'demo', '--json'] : ['__complete', 'archive-changes'], { cwd: root });
    expect(restored).toBe(true);
    if (lookup === 'archive') {
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(result.stdout).diagnostics[0].message).toMatch(/changed during lookup.*retry/i);
    } else {
      expect(result).toMatchObject({ exitCode: 0, stdout: 'demo\tactive change\n' });
    }
    await expect(fs.readFile(path.join(active, 'proposal.md'), 'utf8')).resolves.toBe('# Restored\n');
    await expect(fs.readdir(history)).resolves.toEqual([path.basename(older)]);
  } finally {
    marker.mockRestore();
  }
});

it.for([false, true])('retries and completes archive names at the component limit (abandon=%s)', async (abandon, context) => {
  if (process.platform === 'win32') return context.skip();
  const archive = path.join(root, '.xirang', 'changes', 'archive', ...(abandon ? ['abandoned'] : []));
  const name = 'l'.repeat(244);
  const entry = `2026-01-01-${name}`;
  const location = path.join(archive, entry);
  try { await fs.mkdir(location, { recursive: true }); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENAMETOOLONG') return context.skip('Filesystem component limit is below 255');
    throw error;
  }
  await fs.writeFile(path.join(location, 'proposal.md'), 'Legacy archive');

  const changes = path.join(root, '.xirang', 'changes');
  const history = path.join(changes, 'archive');
  expect(await listDatedArchiveChoices(history)).toEqual([entry]);
  expect(await listArchiveChoices(changes)).toEqual(new Map([[name, 'archived']]));
  expect(await resolveArchiveHistory(await readArchiveHistory(history), name)).toEqual({ receipts: [location] });
});

it('reports an archive error and incomplete model rollback in structured diagnostics', async () => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const source = await writeChangeDelta(root, 'rollback-failure', {
    'elements/root.md': '---\noperation: MODIFIED\n' + elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'New root.' }).slice(4),
  });
  const target = path.join(root, '.xirang', 'model', 'elements', 'root.md');
  const rename = fs.rename;
  let original: string | undefined;
  const hook = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
    if (from === source) throw new Error('archive move injected failure');
    if (to === target && path.basename(String(from)) === 'original') {
      original = String(from);
      throw new Error('model restore injected failure');
    }
    return rename(from, to);
  });
  try {
    const result = await runCLI(['archive', 'rollback-failure', '--yes', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const records: { code: string; message: string }[] = JSON.parse(result.stdout).diagnostics;
    const failure = records.find(record => record.code === 'MODEL_ROLLBACK_FAILED');
    expect(failure?.message).toMatch(/archive move injected failure[\s\S]*model restore injected failure/);
    expect(failure?.message).toContain(path.dirname(original!));
    await expect(fs.readFile(original!, 'utf8')).resolves.toContain('Project root definition.');
    await expect(fs.readFile(path.join(source, rootFile), 'utf8')).resolves.toContain('New root.');
    await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  } finally { hook.mockRestore(); }
});


it('warns without undoing delivery if post-commit Formal staging cleanup fails', async () => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const source = await writeChangeDelta(root, 'formal-cleanup-failure', {
    'elements/root.md': '---\noperation: MODIFIED\n' + elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'New root.' }).slice(4),
  });
  const elements = path.join(root, '.xirang', 'model', 'elements');
  const rm = fs.rm;
  const hook = vi.spyOn(fs, 'rm').mockImplementation(async (location, options) => {
    if (path.dirname(String(location)) === elements && path.basename(String(location)).startsWith('.xirang-sync-')) {
      throw new Error('Formal cleanup injected failure');
    }
    return rm(location, options);
  });
  try {
    const result = await runCLI(['archive', 'formal-cleanup-failure', '--yes', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    const { archive } = JSON.parse(result.stdout).data;
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'FORMAL_STAGING_CLEANUP', level: 'warning', message: expect.stringContaining('Formal cleanup injected failure'),
    }));
    await expect(fs.readFile(path.join(root, archive, 'elements', 'root.md'), 'utf8')).resolves.toContain('New root.');
    await expect(fs.readFile(path.join(elements, 'root.md'), 'utf8')).resolves.toContain('New root.');
    await expect(fs.access(source)).rejects.toMatchObject({ code: 'ENOENT' });
  } finally { hook.mockRestore(); }
});

it('rejects the retired quick option even for abandonment', async () => {
  const result = await runCLI(['archive', '--abandon', '--quick', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'INVALID_ARGUMENT', message: expect.stringMatching(/unknown option.*--quick/i) });
});


it.each(['archive-root', 'abandoned-to-archive', 'abandoned-to-external'] as const)('rejects a linked %s history parent for writes and lookups', async kind => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const name = 'linked-history';
  const source = await writeChangeDelta(root, name, { 'proposal.md': '# Preserve me\n' });
  const archive = path.join(path.dirname(source), 'archive');
  const external = path.join(root, 'external-history');
  const linked = kind === 'archive-root' ? archive : path.join(archive, 'abandoned');
  const target = kind === 'abandoned-to-archive' ? archive : external;
  if (kind !== 'archive-root') await fs.mkdir(archive);
  await fs.mkdir(target, { recursive: true });
  await fs.symlink(target, linked, process.platform === 'win32' ? 'junction' : 'dir');
  const flags = kind === 'archive-root' ? [] : ['--abandon'];
  const rejected = await runCLI(['archive', name, '--yes', '--json', ...flags], { cwd: root });
  expect.soft(rejected).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_ARCHIVE_HISTORY_DIRECTORY') });
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Preserve me\n');
  expect(await fs.readdir(target)).toEqual(kind === 'abandoned-to-archive' ? ['abandoned'] : []);

  const entry = '2026-01-01-other-change';
  await fs.mkdir(path.join(target, entry));
  const retry = await runCLI(['archive', 'other-change', '--json', ...flags], { cwd: root });
  expect(retry).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_ARCHIVE_HISTORY_DIRECTORY') });
  for (const type of ['archive-changes', 'archived-changes']) {
    expect(await runCLI(['__complete', type], { cwd: root })).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
  }
  if (kind === 'abandoned-to-archive') {
    const delivered = await runCLI(['archive', 'other-change', '--json'], { cwd: root });
    expect(delivered).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('INVALID_ARCHIVE_HISTORY_DIRECTORY') });
  }
});

it('returns the matching history after a same-day reuse of the exact Change name', async () => {
  await writeProjectModel(root, minimalModel());
  const flags = ['--yes', '--json'];
  const archive = async (...options: string[]) => {
    const result = await runCLI(['archive', 'demo', ...options, ...flags], { cwd: root });
    expect(result.exitCode).toBe(0);
    return JSON.parse(result.stdout);
  };
  await writeChangeDelta(root, 'demo', { 'proposal.md': 'First delivered version.' });
  await fs.appendFile(path.join(root, '.xirang/config.yaml'), 'hooks: {archive.after: [archived]}\n');
  initDelivery(root);
  const delivery = await archive();
  expect(delivery.guidance).toMatchObject([{ point: 'archive.after', sections: [{ content: expect.stringContaining('archived') }] }]);
  await writeChangeDelta(root, 'demo', { 'proposal.md': 'Second abandoned version.' });
  const abandonment = await archive('--abandon');
  expect(await archive('--abandon')).toEqual({ success: true, data: { archive: abandonment.data.archive, alreadyArchived: true } });
  expect(await archive()).toEqual({ success: true, data: { archive: delivery.data.archive, alreadyArchived: true } });
});

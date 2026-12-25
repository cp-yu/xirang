import { execFileSync, spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
import { fileURLToPath } from 'node:url';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { afterEach, beforeEach, expect, it, onTestFinished, vi } from 'vitest';
import { listArchiveChoices, listDatedArchiveChoices, pendingArchivePath, readArchiveHistory, resolveArchiveHistory } from '../../src/core/archive-paths.js';
import * as artifactRepairs from '../../src/core/artifact-repair.js';
import { compileChange } from '../../src/core/change-compiler.js';
import { withWriteClaim } from '../../src/core/write-claim.js';
import { prepareChangeSync } from '../../src/core/change-sync.js';
import { parseSemanticDeltaFiles } from '../../src/core/model/delta.js';
import { decodeSemanticFiles, parseSemanticModelFiles, readModelTree } from '../../src/core/model/parser.js';
import { serializeElementUnit } from '../../src/core/model/serializer.js';
import type { ModelDiagnostic } from '../../src/core/model/types.js';
import { getActiveChangeIds } from '../../src/utils/item-discovery.js';
import { elementKindUnit, deltaElementUnit, elementUnit, minimalModel, writeChangeDelta as writeDelta, writeProjectModel as writeModel } from '../helpers/model-fixture.js';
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
  ['list', '--sort'], ['config', 'project', '--select'], ['hooks', '--read'], ['arch', 'search', 'term', '--limit'],
])('does not consume --json as the value for %s', async (...args) => {
  const result = await runCLI([...args, '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout)).toMatchObject({ success: false,
    diagnostics: [{ code: 'ARGUMENT_INVALID', scope: { kind: 'command' }, message: expect.stringContaining(args.at(-1)!),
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
      code: 'ARGUMENT_INVALID', suggestion: expect.stringContaining('xirang update'),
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
  for (const args of [['config', 'project', '--select', 'context'], ['arch', 'check'], ['new', 'change', 'example']]) {
    const result = await runCLI([...args, '--json'], { cwd });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'PROJECT_DIRECTORY_MISSING', scope: { kind: 'directory', ref: cwd }, suggestion: expect.stringContaining(nested),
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
  expect(result.diagnostics).toMatchObject([{ code: 'CHANGE_NAME_INVALID', level: 'error' }]);
  expect(result.diagnostics[0]).not.toHaveProperty('suggestion');
  expect(diagnosticRegistry).not.toHaveProperty('COMMAND_ERROR');
});

it.each([false, true])('withholds Change creation and deduplicates repair guidance (distinct prompt: %s)', async distinctPrompt => {
  const workspace = path.join(root, '.xirang');
  const model = path.join(workspace, 'model');
  await fs.mkdir(path.join(model, 'elements'), { recursive: true });
  await fs.writeFile(path.join(workspace, 'config.yaml'), 'extensions: []\n');
  const files = [
    { file: path.join('elements', 'first.md'), contents: '---\nentity: element-declaration\nidentity: [\n---\n' },
    { file: path.join('elements', 'no-closing-delimiter.md'), contents: '---\nentity: element-declaration\nidentity: 123\n' },
    { file: path.join('elements', 'one.md'), contents: '---\nentity: element-declaration\nidentity: 123\n---\n' },
    { file: path.join('elements', 'two.md'), contents: '---\nentity: element-declaration\n# note\nidentity: 123\n---\n' },
  ];
  for (const { file, contents } of files) await fs.writeFile(path.join(model, file), contents);

  // Current Semantic Model repairs share a prompt; vary it without changing the template or location.
  const extraInstruction = 'Check the intended Element identity.';
  if (distinctPrompt) {
    const { artifactRepair } = artifactRepairs;
    const spy = vi.spyOn(artifactRepairs, 'artifactRepair').mockImplementation((template, instructions, field, location) =>
      artifactRepair(template, template === 'model-element-declaration.md' && location?.line === 4 ? extraInstruction : instructions, field, location));
    onTestFinished(() => { spy.mockRestore(); });
  }

  const suggestion = 'Obtain separate user authorization before repairing the Semantic Model.';
  const args = ['new', 'change', 'blocked'];
  const json = await runCLI([...args, '--json'], { cwd: root });
  const text = await runCLI(args, { cwd: root });
  expect(json).toMatchObject({ exitCode: 1, stderr: '' });
  expect(text).toMatchObject({ exitCode: 1, stdout: '' });
  const result = JSON.parse(json.stdout);
  expect(result).toEqual({ success: false, diagnostics: [{
    code: 'MODEL_INVALID', level: 'error', scope: { kind: 'command', ref: 'new change' }, message: expect.any(String), suggestion,
  }] });
  const prefix = 'error[MODEL_INVALID] ';
  expect(text.stderr.startsWith(prefix)).toBe(true);
  const textLines = text.stderr.slice(prefix.length).trimEnd().split('\n');
  expect(textLines.pop()).toBe(suggestion);
  expect(text.stderr.split(prefix)).toHaveLength(2);

  const [first, noClosingDelimiter, one, two] = files.map(({ file }) => file.split(path.sep).join('/'));
  const locations = [
    [`${first}:4: UNIT_FRONTMATTER_MALFORMED: `, 'Position: 4:1 (byte offset 44)'],
    [`${noClosingDelimiter}: UNIT_FRONTMATTER_MALFORMED: `],
    [`${one}:3: IDENTITY_MISSING: `, 'Field: ["identity"]', 'Position: 3:1 (byte offset 32)'],
    [`${two}:4: IDENTITY_MISSING: `, 'Field: ["identity"]', 'Position: 4:1 (byte offset 39)'],
  ];
  for (const lines of [textLines, (result.diagnostics[0].message as string).split('\n')]) {
    for (const [error, ...details] of locations) {
      expect(lines.filter(line => line.startsWith(error)), error).toHaveLength(1);
      const index = lines.findIndex(line => line.startsWith(error));
      expect(lines.slice(index + 1, index + 1 + details.length)).toEqual(details);
    }
    const templates = lines.filter(line => line.startsWith('Template: ')).map(line => path.basename(line.slice('Template: '.length)));
    expect(templates.sort()).toEqual(['model-element-declaration.md', 'model.md']);
    const prompts = lines.filter(line => line.startsWith('Agent prompt: '));
    expect(prompts).toHaveLength(distinctPrompt ? 2 : 1);
    expect(prompts.filter(line => line.includes(extraInstruction))).toHaveLength(distinctPrompt ? 1 : 0);
    expect(lines.at(-1)).toBe('Cannot create the Change because the current Semantic Model is invalid.');
    expect(lines).not.toContain(suggestion);
  }
  expect(diagnosticRegistry.MODEL_INVALID).not.toHaveProperty('suggestion');
  for (const { file, contents } of files) expect(await fs.readFile(path.join(model, file), 'utf8')).toBe(contents);
  for (const directory of ['changes', 'exchange']) {
    await expect(fs.access(path.join(workspace, directory))).rejects.toMatchObject({ code: 'ENOENT' });
  }
});

it.each([false, true])('creates a Change with no Semantic Model units (model directory exists: %s)', async present => {
  const workspace = path.join(root, '.xirang');
  await fs.mkdir(workspace);
  if (present) await fs.mkdir(path.join(workspace, 'model'));
  await fs.writeFile(path.join(workspace, 'config.yaml'), 'extensions: []\n');
  const outcome = await runCLI(['new', 'change', 'first-change', '--json'], { cwd: root });
  expect(outcome).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(outcome.stdout)).toEqual({ success: true });
  expect(await fs.readdir(path.join(workspace, 'changes', 'first-change'))).toEqual(['.change-instance-id']);
});

it('isolates argument failures, valid empty queries and text output across invocations', async () => {
  await writeProjectModel(root, minimalModel());
  await fs.mkdir(path.join(root, '.xirang/changes'), { recursive: true });
  for (const args of [['unknown', 'list', '--json'], ['list', '--bad', '--json'], ['arch', 'outline', '--format=json', '--json'],
    ['arch', 'snapshot', '--json'], ['config', 'project', '--read', 'correctionReview', '--json']]) {
    const result = await runCLI(args, { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{
      code: 'ARGUMENT_INVALID', level: 'error',
    }] });
  }
  const empty = await runCLI(['list', '--json'], { cwd: root });
  expect(empty).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(empty.stdout)).toEqual({ success: true, data: { changes: [] } });
  const text = await runCLI(['list'], { cwd: root });
  expect(text.stdout).toContain('There are no active Changes');
  for (const args of [['arch', 'query', '--', '--json']]) {
    const result = await runCLI(args, { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe('');
    expect(result.stderr).not.toBe('');
  }
});

it.each([['--format=json'], ['--format', 'json']])('rejects %s without implicitly switching to JSON output', async (...flags) => {
  await writeProjectModel(root, minimalModel());
  const result = await runCLI(['arch', 'outline', ...flags], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stdout: '' });
  expect(result.stderr).toContain('--format');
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
  expect(JSON.parse(edit.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'TERMINAL_INTERACTIVE_REQUIRED' }] });
  await expect(fs.access(file)).rejects.toMatchObject({ code: 'ENOENT' });
  await fs.mkdir(path.dirname(file), { recursive: true });
  const source = '{"featureFlags":{"enabled":false}}';
  await fs.writeFile(file, source);
  const reset = await runCLI(['config', 'reset', '--json'], { cwd: root, env });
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
  expect(await runCLI(['check', '--changes'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
});
it('returns the existing archive location on retries in either mode', async () => {
  const archive = path.posix.join('.xirang', 'changes', 'archive', '2026-01-01-demo');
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
])('rejects a duplicate current Semantic Model identity at %s even for a no-Delta delivery', async (original, duplicate) => {
  await writeProjectModel(root, minimalModel({
    relationshipKinds: [{ identity: 'links' }],
    relationships: [{ source: 'root', kind: 'links', target: 'root' }],
  }));
  const model = path.join(root, '.xirang', 'model');
  await fs.copyFile(path.join(model, original), path.join(model, duplicate));
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'no-delta', { '.delta-noop': '' });

  const result = await compileChange(root, 'no-delta');
  const [first, second] = [original, duplicate].sort();
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'IDENTITY_DUPLICATE', source: 'current', path: second, message: expect.stringContaining(first),
  }));
  if (original === rootFile) {
    const refused = await runCLI(['archive', 'no-delta', '--yes', '--json'], { cwd: root });
    expect(refused).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(refused.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'IDENTITY_DUPLICATE', scope: expect.objectContaining({ file: second }), message: expect.stringContaining(first),
    }));
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, '.delta-noop'), 'utf8')).resolves.toBe('');
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('rejects validation and delivery when a POSIX name is not UTF-8', async context => {
  if (process.platform === 'win32') return context.skip();
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const add = (identity: string) => deltaElementUnit({ identity }, 'ADDED');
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

  const checked = await runCLI(['check', 'bad-path', '--json'], { cwd: root });
  expect(checked.exitCode).toBe(1);
  expect(JSON.parse(checked.stdout).diagnostics).toEqual([expect.objectContaining({
    scope: expect.objectContaining({ file: 'elements' }), code: 'UNIT_PATH_ENCODING_INVALID', message: expect.stringContaining('756e69742d802e6d64'),
  })]);
  expect(JSON.parse(checked.stdout).data).toMatchObject({ valid: false });
  expect((await compileChange(root, 'bad-path')).diff.entries).toMatchObject([{ identity: 'utf8-unit', operation: 'ADDED' }]);

  const result = await runCLI(['archive', 'bad-path', '--yes', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('UNIT_PATH_ENCODING_INVALID') });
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

it('indexes and delivers extensionless hidden Delta units without applying CLI staging files', async () => {
  await writeProjectModel(root, minimalModel({ relationshipKinds: [{ identity: 'links' }] }));
  const add = (identity: string) => deltaElementUnit({ identity }, 'ADDED');
  const source = await writeChangeDelta(root, 'hidden-units', {
    'proposal.md': '# Hidden Delta units\n',
    'elements/.author-unit': add('hidden-unit'),
    'elements/.drafts/another-unit': add('nested-unit'),
    'relationships/.edges': '{"relationships":[{"operation":"ADDED","source":"hidden-unit","kind":"links","target":"nested-unit"}]}\n',
    'elements/.author-unit.12345678-1234-4321-8765-0123456789ab.tmp': add('staged-unit'),
    'elements/.gitkeep': '',
  });

  initDelivery(root);
  const index = await runCLI(['expected', 'hidden-units', '--json'], { cwd: root });
  expect(index.exitCode, index.stderr).toBe(0);
  expect(JSON.parse(index.stdout).data.counts).toMatchObject({ ADDED: 3, objects: 3 });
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
    code: 'UNIT_MALFORMED', source: 'delta', path: 'relationships/.edges',
  }));
  if (delta.startsWith('relationships:')) {
    for (const args of [['check', 'broken-hidden-relation'], ['archive', 'broken-hidden-relation', '--yes']]) {
      const rejected = await runCLI([...args, '--json'], { cwd: root });
      expect(rejected).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(rejected.stdout).diagnostics).toContainEqual(expect.objectContaining({
        code: 'UNIT_MALFORMED', scope: expect.objectContaining({ file: 'relationships/.edges' }),
      }));
    }
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'relationships/.edges'), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('compiles a split Element and its Sections with the same order after renaming all source files', async () => {
  const host = deltaElementUnit({ identity: 'split-host' });
  const sections = (headings: string[]) => host + '## ADDED Sections\n\n' + headings.map(heading =>
    `### Section: ${heading}\nThe system SHALL provide this behavior.\n`).join('\n');
  let expected: string | undefined;
  for (const [declaration, one, two] of [['01', '02', '03'], ['30', '20', '10']]) {
    const project = path.join(root, declaration);
    await writeProjectModel(project, minimalModel());
    await writeChangeDelta(project, 'split-element', {
      'proposal.md': '# Split Element\n',
      [`elements/${declaration}.md`]: deltaElementUnit({ identity: 'split-host' }, 'ADDED'),
      [`elements/${one}.md`]: sections(['B first', 'A second']),
      [`elements/${two}.md`]: sections(['C third']),
    });
    initDelivery(project);
    const index = await runCLI(['expected', 'split-element', '--json'], { cwd: project });
    expect(index.exitCode, index.stderr).toBe(0);
    expect(JSON.parse(index.stdout).data.counts).toMatchObject({ ADDED: 1, objects: 1 });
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
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'removed-host', sections: '## Contract\n\n' + oldSection }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const sectionFile = `elements/${section}.md`;
  const delta = deltaElementUnit({ identity: 'removed-host' }) + `## ${operation} Sections\n\n`
    + `### Section: ${operation === 'ADDED' ? 'New' : 'Still needed'}\nThe system SHALL provide new behavior.\n`;
  const source = await writeChangeDelta(root, 'remove-host', {
    'proposal.md': '# Remove a host\n',
    [`elements/${declaration}.md`]: '---\nentity: element-declaration\noperation: REMOVED\nidentity: removed-host\n---\n',
    [sectionFile]: delta,
  });
  const result = await compileChange(root, 'remove-host');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'DELTA_SECTION_HOST_REMOVED', source: 'delta', path: sectionFile,
    identity: `removed-host#${operation === 'ADDED' ? 'New' : 'Still needed'}`,
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, sectionFile), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('requires .delta-noop to validate a Change with only writeback staging and placeholders', async () => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'staging-only', {
    'proposal.md': '# Staging-only change\n',
    'elements/.draft.12345678-1234-4321-8765-0123456789ab.tmp': deltaElementUnit({ identity: 'staged' }, 'ADDED'),
    'relationships/.gitkeep': '',
  });
  const check = () => runCLI(['check', 'staging-only', '--json'], { cwd: root });
  const rejected = await check();
  expect(rejected.exitCode).toBe(1);
  expect(rejected.stdout).toContain('CHANGE_EMPTY');
  expect(JSON.parse(rejected.stdout).data.checks.delta).toBe('failed');

  await fs.writeFile(path.join(source, '.delta-noop'), '');
  expect((await check()).exitCode).toBe(0);
  const marked = await runCLI(['expected', 'staging-only', '--json'], { cwd: root });
  expect(marked).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(marked.stdout).data.counts.objects).toBe(0);
});

it('rejects a new owner of the exact path of a removed current Semantic Model unit', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'old-id', fileName: 'new-id' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'path-reuse', {
    'elements/add.md': deltaElementUnit({ identity: 'new-id' }, 'ADDED'),
    'elements/remove.md': '---\nentity: element-declaration\noperation: REMOVED\nidentity: old-id\n---\n',
  });
  await expect(prepareChangeSync(root, 'path-reuse')).rejects.toThrow(
    /element-declaration old-id.*element-declaration new-id.*both resolve to `\.xirang\/model\/elements\/new-id\.md`/);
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
    /root -\[old\]-> child.*child -\[new\]-> root.*both resolve to `\.xirang\/model\/relationships\/new\.yaml`/);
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

it.each(['Delta', 'current Semantic Model'])('reports a %s partition that is a regular file even with an independent Section', async damaged => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const source = await writeChangeDelta(root, 'bad-partition', {
    'proposal.md': '# Bad partition\n',
    'elements/root.md': deltaElementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root',
      definition: 'Project root definition.', sections: '## ADDED Sections\n\n### Section: New\n\nRoot SHALL keep the record.' }),
  });
  const badPartition = path.join(damaged === 'Delta' ? source : model, 'relationships');
  if (damaged === 'current Semantic Model') await fs.rmdir(badPartition);
  await fs.writeFile(badPartition, 'Not a directory.');

  const checked = await runCLI(['check', 'bad-partition', '--json'], { cwd: root });
  expect(checked.exitCode).toBe(1);
  expect(JSON.parse(checked.stdout).diagnostics[0]).toMatchObject({ scope: { ref: 'bad-partition', kind: 'change', file: 'relationships' }, code: 'MODEL_DIRECTORY_INVALID' });
  expect(JSON.parse(checked.stdout).data).toMatchObject({ valid: false });
  expect((await compileChange(root, 'bad-partition')).diff.entries).toMatchObject([{ identity: 'root#New', operation: 'ADDED' }]);
  const delivery = await runCLI(['archive', 'bad-partition', '--yes', '--json'], { cwd: root });
  expect(delivery).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('MODEL_DIRECTORY_INVALID') });
  await expect(fs.readFile(badPartition, 'utf8')).resolves.toBe('Not a directory.');
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  await fs.unlink(badPartition);
  await expect(readModelTree(model)).resolves.toEqual(before);
});

it.each(['delta-partition', 'current-partition', 'current-root'])('rejects linked semantic roots before reading or writing their target (%s)', async linked => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'linked-item' }] }));
  const model = path.join(root, '.xirang', 'model');
  const currentUnit = 'elements/linked-item.md';
  const initial = await readModelTree(model);
  const delta = deltaElementUnit({ identity: 'linked-item', definition: 'Planned definition.' }, 'MODIFIED');
  const source = await writeChangeDelta(root, 'linked-root', {
    'proposal.md': '# Linked root\n', 'design.md': 'Update the existing definition.\n', [currentUnit]: delta,
  });
  const symbolic = linked === 'delta-partition' ? path.join(source, 'elements') : linked === 'current-root' ? model : path.join(model, 'elements');
  const external = path.join(root, 'outside-semantic-tree');
  await fs.rename(symbolic, external);
  await fs.symlink(process.platform === 'win32' ? external : path.relative(path.dirname(symbolic), external), symbolic,
    process.platform === 'win32' ? 'junction' : 'dir');
  const externalFile = path.join(external, linked === 'current-root' ? currentUnit : 'linked-item.md');
  const outsideBefore = await fs.readFile(externalFile);
  if (linked === 'delta-partition') {
    const status = await runCLI(['status', 'linked-root', '--no-quality', '--files', '--json'], { cwd: root });
    expect(status.exitCode, status.stderr).toBe(0);
    expect(JSON.parse(status.stdout).data.formation.artifacts.find((item: { id: string }) => item.id === 'semantic-delta'))
      .toMatchObject({ status: 'ready', outputs: [] });
  }
  const checked = await runCLI(['check', 'linked-root', '--json'], { cwd: root });
  expect(checked.exitCode).toBe(1);
  expect(JSON.parse(checked.stdout).diagnostics).toContainEqual(expect.objectContaining({
    scope: expect.objectContaining({ file: linked === 'current-root' ? '.' : 'elements' }),
    code: 'MODEL_DIRECTORY_INVALID', message: expect.stringContaining(symbolic),
  }));
  expect(JSON.parse(checked.stdout).data).toMatchObject({ valid: false });
  const delivery = await runCLI(['archive', 'linked-root', '--yes', '--json'], { cwd: root });
  expect(delivery).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('MODEL_DIRECTORY_INVALID') });
  expect(JSON.parse(delivery.stdout).diagnostics).toContainEqual(expect.objectContaining({ message: expect.stringContaining(symbolic) }));
  await expect(fs.readFile(externalFile)).resolves.toEqual(outsideBefore);
  expect((await fs.lstat(symbolic)).isSymbolicLink()).toBe(true);
  await expect(fs.readFile(path.join(source, currentUnit), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  if (linked === 'delta-partition') await expect(readModelTree(model)).resolves.toEqual(initial);
});

it('rejects a linked active Change before resolving status artifacts or goals', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/root.md';
  const source = await writeChangeDelta(root, 'linked-change', {
    'proposal.md': '# Linked Change\n', 'design.md': '# Design\n',
    'tasks.md': '## Goals\n\n- [x] G1: Example\n  - Contract: Example contract\n  - Verification: Example check\n',
    [file]: deltaElementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root',
      definition: 'Project root definition.', sections: '## ADDED Sections\n\n### Section: Sample\n\nRoot SHALL do this.' }),
  });
  const external = path.join(root, 'external-active-change');
  await fs.rename(source, external);
  await fs.symlink(external, source, process.platform === 'win32' ? 'junction' : 'dir');
  const status = await runCLI(['status', 'linked-change', '--no-quality', '--json'], { cwd: root });
  expect(status).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('CHANGE_DIRECTORY_INVALID') });
  expect(JSON.parse(status.stdout).diagnostics[0].message).toContain(source);
  expect(status.stdout).not.toContain('external-active-change');
  const archive = await runCLI(['archive', 'linked-change', '--yes', '--json'], { cwd: root });
  expect(archive).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(archive.stdout).diagnostics[0]).toMatchObject({ code: 'CHANGE_UNKNOWN', message: 'Unknown Change `linked-change`.' });
  expect(JSON.parse(status.stdout).data).toBeUndefined();
  expect((await fs.lstat(source)).isSymbolicLink()).toBe(true);
  await expect(fs.access(path.join(external, file))).resolves.toBeUndefined();
});

it.each([
  ['element-kind', 'group', 'parents', 'capability'],
  ['element-kind', 'group', 'children', '[null]'],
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
    code: 'KIND_CONSTRAINT_INVALID', source: 'delta', path: file, identity,
    repair: expect.objectContaining({ field: expect.arrayContaining([field]) }),
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('keeps a readable current Semantic Model Relationship when its YAML comment resembles a Contract heading', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const file = 'relationships/links.yaml';
  const edge = '    source: root\n    kind: links\n    target: item\n';
  await fs.writeFile(path.join(root, '.xirang/model', file), 'unexpected: true\nrelationships:\n  - ' + edge.trimStart() + '\n## Contract\n');
  await writeChangeDelta(root, 'existing-edge', {
    'proposal.md': '# Existing edge\n',
    [file]: 'relationships:\n  - operation: ADDED\n' + edge,
  });
  const result = await runCLI(['check', 'existing-edge', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).diagnostics).toEqual([
    expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'current', code: 'RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED' }),
    expect.objectContaining({ scope: expect.objectContaining({ file }), source: 'delta', code: 'DELTA_ADDED_TARGET_EXISTS' }),
  ]);
  expect(JSON.parse(result.stdout).data).toMatchObject({ valid: false });
  const current = await runCLI(['arch', 'check', '--json'], { cwd: root });
  expect(current.exitCode).toBe(1);
  expect(JSON.parse(current.stdout).diagnostics).toMatchObject([{ code: 'RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED' }]);
});

it('rejects unsupported Relationship container fields even with valid entries', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'relationships/links.yaml';
  const delta = 'operation: RENAMED\nrelationships:\n  - operation: ADDED\n    source: root\n    kind: links\n    target: item\n';
  const source = await writeChangeDelta(root, 'bad-container', { 'proposal.md': '# Invalid container\n', [file]: delta });
  for (const command of [['check', 'bad-container'], ['archive', 'bad-container', '--yes']]) {
    const result = await runCLI([...command, '--json'], { cwd: root });
    expect.soft(result.exitCode, result.stderr).toBe(1);
    expect.soft(result.stdout).toContain('RELATIONSHIP_CONTAINER_FIELD_UNSUPPORTED');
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
  const delta = '---\noperation: ADDED\nentity: element-kind\nidentity: extra\ncontract: optional\nparents: [missing-kind]\n---\n';
  const source = await writeChangeDelta(root, 'missing-kind-reference', { 'proposal.md': '# Missing Kind reference\n', [file]: delta });
  const result = await compileChange(root, 'missing-kind-reference');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'KIND_REFERENCE_UNKNOWN', source: 'delta', path: file, identity: 'extra',
  }));
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it.each(['delta', 'current'])('locates a target Relationship diagnostic in its actual %s container', async origin => {
  const currentFile = 'relationships/nested/actual-current.yaml';
  const deltaFile = 'relationships/nested/actual-delta.yaml';
  const relationship = 'relationships:\n  - source: item\n    kind: links\n    target: root\n';
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  if (origin === 'current') {
    const container = path.join(model, currentFile);
    await fs.mkdir(path.dirname(container), { recursive: true });
    await fs.writeFile(container, relationship);
  }
  const before = await readModelTree(model);
  const units: Record<string, string> = origin === 'delta' ? {
    [deltaFile]: 'relationships:\n  - operation: ADDED\n    source: item\n    kind: missing-kind\n    target: root\n',
  } : { 'metamodel/links.md': '---\noperation: REMOVED\nentity: relationship-kind\nidentity: links\n---\n' };
  const name = 'invalid-relationship';
  const source = await writeChangeDelta(root, name, { 'proposal.md': '# Invalid relationship\n', ...units });
  const expectedPath = origin === 'delta' ? deltaFile : currentFile;
  const result = await compileChange(root, name);
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'RELATIONSHIP_KIND_UNKNOWN', source: origin, path: expectedPath,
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
    const status = await runCLI(['status', 'invalid-marker', '--no-quality', '--files', '--json'], { cwd: root });
    expect(status.exitCode, status.stderr).toBe(0);
    expect.soft(JSON.parse(status.stdout).data.formation.artifacts.find((item: { id: string }) => item.id === 'semantic-delta'))
      .toMatchObject({ status: present ? 'done' : 'ready', outputs: [], completionMarker: { present } });
    const checked = await runCLI(['check', 'invalid-marker', '--json'], { cwd: root });
    expect.soft(checked.exitCode, checked.stderr).toBe(present ? 0 : 1);
    expect(JSON.parse(checked.stdout).data.checks.delta).toBe(present ? 'ok' : 'failed');
    if (!present) expect.soft(checked.stdout).toContain('CHANGE_EMPTY');
  };
  await check(false);
  await fs.rm(marker, { recursive: true });
  await fs.writeFile(marker, '');
  await check(true);
});

it.each(['header', 'body'])('rejects validation and delivery when the current Semantic Model %s is unreadable', async damaged => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang/model');
  const file = 'metamodel/not-the-identity.md';
  const unit = elementUnit({ identity: 'existing', sections: '## Contract\n\n### Section: Rule\n\nItem SHALL retain the rule.' });
  await fs.writeFile(path.join(model, file), damaged === 'body' ? Buffer.concat([Buffer.from(unit), Buffer.from([0x80])]) : unit.replace(/^definition:.*$/m, 'definition: ['));
  const source = await writeChangeDelta(root, 'partial', {
    'proposal.md': '# Partial\n', 'elements/claim.md': deltaElementUnit({ identity: 'existing' }, 'ADDED'),
    'elements/independent.md': deltaElementUnit({ identity: 'root', kind: 'project', parent: null, sections: '## ADDED Sections\n\n### Section: Safe\n\nRoot SHALL retain the rule.' }),
  });
  const before = await readModelTree(model);
  const checked = await runCLI(['check', 'partial', '--json'], { cwd: root });
  expect(checked.exitCode).toBe(1);
  expect(JSON.parse(checked.stdout).data).toMatchObject({ valid: false });
  expect((await compileChange(root, 'partial')).diff.entries).toMatchObject([{ identity: 'root#Safe', operation: 'ADDED' }]);
  const result = await runCLI(['archive', 'partial', '--yes', '--json'], { cwd: root });
  for (const response of [checked, result]) {
    expect(response).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(response.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: damaged === 'body' ? 'UNIT_ENCODING_INVALID' : 'UNIT_FRONTMATTER_MALFORMED', scope: expect.objectContaining({ file }),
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
    level: 'error', path: file, line,
    ...(code === 'UNIT_FRONTMATTER_MALFORMED' ? {} : { identity }),
    repair: { templatePath: expect.stringContaining('delta'), ...(field && { field: [field] }) },
  });
}

function compileSections(delta: string, current?: string) {
  const base = parseSemanticModelFiles([
    ['metamodel/project.md', projectKind], [rootFile, elementUnit({ ...rootDeclaration, sections: current })],
  ]);
  expect(base.diagnostics).toEqual([]);
  return compileChange(root, 'sections', { base, plan: { plans: [], diagnostics: [] }, deltaFiles: new Map([[rootFile, delta]]) });
}

async function renderSections(delta: string, expected: string, current?: string) {
  const result = await compileSections(delta, current);
  expect(result.diagnostics).toEqual([]);
  const target = result.target!.elements[0];
  const rendered = serializeElementUnit(target);
  expect(rendered.slice(rendered.indexOf('## Contract'))).toBe(`## Contract\n\n${expected}\n`);
  const reread = parseSemanticModelFiles([[rootFile, rendered]]);
  expect(reread.diagnostics).toEqual([]);
  expect(reread.model.elements).toEqual([target]);
  return { rendered, sections: target.sections, diff: result.diff };
}

it.each([
  ['metamodel/capability.md', 'element-kind', 'identity: capability\ncontract: optional\n', 'root: "true"', 'ELEMENT_KIND_ROOT_INVALID'],
  ['elements/root.md', 'element-declaration', 'identity: root\nkind: project\ndefinition: Updated definition.\n', 'parent: [not-present]', 'ELEMENT_PARENT_INVALID'],
])('rejects malformed %s frontmatter (%s, %s, %s)', (file, entity, fields, malformed, code) => {
  const operation = 'MODIFIED';
  expectInvalidDelta(file, `---\noperation: ${operation}\nentity: ${entity}\n${fields}${malformed}\n---\n`, code,
    entity === 'element-declaration' ? 7 : 6, path.parse(file).name, malformed.split(':')[0]);
});

it.each(['---not a delimiter', '----', '--- # hidden prose'])('rejects a Delta with a malformed closing delimiter (%s)', delimiter => {
  const unit = `---\noperation: ADDED\nentity: element-kind\nidentity: new-kind\ncontract: optional\n${delimiter}\nKind semantics.\n`;
  expectInvalidDelta('metamodel/new-kind.md', unit, 'UNIT_FRONTMATTER_MALFORMED', 6);
});

it.each(['[project]', 'null', 'false', '"project/root"'])('rejects an invalid Element kind (%s) in a MODIFIED Declaration with Sections', kind => {
  const sections = '## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.';
  const delta = deltaElementUnit({ identity: 'root', kind, parent: null, title: 'Root', definition: 'Project root definition.', sections }, 'MODIFIED');
  expectInvalidDelta('elements/root.md', delta, 'ELEMENT_KIND_FIELD_INVALID', 5, 'root', 'kind');
});

it.each(['invalid/parent', '"invalid\\\\parent"', '""'])('rejects an invalid parent identity (%s) in a MODIFIED Declaration with Sections', parent => {
  const delta = deltaElementUnit({ identity: 'root', kind: 'project', parent, title: 'Root', definition: 'Project root definition.',
    sections: '## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.' }, 'MODIFIED');
  expectInvalidDelta('elements/root.md', delta, 'ELEMENT_PARENT_INVALID', 6, 'root', 'parent');
});

it.each(['##', '   ##', '##\t'])('rejects an empty level-two heading (%j) that ends an operation block', heading => {
  const file = 'elements/root.md';
  const sections = `## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\nStray text.`;
  expectInvalidDelta(file, deltaElementUnit({ ...rootDeclaration, sections }), 'DELTA_SECTION_HEADER_MALFORMED', 12);
});

it.each([
  ['metamodel/links.md', 'relationship-kind', 'ADDED', 'identity: links\ntargetKind: capability\n'],
])('rejects unknown frontmatter fields in %s (%s, %s)', (file, entity, operation, fields) => {
  const lines = fields.trimEnd().split('\n');
  expectInvalidDelta(file, `---\noperation: ${operation}\nentity: ${entity}\n${fields}---\n`, 'DELTA_FIELD_UNSUPPORTED',
    3 + lines.length, path.parse(file).name, lines.at(-1)!.split(':')[0]);
});

it.each(['# Not an operation', '   #'])('rejects a level-one heading (%j) that ends an operation block', heading => {
  const sections = `## ADDED Sections\n\n### Section: First rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\nStray text.\n\n### Section: Unscoped rule\n\nRoot SHALL NOT accept this rule.`;
  expectInvalidDelta('elements/root.md', deltaElementUnit({ ...rootDeclaration, sections }), 'DELTA_CONTENT_UNSCOPED', 12);
});

it.each(['Delta', 'current Semantic Model'] as const)('rejects a nonbreaking-space paragraph before the first %s Section', target => {
  const sections = `${target === 'Delta' ? '## ADDED Sections' : '## Contract'}\n\n\u00a0\n\n### Section: R\n\nRoot MUST act.`;
  const unit = (target === 'Delta' ? deltaElementUnit : elementUnit)({ ...rootDeclaration, sections });
  if (target === 'Delta') expectInvalidDelta(rootFile, unit, 'DELTA_CONTENT_UNSCOPED', 8);
  else expect(parseSemanticModelFiles([[rootFile, unit]]).diagnostics).toContainEqual(expect.objectContaining({
    code: 'ELEMENT_CONTRACT_CONTENT_UNSUPPORTED', path: rootFile, identity: 'root',
  }));
});

it.each(['Delta', 'current Semantic Model'] as const)('rejects invalid UTF-8 in a %s semantic unit', target => {
  const section = '### Section: Rule\n\nRoot SHALL follow';
  const unit = (target === 'Delta' ? deltaElementUnit : elementUnit)({ ...rootDeclaration, sections: `${target === 'Delta' ? '## ADDED Sections' : '## Contract'}\n\n${section}` });
  const bytes = Buffer.concat([Buffer.from(unit.trimEnd() + ' '), Buffer.from([0x80]), Buffer.from('.\n')]);
  const diagnostics: ModelDiagnostic[] = [];
  const decoded = decodeSemanticFiles(new Map([[rootFile, bytes]]), diagnostics, target === 'Delta' ? 'delta' : 'current');
  expect(decoded.size).toBe(0);
  expect(diagnostics).toMatchObject([{
    code: 'UNIT_ENCODING_INVALID', path: rootFile, line: target === 'Delta' ? 10 : 14, omittedOwner: { identity: 'root', entity: 'element-declaration' },
    repair: { templatePath: expect.stringContaining(target === 'Delta' ? 'delta-element-declaration-modified.md' : 'model-element-declaration.md') },
  }]);
});

it.each(['RENAMED Sections\n-----------', 'RENAMED Sections\n==========='])('rejects a Setext heading (%j) that could hide a Section operation', heading => {
  const sections = `## ADDED Sections\n\n### Section: Valid rule\n\nRoot SHALL follow the rule.\n\n${heading}\n\n### Section: Old rule\nRoot SHALL NOT treat this as ADDED.`;
  expectInvalidDelta('elements/root.md', deltaElementUnit({ ...rootDeclaration, sections }), 'DELTA_SECTION_HEADER_MALFORMED', 12);
});

it.each(['<div>\n```\n</div>', '<!--\n```\n-->'])('rejects a retired operation after a Markdown HTML block (%j)', example => {
  const sections = `## ADDED Sections\n\n### Section: Real rule\n\nRoot SHALL keep the record.\n\n${example}\n\n## RENAMED Sections\n\n### Section: Old rule\nRoot SHALL keep the old rule.`;
  expectInvalidDelta('elements/root.md', deltaElementUnit({ ...rootDeclaration, sections }), 'DELTA_OPERATION_UNSUPPORTED', 16);
});

it.each([
  '',
  '<!--\nRoot MUST remain an example.\n-->',
  '<!-- first --> <!-- second -->',
])('rejects an empty ADDED Section (%j)', async body => {
  const sections = `## ADDED Sections\n\n### Section: Missing rule\n\n${body}`;
  const result = await compileSections(deltaElementUnit({ ...rootDeclaration, sections }));
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toMatchObject([{
    code: 'SECTION_EMPTY', source: 'delta', path: rootFile, identity: 'root#Missing rule', line: 8,
    repair: { templatePath: expect.stringContaining('delta-element-declaration-modified.md') },
  }]);
});

it.each([
  'Root keeps the record.',
  'Root MAY keep the record.',
  '```md\nonly a code block\n```',
  '| Field | Rule |\n| - | - |\n| id | unique |',
  '<template>\n<p>raw HTML</p>\n</template>',
  '<span title="<!--">attribute, not a comment</span>',
  '<!-- note -->\n\nProse after a comment.',
  '#### Situation\n\nRoot keeps the record.',
])('accepts an ADDED Section with content and no keyword (%j)', async body => {
  const sections = `## ADDED Sections\n\n### Section: Plain rule\n\n${body}`;
  const result = await compileSections(deltaElementUnit({ ...rootDeclaration, sections }));
  expect(result.diagnostics).toEqual([]);
  expect(result.valid).toBe(true);
});

it.each([
  ['### Section: Existing\n\n\u00a0', 'DELTA_REMOVED_CONTENT_UNEXPECTED'],
  ['###\u00a0Section: Existing', 'SECTION_HEADER_MALFORMED'],
  ['###\u000bSection: Existing', 'SECTION_HEADER_MALFORMED'],
  ['- ###\u00a0Section: Existing', 'DELTA_REMOVED_CONTENT_UNEXPECTED'],
  ['- `###\u00a0Section: Existing`', 'DELTA_REMOVED_CONTENT_UNEXPECTED'],
  ['-     ### Section: Existing', 'DELTA_REMOVED_CONTENT_UNEXPECTED'],
])('rejects malformed removal syntax in a Section operation (%j)', (removal, code) => {
  expectInvalidDelta(rootFile, deltaElementUnit({ ...rootDeclaration, sections: `## REMOVED Sections\n\n${removal}` }), code, removal.includes('\n') ? 10 : 8);
});

it('rejects a mapped Section that would swallow its current Semantic Model successor', async () => {
  const current = elementUnit({ ...rootDeclaration, sections: '## Contract\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.' });
  const delta = deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL keep A.\n\n```md\nExample reaches EOF.' });
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  await fs.writeFile(path.join(model, rootFile), current);
  initDelivery(root);
  const proposal = '# Swallowed Section\n';
  const source = await writeChangeDelta(root, 'invalid-delta', { 'proposal.md': proposal, [rootFile]: delta });
  const before = await readModelTree(model);
  for (const args of [['check', 'invalid-delta'], ['archive', 'invalid-delta', '--yes']]) {
    const result = await runCLI([...args, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
      code: 'CONTRACT_ROUNDTRIP_MISMATCH', scope: { file: rootFile, line: 8 }, identity: 'root#A',
      repair: { templatePath: expect.stringContaining('delta-element-declaration-modified.md') },
    }]);
    await expect(readModelTree(model)).resolves.toEqual(before);
    await expect(fs.readFile(path.join(source, rootFile), 'utf8')).resolves.toBe(delta);
    await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe(proposal);
    await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
  }
});

it('locates a round-trip mismatch at the Section that opened the fence, not an earlier Delta unit', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections:
    '## Contract\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.\n\n### Section: C\n\nRoot SHALL keep C.' }] }));
  await writeChangeDelta(root, 'split-contract', {
    'proposal.md': '# Split Contract\n',
    'elements/a.md': deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL update A.' }),
    'elements/b.md': deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: B\n\nRoot SHALL update B.\n\n```md\nExample reaches EOF.' }),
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
    '## Contract\n\n### Section: A\n\nItem SHALL keep A.\n\n### Section: B\n\nItem SHALL keep B.' }] }));
  await writeChangeDelta(root, 'partial-prose', {
    'proposal.md': '# Partial Contract\n',
    'elements/a.md': deltaElementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nItem SHALL update A.\n\n```md\nExample reaches EOF.' }),
    'elements/b.md': deltaElementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: B\n\n<!-- B is not written yet. -->' }),
  });

  const result = await compileChange(root, 'partial-prose');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ source: 'delta', path: 'elements/a.md', identity: 'item#A', code: 'CONTRACT_ROUNDTRIP_MISMATCH' }),
    expect.objectContaining({ source: 'delta', path: 'elements/b.md', identity: 'item#B', code: 'SECTION_EMPTY' }),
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
    `## Contract\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.${existingFence ? fence : ''}` }] }));
  await writeChangeDelta(root, 'split-edits', {
    'proposal.md': '# Split edits\n',
    'elements/modified.md': deltaElementUnit({ ...rootDeclaration, sections: `## MODIFIED Sections\n\n### Section: ${modified}\n\nRoot SHALL update ${modified}.${modified === 'B' ? fence : ''}` }),
    'elements/added.md': deltaElementUnit({ ...rootDeclaration, sections: '## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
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

it('excludes ambiguous current Semantic Model hosts without discarding diffs of uniquely addressed hosts', async () => {
  const section = (text: string) => `### Section: A\n\n${text}`;
  await writeProjectModel(root, minimalModel({ elements: [
    { identity: 'duplicate', sections: '## Contract\n\n' + section('First SHALL keep A.')
      + '\n\n### Section: Only in the first file\n\nThis MUST not become a derived removal.' },
    { identity: 'unique', sections: '## Contract\n\n' + section('Unique SHALL keep A.') },
  ] }));
  const model = path.join(root, '.xirang/model/elements');
  await fs.writeFile(path.join(model, 'second.md'), elementUnit({ identity: 'duplicate',
    sections: '## Contract\n\n' + section('Second MUST keep A.') }));
  await writeChangeDelta(root, 'ambiguous-host', {
    'proposal.md': '# Ambiguous host\n',
    'elements/duplicate.md': deltaElementUnit({ identity: 'duplicate', sections: '## MODIFIED Sections\n\n' + section('Updated SHALL keep A.') }),
    'elements/unique.md': deltaElementUnit({ identity: 'unique', sections: '## MODIFIED Sections\n\n' + section('Updated SHALL keep A.') }),
  });
  const result = await compileChange(root, 'ambiguous-host');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'IDENTITY_DUPLICATE' }));
  expect(result.diff).toMatchObject({ summary: { total: 1, MODIFIED: 1 }, entries: [
    { kind: 'section', identity: 'unique#A', operation: 'MODIFIED' },
  ] });
});

it.each([
  '- ### Section: A\n\n  Not allowed in the removal item.\n\n- ### Section: B',
  '### Section: A\n\nNot allowed after the removal heading.\n\n### Section: B',
  '### Section: A\n\n\u00a0\n\n### Section: B',
])('does not project a Section removal with forbidden content (%j)', async selectors => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections:
    '## Contract\n\n### Section: A\n\nRoot SHALL keep A.\n\n### Section: B\n\nRoot SHALL keep B.' }] }));
  await writeChangeDelta(root, 'bad-removal-item', {
    'proposal.md': '# Bad removal item\n',
    'elements/root.md': deltaElementUnit({ ...rootDeclaration, sections:
      '## REMOVED Sections\n\n' + selectors }),
  });
  const result = await compileChange(root, 'bad-removal-item');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'DELTA_REMOVED_CONTENT_UNEXPECTED' }));
  expect(result.diff).toMatchObject({ summary: { total: 1, REMOVED: 1 }, entries: [
    { kind: 'section', identity: 'root#B', operation: 'REMOVED' },
  ] });
});

it.each([
  ['operation: ADDED\n', 'parnt: root', 'DELTA_FIELD_UNSUPPORTED', 'delta-element-declaration.md'],
  ['operation: MODIFIED\n', 'defintion: Typo', 'DELTA_FIELD_UNSUPPORTED', 'delta-element-declaration-modified.md'],
  ['', 'definition: Copied', 'DELTA_OPERATION_MISSING', 'delta-element-declaration-modified.md'],
])('rejects forbidden Delta fields before delivery (%s%s)', async (operation, field, code, template) => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const identity = operation.includes('ADDED') ? 'new' : 'root';
  const file = 'elements/invalid.md';
  const unit = `---\nentity: element-declaration\nidentity: ${identity}\n${operation}${field}\n`
    + (operation ? 'kind: capability\ndefinition: Revised.\n' : '') + '---\n';
  await writeChangeDelta(root, 'invalid-fields', { 'proposal.md': '# Invalid fields', [file]: unit, 'elements/valid.md': deltaElementUnit({ identity: 'valid' }, 'ADDED') });
  const line = operation ? 5 : 4;
  const text = await runCLI(['check', 'invalid-fields'], { cwd: root });
  expect(text.stderr).toContain(`${file}:${line}:`);
  expect(text.stderr).toContain(field.split(':')[0]);
  expect(text.stderr).toContain(operation ? 'identity' : 'operation: MODIFIED');
  for (const args of [['check', 'invalid-fields'], ['archive', 'invalid-fields', '--yes']]) {
    const result = await runCLI([...args, '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code, identity, scope: expect.objectContaining({ file, line }),
      repair: expect.objectContaining({ field: [field.split(':')[0]], templatePath: expect.stringContaining(template) }),
    }));
  }
  expect((await compileChange(root, 'invalid-fields')).diff.entries.map(entry => entry.identity)).toEqual(['valid']);
  expect(await readModelTree(model)).toEqual(before);
});

it('locates each invalid field and explains how to migrate a legacy summary', async () => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/edit.md';
  const fields = ['defintion: 文本', 'parnt: root', 'summary: legacy', 'kind: project', 'parent: null'];
  const unit = ['---', 'entity: element-declaration', 'identity: root', ...fields, '---', ''].join('\r\n');
  await writeChangeDelta(root, 'bad-keys', { 'proposal.md': '# Invalid keys', [file]: unit });
  const check = (...args: string[]) => runCLI(['check', 'bad-keys', ...args], { cwd: root });
  const text = (await check()).stderr;
  const issues = JSON.parse((await check('--json')).stdout).diagnostics;
  expect(issues).toHaveLength(fields.length);
  for (const [i, field] of fields.entries()) {
    const name = field.split(':')[0];
    const line = 4 + i;
    expect(text).toContain(`${file}:${line}:`);
    expect(issues).toContainEqual(expect.objectContaining({ scope: expect.objectContaining({ file, line }),
      repair: expect.objectContaining({ field: [name], location: { line, column: 1, offset: Buffer.byteLength(unit.slice(0, unit.indexOf(field))) } }),
    }));
  }
  expect(text.split('\n').find(line => line.includes('ELEMENT_SUMMARY_RETIRED'))).toContain('`root`');
  expect(issues).toContainEqual(expect.objectContaining({ code: 'ELEMENT_SUMMARY_RETIRED', identity: 'root', suggestion: expect.stringContaining('definition') }));
});

it.each([
  ['MODIFIED', '*n : a', '"*n": b'],
  ['ADDED', '"*n": b', '*n : a'],
  ['MODIFIED', '*n : a', 'kind: &n capability', '*n : b'],
])('distinguishes identically displayed keys in %s (%s, %s)', async (operation, ...keys) => {
  await writeProjectModel(root, minimalModel());
  const file = 'elements/unit.md';
  const lines = ['---', 'entity: element-declaration', 'identity: editor', `operation: ${operation}`,
    'definition: &n "PRIVATE 正文"', ...keys, 'summary: legacy', '---', ''];
  const unit = lines.join('\r\n');
  await writeChangeDelta(root, 'bad-keys', { 'proposal.md': '# Invalid keys', [file]: unit });
  const check = (...args: string[]) => runCLI(['check', 'bad-keys', ...args], { cwd: root });
  const text = (await check()).stderr;
  const json = (await check('--json')).stdout;
  expect(text + json).not.toContain('PRIVATE');
  const issues = JSON.parse(json).diagnostics;
  expect(issues).toHaveLength(3);
  for (const key of [...keys.filter(key => key.includes('*n')), 'summary: legacy']) {
    const field = key.includes('*n') ? '*n' : 'summary';
    const line = lines.indexOf(key) + 1;
    const message = text.split('\n').find(row => row.includes(`${file}:${line}:`));
    expect(message).toContain('`editor`');
    expect(message).toContain(`\`${field}\``);
    expect(issues).toContainEqual(expect.objectContaining({ identity: 'editor', scope: expect.objectContaining({ file, line }),
      repair: expect.objectContaining({ field: [field], location: { line, column: 1, offset: Buffer.byteLength(unit.slice(0, unit.indexOf(key))) } }),
    }));
  }
  expect(text).toMatch(/ELEMENT_SUMMARY_RETIRED[^\n]*\n[^\n]*`definition`/);
});

it('excludes entity removals with forbidden payload while keeping an independent addition', async () => {
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'item', sections: '## Contract\n\n### Section: Rule\n\nItem SHALL keep the rule.' }],
  }));
  await writeChangeDelta(root, 'bad-entity-removals', {
    'proposal.md': '# Bad removals\n',
    'elements/item.md': '---\nentity: element-declaration\noperation: REMOVED\nidentity: item\nkind: Forbidden\n---\n',
    'metamodel/capability.md': '---\nentity: element-kind\noperation: REMOVED\nidentity: capability\ncontract: optional\nowner: PRIVATE\n---\n\nPRIVATE\n',
    'elements/independent.md': deltaElementUnit({ identity: 'independent' }, 'ADDED'),
  });
  const result = await runCLI(['check', 'bad-entity-removals', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  const issues = JSON.parse(result.stdout).diagnostics;
  expect(issues).toMatchObject([
    { scope: { file: 'elements/item.md', line: 5 }, repair: { field: ['kind'] } },
    { scope: { file: 'metamodel/capability.md', line: 5 }, repair: { field: ['contract'] } },
    { scope: { file: 'metamodel/capability.md', line: 6 }, repair: { field: ['owner'] } },
    { scope: { file: 'metamodel/capability.md', line: 9 } },
  ]);
  for (const issue of issues) expect(issue).toMatchObject({ source: 'delta', code: 'DELTA_REMOVED_CONTENT_UNEXPECTED' });
  const text = await runCLI(['check', 'bad-entity-removals'], { cwd: root });
  expect(text.stderr).toContain('metamodel/capability.md:9:');
  expect(text.stderr).toContain('Field: ["contract"]');
  expect(text.stderr + result.stdout).not.toContain('PRIVATE');
  expect(JSON.parse(result.stdout).data).toMatchObject({ valid: false });
  expect((await compileChange(root, 'bad-entity-removals')).diff.entries).toMatchObject([{ identity: 'independent', operation: 'ADDED' }]);
});

it('previews a Section edit on a current Semantic Model host when its Declaration edit is invalid', async () => {
  const declaration = { identity: 'item' };
  await writeProjectModel(root, minimalModel({ elements: [{ ...declaration, sections:
    '## Contract\n\n### Section: Rule\n\nItem SHALL keep the rule.' }] }));
  const file = 'elements/redefine.md';
  await writeChangeDelta(root, 'partial-declaration', {
    'proposal.md': '# Invalid Declaration and valid Section\n',
    [file]: deltaElementUnit(declaration, 'MODIFIED').replace(/^definition:.*$/m, 'definition: 100'),
    'elements/rule.md': deltaElementUnit({ ...declaration, sections: '## MODIFIED Sections\n\n### Section: Rule\n\nItem SHALL update the rule.' }),
  });

  const result = await compileChange(root, 'partial-declaration');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([
    expect.objectContaining({ source: 'delta', path: file, identity: 'item', code: 'ELEMENT_DEFINITION_MISSING' }),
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
    [file]: deltaElementUnit({ identity: 'second-root', kind: 'project', parent: null }, 'ADDED'),
  });
  const result = await compileChange(root, 'add-root');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    source: 'delta', path: file, identity: 'second-root', code: 'PROJECT_ROOT_DUPLICATE',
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
    source: 'delta', path: file, identity: 'root', code: 'PROJECT_ROOT_MISSING',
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
    expect.objectContaining({ source: 'delta', path: file, identity: 'root', code: 'ELEMENT_PARENT_MISSING' }),
    expect.objectContaining({ source: 'delta', path: file, identity: 'project', code: 'PROJECT_ROOT_MISSING' }),
  ]);
});

it.each(['\n', '\r\n', '\r'])('delivers the same Sections previewed, retaining Markdown with %j line endings', async ending => {
  const first = '### Section: Real rule\n\nFormatting\n----------\n\nRelated Sections\n----------------\n\nRoot SHALL keep the record. <!--\n###Section: Inline comment example -->\n\n<!--\n### Section: Commented example\nRoot SHALL NOT be installed.\n#### Commented case\nThis is an example.\n-->\n\n<div>\n```\n</div>';
  const second = '### Section: Next\n\n[The system MUST keep the record](/guide)\n\n    indented Section example' + '  '
    + '\n\n#### Literal example\n\n    indented case example' + ' \t';
  const sections = `## ADDED Sections\n\n${first}\n\n${second}`;
  const delta = deltaElementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.', sections }).replaceAll('\n', ending);
  const rendered = await renderSections(delta, `${first}\n\n${second}`);
  expect(rendered.sections.map(({ name }) => name)).toEqual(['Real rule', 'Next']);
  expect(rendered.sections[1].body).toContain('#### Literal example\n\n    indented case example');
  if (ending !== '\r\n') return;
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const source = await writeChangeDelta(root, 'preserve-markdown', { 'proposal.md': '# Preserve Markdown\n', 'elements/root.md': delta });
  const index = await runCLI(['expected', 'preserve-markdown', '--json'], { cwd: root });
  expect(index).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(index.stdout).data.objects).toMatchObject([{ identity: 'root', change: { sections: [{ title: 'Next' }, { title: 'Real rule' }] } }]);
  const result = await runCLI(['archive', 'preserve-markdown', '--yes', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 0, stderr: '' });
  const location = path.join(root, '.xirang', 'model', 'elements', 'root.md');
  const current = await fs.readFile(location, 'utf8');
  expect(current.slice(current.indexOf('## Contract'))).toBe(`## Contract\n\n${first}\n\n${second}\n`);
  const archives = await fs.readdir(path.join(path.dirname(source), 'archive'));
  expect(archives).toHaveLength(1);
  await expect(fs.readFile(path.join(path.dirname(source), 'archive', archives[0], 'elements', 'root.md'), 'utf8')).resolves.toBe(delta);
  expect(await runCLI(['arch', 'check'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });
});

it.each(['', '\n', '    ', '    \n\n'])('retains EOF fence content through compilation and serialization (%j tail)', async tail => {
  const example = `\`\`\`md\nExample content.\n${tail}`;
  const section = `### Section: Rule\n\nRoot SHALL keep the example.\n\n${example}`;
  const delta = deltaElementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Project root definition.',
    sections: `## ADDED Sections\n\n${section}` });
  const { rendered: current, diff } = await renderSections(delta, section);
  expect(diff.entries).toMatchObject([{ kind: 'section', identity: 'root#Rule', operation: 'ADDED' }]);
  const fenceValue = (input: string) => unified().use(remarkParse).parse(input).children.find(node => node.type === 'code')?.value;
  expect(fenceValue(current)).toBe(fenceValue(delta));
  expect(fenceValue(current)).toBe(`Example content.\n${tail}`);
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
  const section = `### Section: Rule\n\nRoot SHALL keep the rule.\n\n${example}\n\n#### Observable\n\nThe example stays literal.`;
  const current = '## Contract\n\n' + section;
  const modify = (text: string) => deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n' + text });
  const same = await compileSections(modify(section), current);
  expect(same.diagnostics).toEqual([]);
  expect(same.diff.entries).toEqual([]);
  const updated = section.replace('Root SHALL keep the rule.', 'Root SHALL preserve the updated rule.');
  const result = await renderSections(modify(updated), updated, current);
  expect(result.diff.entries).toMatchObject([{ identity: 'root#Rule', operation: 'MODIFIED' }]);
  expect(result.sections).toMatchObject([{ name: 'Rule', body: expect.stringContaining('#### Observable\n\nThe example stays literal.') }]);
});

it.each([
  ['plain top-level', '## REMOVED Sections\n\n- ### Section: Retired'],
  ['backticked top-level', '## REMOVED Sections\n\n- `### Section: Retired`'],
  ['nested', '## REMOVED Sections\n\n- `### Section: Retired`\n  - `### Section: Keep`'],
])('handles %s Section removal bullets alongside added Markdown', async (placement, removals) => {
  const retired = '### Section: Retired\n\nRoot SHALL follow the old rule.';
  const kept = '### Section: Keep\n\nRoot SHALL follow the surviving rule.';
  const added = '### Section: New\n\n<!-- Preserve this note. -->\nRoot SHALL follow the new rule.';
  const current = `## Contract\n\n${kept}\n\n${retired}`;
  const delta = deltaElementUnit({ ...rootDeclaration, sections: `## ADDED Sections\n\n${added}\n\n${removals}` });
  if (placement !== 'nested') {
    const result = await renderSections(delta, `${kept}\n\n${added}`, current);
    expect(result.sections.map(section => section.name)).toEqual(['Keep', 'New']);
    expect(result.diff.summary).toEqual({ total: 2, ADDED: 1, MODIFIED: 0, REMOVED: 1 });
    expect(result.diff.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ identity: 'root#Retired', operation: 'REMOVED' }),
      expect.objectContaining({ identity: 'root#New', operation: 'ADDED' }),
    ]));
    if (placement === 'plain top-level') return;
  }
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration, sections: current }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  if (placement !== 'nested') initDelivery(root);
  const source = await writeChangeDelta(root, 'remove-section', { 'proposal.md': '# Retire a rule\n', [rootFile]: delta });
  const planned = await runCLI(['expected', 'remove-section', '--json'], { cwd: root });
  const deliver = () => runCLI(['archive', 'remove-section', '--yes', '--json'], { cwd: root });
  if (placement === 'nested') {
    for (const result of [planned, await deliver()]) {
      expect.soft(result).toMatchObject({ exitCode: 1, stdout: expect.stringContaining('DELTA_REMOVED_CONTENT_UNEXPECTED') });
      expect.soft(result.stdout).toContain(rootFile);
    }
    await expect(readModelTree(model)).resolves.toEqual(before);
    await expect(fs.readFile(path.join(source, rootFile), 'utf8')).resolves.toBe(delta);
    await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
    return;
  }
  expect(planned).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(planned.stdout).data.counts).toEqual({ objects: 1, ADDED: 0, MODIFIED: 1, REMOVED: 0, parentChanges: 0 });
  expect(await deliver()).toMatchObject({ exitCode: 0, stderr: '' });
  const delivered = await fs.readFile(path.join(model, rootFile), 'utf8');
  expect(delivered.slice(delivered.indexOf('## Contract'))).toBe(`## Contract\n\n${kept}\n\n${added}\n`);
});

it('rejects a Section removal with an ambiguous current Semantic Model identity before validation or delivery', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{
    identity: 'item',
    sections: '## Contract\n\n### Section: Duplicated rule\n\nFirst rule.\n\n### Section: Duplicated rule\n\nSecond rule.',
  }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'elements/item.md';
  const delta = deltaElementUnit({ identity: 'item', sections: '## REMOVED Sections\n\n### Section: Duplicated rule' });
  const source = await writeChangeDelta(root, 'ambiguous-section', { 'proposal.md': '# Remove rule\n', [file]: delta });
  for (const command of [
    ['check', 'ambiguous-section'],
    ['archive', 'ambiguous-section', '--yes'],
  ]) {
    const result = await runCLI([...command, '--json'], { cwd: root });
    expect.soft(result).toMatchObject({ exitCode: 1, stdout: expect.stringContaining('SECTION_NAME_DUPLICATE') });
    expect.soft(result.stdout).toContain('item#Duplicated rule');
    expect.soft(result.stdout).toContain(file);
  }
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, file), 'utf8')).resolves.toBe(delta);
  await expect(fs.access(path.join(path.dirname(source), 'archive'))).rejects.toMatchObject({ code: 'ENOENT' });
});

it('previews only independent Sections when two Delta units conflict on one identity', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration,
    sections: '## Contract\n\n### Section: A\n\nRoot SHALL keep A.' }] }));
  await writeChangeDelta(root, 'conflicting-sections', {
    'proposal.md': '# Conflicting sections\n',
    'elements/first.md': deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do one thing.' }),
    'elements/second.md': deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do another thing.\n\n## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
  });
  const result = await compileChange(root, 'conflicting-sections');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toEqual([expect.objectContaining({
    identity: 'root#A', code: 'DELTA_OPERATION_CONFLICT',
  })]);
  expect(result.diff).toMatchObject({ summary: { total: 1, ADDED: 1, MODIFIED: 0 }, entries: [
    { kind: 'section', identity: 'root#C', operation: 'ADDED' },
  ] });
});

it('excludes a malformed target and conflicting repeated blocks while retaining an independent entry', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ ...rootDeclaration,
    sections: '## Contract\n\n### Section: A\n\nRoot SHALL keep A.' }] }));
  await writeChangeDelta(root, 'bad-targets', {
    'proposal.md': '# Bad targets\n',
    'elements/root.md': deltaElementUnit({ ...rootDeclaration, sections: '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do one thing.\n\n'
      + '## MODIFIED Sections\n\n### Section: A\n\nRoot SHALL do another thing.\n\n## ADDED Sections\n\n### Section: C\n\nRoot SHALL keep C.' }),
    'metamodel/bad.md': '---\nentity: element-kind\noperation: ADDED\nidentity: bad\ncontract: optional\nroot: 42\n---\n',
  });
  const result = await runCLI(['check', 'bad-targets', '--json'], { cwd: root });
  expect(result.exitCode).toBe(1);
  expect(JSON.parse(result.stdout).diagnostics).toEqual(expect.arrayContaining([
    expect.objectContaining({ scope: expect.objectContaining({ file: 'elements/root.md' }), code: 'DELTA_OPERATION_BLOCK_DUPLICATE' }),
    expect.objectContaining({ scope: expect.objectContaining({ file: 'metamodel/bad.md' }), code: 'ELEMENT_KIND_ROOT_INVALID' }),
  ]));
  expect(JSON.parse(result.stdout).data).toMatchObject({ valid: false });
  expect((await compileChange(root, 'bad-targets')).diff.entries).toMatchObject([{ identity: 'root#C', operation: 'ADDED' }]);
});

it('names both Delta source units when relationship operations conflict', async () => {
  await writeProjectModel(root, minimalModel({ elements: [{ identity: 'item' }], relationshipKinds: [{ identity: 'links' }] }));
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const unit = (operation: string) => `relationships:\n  - operation: ${operation}\n    source: root\n    kind: links\n    target: item\n`;
  const files = { 'elements/edge-a': unit('ADDED'), 'relationships/edge-b': unit('REMOVED') };
  const source = await writeChangeDelta(root, 'conflicting-operations', { 'proposal.md': '# Conflicting operations\n', ...files });
  const result = await compileChange(root, 'conflicting-operations');
  expect(result.valid).toBe(false);
  expect(result.diagnostics).toContainEqual(expect.objectContaining({
    code: 'DELTA_OPERATION_CONFLICT', source: 'delta', path: 'relationships/edge-b', message: expect.stringContaining('elements/edge-a'),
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
  // (e.g. review-after-corrections.md) are outside its scope and are filtered before the exact-sequence match.
  const scoped = JSON.parse(checked.stdout).diagnostics
    .filter((d: { code: string; scope: { ref: string } }) => d.code !== 'CONFIG_REFERENCE_UNREADABLE' || d.scope.ref === 'decomposition');
  expect(scoped).toEqual([
    expect.objectContaining({ code: 'CONFIG_WARNING', message: expect.stringContaining('!note') }),
    expect.objectContaining({ code: 'CONFIG_FIELD_RETIRED', scope: expect.objectContaining({ ref: 'optimization' }) }),
    expect.objectContaining({ code: 'CONFIG_FIELD_RETIRED', scope: expect.objectContaining({ ref: expect.stringMatching(/^optimization\./) }) }),
    expect.objectContaining({ code: 'CONFIG_REFERENCE_UNREADABLE', scope: expect.objectContaining({ ref: 'decomposition' }) }),
  ]);
  await expect(fs.readFile(file, 'utf8')).resolves.toBe(source);
}, 15_000);

it('writes a complete large archive error to piped JSON stdout in the built CLI', async () => {
  await writeProjectModel(root, minimalModel());
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const file = 'metamodel/invalid.md';
  const fields = Array.from({ length: 1400 }, (_, i) => `unknown-${'x'.repeat(400)}-${String(i).padStart(4, '0')}`);
  const unit = `---\noperation: ADDED\nentity: relationship-kind\nidentity: invalid\nsourceKinds: []\n${fields.map(field => `${field}: true`).join('\n')}\n---\n`;
  const source = await writeChangeDelta(root, 'long-diagnostic', { [file]: unit });
  const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
  const result = spawnSync(process.execPath, [cli, 'archive', 'long-diagnostic', '--yes', '--json'], {
    cwd: root, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024, timeout: 10_000,
  });
  expect(result.error).toBeUndefined();
  expect(result.status).toBe(1);
  expect(result.stderr).toBe('');
  const { success, diagnostics } = JSON.parse(result.stdout);
  expect(success).toBe(false);
  expect(diagnostics).toHaveLength(fields.length);
  expect(diagnostics[0]).toMatchObject({ scope: { kind: 'delta', file, line: 6 }, identity: 'invalid', code: 'DELTA_FIELD_UNSUPPORTED' });
  expect(diagnostics[0].repair.field).toEqual([fields[0]]);
  expect(diagnostics.at(-1).scope.line).toBe(fields.length + 5);
  expect(diagnostics.at(-1).message).toContain('`' + fields.at(-1) + '`');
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
  expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'ARGUMENT_INVALID', message: `Unknown option \`${flag.replaceAll('\u0001', '\\u0001')}\`.` });
}, 15_000);

it('quotes a Commander option that contains an apostrophe, backtick and apparent suggestion', async () => {
  const flag = "--unknown'`flag\n(Did you mean --version?)";
  const result = await runCLI(['list', flag, '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{
    code: 'ARGUMENT_INVALID', message: "Unknown option ``--unknown'`flag\\n(Did you mean --version?)``.",
    suggestion: expect.not.stringContaining('--version'),
  }]);
});

it('lists every allowed argument choice without repeating usage guidance', async () => {
  const { exitCode, stdout, stderr } = await runCLI(['config', 'project', '--read', 'unknown', '--json'], { cwd: root });
  expect({ exitCode, stderr }).toEqual({ exitCode: 1, stderr: '' });
  const issue = JSON.parse(stdout).diagnostics[0];
  expect(issue).toMatchObject({ code: 'ARGUMENT_INVALID', level: 'error', scope: { ref: 'config project' } });
  for (const field of ['unknown', 'decomposition', 'correctionReview', 'optimizationReview', 'git.commitGuide']) {
    expect(issue.message).toContain('`' + field + '`');
  }
  expect(issue.message).not.toMatch(/error:|ARGUMENT_INVALID|--help/i);
  expect(issue).not.toHaveProperty('suggestion');
});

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
    { args: ['needs-confirmation', '--abandon'], message: /Abandon.*requires confirmation/i, pipe: true },
    { args: ['needs-confirmation'], message: /Task completion is unknown.*tasks.md/i },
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
  const tasks = '## Goals\n\n- [ ] G1:\n  Keep the rule.\n  - Contract: `root` / Section "Rule"\n  - Verify: The current Semantic Model Contract includes the rule.\n';
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'wrapped-pending-goal', {
    'proposal.md': '# Wrapped pending goal\n',
    'elements/root.md': deltaElementUnit({ ...rootDeclaration, sections: '## ADDED Sections\n\n### Section: Rule\n\nRoot SHALL keep the rule.' }),
    'tasks.md': tasks,
  });
  expect(await runCLI(['check', 'wrapped-pending-goal', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stderr: '' });

  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const result = await runCLI(['archive', 'wrapped-pending-goal', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics.at(-1)).toMatchObject({
    code: 'CONFIRMATION_REQUIRED', message: expect.stringContaining('G1'), suggestion: expect.stringContaining('`--yes`'),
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
  const status = await runCLI(['status', 'abandon-progress', '--json'], { cwd: root });
  expect(JSON.parse(status.stdout).data).toMatchObject({ formation: { status: 'blocked' }, implementation: { status: 'invalid' } });
  const abandon = await runCLI(['archive', 'abandon-progress', '--abandon', '--yes', '--json'], { cwd: root });
  expect(abandon.exitCode).toBe(0);
  expect(JSON.parse(abandon.stdout).diagnostics).toMatchObject([
    { repair: { templatePath: expect.stringContaining('tasks.md') } },
  ]);
});

it.each([false, true])('reports that --yes permits delivery with an invalid checklist (JSON: %s)', async json => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  await writeChangeDelta(root, 'invalid-checklist', {
    'proposal.md': '# Deliver with invalid tasks\n', '.delta-noop': '',
    'tasks.md': '## Goals\n',
  });
  const result = await runCLI(['archive', 'invalid-checklist', '--yes', ...(json ? ['--json'] : [])], { cwd: root });
  expect(result.exitCode, result.stdout || result.stderr).toBe(0);
  if (json) expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'TASKS_INVALID', level: 'warning',
    message: expect.stringContaining('`--yes`'), suggestion: expect.stringMatching(/authorized scope/i) }));
  else expect(result.stderr).toMatch(/warning\[TASKS_INVALID\].*`--yes`/);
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
    expect(messages).toContain('PROJECT_ROOT_MISSING');
    expect((await fs.stat(active)).isDirectory()).toBe(true);
    await expect(fs.access(path.join(root, '.xirang', 'changes', 'archive'))).rejects.toThrow();
  }
});
it.each([false, true])('preserves successful archive warnings and problem-free silence (json=%s)', async json => {
  for (const warning of [false, true]) {
    const project = path.join(root, warning ? 'warning' : 'clean');
    await writeProjectModel(project, minimalModel());
    if (warning) await fs.rename(path.join(project, '.xirang/model/metamodel/project.md'), path.join(project, '.xirang/model/elements/project.md'));
    initDelivery(project);
    const change = await writeChangeDelta(project, 'sample', {
      'proposal.md': '## Why\n\nPreserve the requested change and its real validation warnings.\n\n## What Changes\n\n- Revise root definition.\n',
      'elements/root.md': deltaElementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'Updated project definition.' }, 'MODIFIED'),
    });
    const flags = json ? ['--json'] : [];
    const diagnostics = ({ stdout, stderr }: { stdout: string; stderr: string }) => {
      if (json) {
        expect(stderr).toBe('');
        const issues = JSON.parse(stdout).diagnostics;
        if (!warning) expect(issues).toBeUndefined();
        else expect(issues).toContainEqual(expect.objectContaining({ code: 'UNIT_PARTITION_MISMATCH', scope: expect.objectContaining({ file: 'elements/project.md' }) }));
      } else if (!warning) expect(stderr).toBe('');
      else {
        expect(stderr).toContain('UNIT_PARTITION_MISMATCH');
        expect(stderr).toContain('elements/project.md');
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
  [['arch', 'outline', '--json'], 'PROJECT_DIRECTORY_MISSING'],
  [['arch', 'outline', '--json', '--depth', 'bad'], 'ARGUMENT_INVALID'],
  [['new', 'change', 'BAD NAME', '--json'], 'CHANGE_NAME_INVALID'],
  [['new', 'change', '--json'], 'ARGUMENT_INVALID'],
] satisfies [string[], string][])('reports %j as %s without result data', async (args, code) => {
  if (code !== 'PROJECT_DIRECTORY_MISSING') await writeProjectModel(root, minimalModel());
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
  expect(archive).toBe(path.posix.join('.xirang', 'changes', 'archive', 'abandoned', `${new Date().toISOString().slice(0, 10)}-demo`));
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
      [['demo'], 'CONFIRMATION_REQUIRED', /Abandon.*requires confirmation/i],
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
    exitCode: 0, stdout: '2026-01-01-delivered\tarchived Change\n2026-01-01-dropped\tarchived Change\n', stderr: '',
  });
  await writeChangeDelta(root, 'active', { 'proposal.md': '# Active\n' });
  await fs.mkdir(path.join(path.dirname(archive), 'scaffolded'));
  await fs.mkdir(path.join(path.dirname(archive), '.temporary'));
  await fs.mkdir(path.join(archive, '2026-02-01-active'));
  await fs.mkdir(path.join(archive, '2026-02-01-dropped'));
  const archiveNames = await runCLI(['__complete', 'archive-changes'], { cwd: root });
  expect.soft(archiveNames).toMatchObject({ exitCode: 0,
    stdout: 'active\tactive Change\ndelivered\tarchived Change\ndropped\tarchived Change\nscaffolded\tactive Change\n', stderr: '' });
  const activeOnly = await runCLI(['__complete', 'changes'], { cwd: root });
  expect(activeOnly.stdout).toBe('active\tactive Change\n');
  for (const [shell, binding] of [
    ['bash', /archive\)[\s\S]*?_xirang_complete_archive_changes[ \t]*\n[ \t]*;;/],
    ['zsh', /_xirang_archive\(\)[\s\S]*?'\*: :_xirang_complete_archive_changes'/],
    ['fish', /__fish_xirang_using_subcommand archive' -a '\(__fish_xirang_archive_changes\)'/],
    ['powershell', /"archive" \{[\s\S]*?Get-XirangArchiveChanges \| Where-Object/],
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
    expect(retry).toMatchObject({ exitCode: 1, stdout: '', stderr: expect.stringContaining('ARCHIVE_INCOMPLETE') });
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

it('reports only the Archive conflict while another operation holds the write claim', async () => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'busy-change', { 'proposal.md': '# Keep me\n', '.delta-noop': '' });
  const model = path.join(root, '.xirang', 'model');
  const before = await readModelTree(model);
  const args = ['archive', 'busy-change', '--abandon', '--yes'];
  const changes = path.dirname(source);
  await withWriteClaim(changes, 'archive', async () => {
    const claimed = await fs.readdir(changes);
    const json = await runCLI([...args, '--json'], { cwd: root });
    const text = await runCLI(args, { cwd: root });
    expect(json).toMatchObject({ exitCode: 1, stderr: '' });
    expect(text).toMatchObject({ exitCode: 1, stdout: '' });
    const outcome = JSON.parse(json.stdout);
    expect(outcome).toMatchObject({ success: false, diagnostics: [{ code: 'ARCHIVE_WRITE_BUSY', level: 'error' }] });
    const [issue] = outcome.diagnostics;
    expect(issue).not.toHaveProperty('suggestion');
    expect(issue.scope).not.toHaveProperty('file');
    expect(issue.message).toMatch(/archive.*may still be running/i);
    expect(issue.message).not.toMatch(/lock|retry|remove/i);
    expect(text.stderr.trim()).toBe(`error[ARCHIVE_WRITE_BUSY] ${issue.message}`);
    expect(await fs.readdir(changes)).toEqual(claimed);
    expect(await fs.readFile(path.join(source, 'proposal.md'), 'utf8')).toBe('# Keep me\n');
    expect(await readModelTree(model)).toEqual(before);
  });
  const archived = await runCLI([...args, '--json'], { cwd: root });
  expect(archived).toMatchObject({ exitCode: 0, stderr: '' });
  expect(JSON.parse(archived.stdout)).toMatchObject({ success: true, data: { mode: 'abandon' } });
  await expect(fs.access(source)).rejects.toMatchObject({ code: 'ENOENT' });
});

it('preserves the Record lock and supplies its recovery condition during Archive', async () => {
  await writeProjectModel(root, minimalModel());
  const source = await writeChangeDelta(root, 'record-busy', { 'proposal.md': '# Keep me\n', '.delta-noop': '' });
  const lock = path.join(root, '.xirang', '.record-write-lock');
  await fs.mkdir(lock);
  const args = ['archive', 'record-busy', '--abandon', '--yes'];
  const json = await runCLI([...args, '--json'], { cwd: root });
  const text = await runCLI(args, { cwd: root });
  expect(json).toMatchObject({ exitCode: 1, stderr: '' });
  expect(text).toMatchObject({ exitCode: 1, stdout: '' });
  const result = JSON.parse(json.stdout);
  expect(result).toMatchObject({ success: false, diagnostics: [{ code: 'RECORD_WRITE_BUSY', scope: { file: lock },
    suggestion: expect.stringMatching(/only after verifying that no writer is active/i) }] });
  const [issue] = result.diagnostics;
  expect(text.stderr).toContain(lock);
  expect(text.stderr).toContain(issue.message);
  expect(text.stderr).toContain(issue.suggestion);
  expect((await fs.stat(lock)).isDirectory()).toBe(true);
  expect(await fs.readdir(path.dirname(source))).toEqual([path.basename(source)]);
  expect(await fs.readFile(path.join(source, 'proposal.md'), 'utf8')).toBe('# Keep me\n');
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
      code: 'ARCHIVE_INCOMPLETE', scope: { file: destination },
      suggestion: expect.stringMatching(/verify that no archive operation is active/i),
    });
  }
  expect((await runCLI(['__complete', 'archive-changes'], { cwd: root })).stdout).toBe('');
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Restored Change\n');
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readdir(parent)).resolves.toEqual([path.basename(pendingArchivePath(destination))]);

  await fs.rmdir(pendingArchivePath(destination));
  expect((await runCLI(['__complete', 'archive-changes'], { cwd: root })).stdout).toBe(`${name}\tactive Change\n`);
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
    expect(JSON.parse(retry.stdout).diagnostics).toMatchObject([{ code: 'ARCHIVE_INCOMPLETE', scope: { file: destination },
      suggestion: expect.stringMatching(/verify that no archive operation is active/i) }]);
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
      code: 'ARCHIVE_CHANGED', message: expect.stringMatching(/archive state.*changed/i), suggestion: expect.stringContaining('retrying'),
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
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'ARCHIVE_CHANGED',
        message: expect.stringMatching(/archive state.*changed/i), suggestion: expect.stringContaining('retrying') });
    } else {
      expect(result).toMatchObject({ exitCode: 0, stdout: 'demo\tactive Change\n' });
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
    'elements/root.md': deltaElementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'New root.' }, 'MODIFIED'),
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


it('warns without undoing delivery if post-commit current Semantic Model staging cleanup fails', async () => {
  await writeProjectModel(root, minimalModel());
  initDelivery(root);
  const source = await writeChangeDelta(root, 'current-cleanup-failure', {
    'elements/root.md': deltaElementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'New root.' }, 'MODIFIED'),
  });
  const elements = path.join(root, '.xirang', 'model', 'elements');
  const rm = fs.rm;
  const hook = vi.spyOn(fs, 'rm').mockImplementation(async (location, options) => {
    if (path.dirname(String(location)) === elements && path.basename(String(location)).startsWith('.xirang-sync-')) {
      throw new Error('current Semantic Model cleanup injected failure');
    }
    return rm(location, options);
  });
  try {
    const result = await runCLI(['archive', 'current-cleanup-failure', '--yes', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    const { archive } = JSON.parse(result.stdout).data;
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'MODEL_STAGING_CLEANUP', level: 'warning', message: expect.stringContaining('current Semantic Model cleanup injected failure'),
    }));
    await expect(fs.readFile(path.join(root, archive, 'elements', 'root.md'), 'utf8')).resolves.toContain('New root.');
    await expect(fs.readFile(path.join(elements, 'root.md'), 'utf8')).resolves.toContain('New root.');
    await expect(fs.access(source)).rejects.toMatchObject({ code: 'ENOENT' });
  } finally { hook.mockRestore(); }
});

it('rejects the retired quick option even for abandonment', async () => {
  const result = await runCLI(['archive', '--abandon', '--quick', '--json'], { cwd: root });
  expect(result).toMatchObject({ exitCode: 1, stderr: '' });
  expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'ARGUMENT_INVALID', message: expect.stringMatching(/unknown option.*--quick/i) });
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
  expect.soft(rejected).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('ARCHIVE_DIRECTORY_INVALID') });
  await expect(readModelTree(model)).resolves.toEqual(before);
  await expect(fs.readFile(path.join(source, 'proposal.md'), 'utf8')).resolves.toBe('# Preserve me\n');
  expect(await fs.readdir(target)).toEqual(kind === 'abandoned-to-archive' ? ['abandoned'] : []);

  const entry = '2026-01-01-other-change';
  await fs.mkdir(path.join(target, entry));
  const retry = await runCLI(['archive', 'other-change', '--json', ...flags], { cwd: root });
  expect(retry).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('ARCHIVE_DIRECTORY_INVALID') });
  for (const type of ['archive-changes', 'archived-changes']) {
    expect(await runCLI(['__complete', type], { cwd: root })).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
  }
  if (kind === 'abandoned-to-archive') {
    const delivered = await runCLI(['archive', 'other-change', '--json'], { cwd: root });
    expect(delivered).toMatchObject({ exitCode: 1, stderr: '', stdout: expect.stringContaining('ARCHIVE_DIRECTORY_INVALID') });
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

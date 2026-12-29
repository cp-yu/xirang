import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { parse as parseYaml } from 'yaml';
import { parseDecisionRecord, parseRecordRouting, recordTemplate } from '../../src/core/record/document.js';
import { elementUnit, minimalModel, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI, normalizeOutputPaths } from '../helpers/run-cli.js';

describe('Record results and diagnostics', () => {
  let root: string;
  beforeEach(async () => { root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-record-output-')); });
  afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });
  async function input(name: string, data: unknown) {
    const file = path.join(root, name);
    await fs.writeFile(file, JSON.stringify(data));
    return file;
  }
  async function create() {
    await fs.mkdir(path.join(root, '.xirang'));
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), '{}\n');
    const payload = await input('payload.json', { schemaVersion: 6, context: 'build', entries: ['A', 'B', 'C'].map(identity => ({ identity, nature: 'normative', decision: 'accepted', content: `${identity} 第一行\n第二行` })) });
    const result = await runCLI(['record', 'create', 'design.md', '--from', payload, '--json'], { cwd: root });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({ success: true });
  }

  it('rejects the retired entity through direct and indirect reads without changing the source', async () => {
    await create();
    const file = path.join(root, '.xirang', 'records', 'design.md');
    const old = (await fs.readFile(file, 'utf8')).replace('entity: decision-record', 'entity: confirmed-design-record');
    await fs.writeFile(file, old);
    const patch = await input('patch.json', { entries: { upsert: [{
      identity: 'D', nature: 'normative', decision: 'pending', content: 'Another decision',
    }] } });
    const actions = [
      ['show', 'design.md'], ['status', 'design.md'], ['check', 'design.md'], ['list'],
      ['update', 'design.md', '--from', patch],
    ];
    let templatePath: string | undefined;
    for (const args of actions) {
      const json = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(json.exitCode).toBe(1);
      const [issue] = JSON.parse(json.stdout).diagnostics;
      expect(issue.repair.templatePath).toEqual(expect.any(String));
      expect(path.basename(issue.repair.templatePath)).toBe('record.md');
      templatePath = issue.repair.templatePath;

      const text = await runCLI(['record', ...args], { cwd: root });
      expect(text.exitCode).toBe(1);
      expect(text.stderr).toContain(issue.repair.templatePath);
      expect(await fs.readFile(file, 'utf8')).toBe(old);
    }
    const template = parseDecisionRecord(await fs.readFile(templatePath!, 'utf8'));
    expect(template.metadata.entity).toBe('decision-record');
  });

  it('repairs the retired entity only after explicit authorization and preserves the old source until then', async () => {
    await create();
    const file = path.join(root, '.xirang', 'records', 'design.md');
    const current = await fs.readFile(file, 'utf8');
    const old = current.replace('entity: decision-record', 'entity: confirmed-design-record');
    await fs.writeFile(file, old);

    const rejected = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(rejected.exitCode).toBe(1);
    expect(path.basename(JSON.parse(rejected.stdout).diagnostics[0].repair.templatePath)).toBe('record.md');
    expect(await fs.readFile(file, 'utf8')).toBe(old);

    const inspected = await runCLI(['record', 'repair', 'design.md', '--json'], { cwd: root });
    const { digest } = JSON.parse(inspected.stdout).data;
    const candidate = path.join(root, 'candidate.md');
    await fs.writeFile(candidate, current);
    const repaired = await runCLI(['record', 'repair', 'design.md', '--digest', digest, '--from', candidate, '--json'], { cwd: root });
    expect(repaired).toMatchObject({ exitCode: 0, stdout: JSON.stringify({ success: true }) + '\n', stderr: '' });
    expect(await fs.readFile(file, 'utf8')).toBe(current);
  });

  it('reads selected complete entries and reports unknown entries in diagnostics', async () => {
    await create();
    const args = ['record', 'show', 'design.md', '--entry', 'C', '--entry', 'A', '--entry', 'C'];
    const result = await runCLI([...args, '--json'], { cwd: root });
    const data = {
      filename: 'design.md', partial: true, selected: ['C', 'A'], totalEntries: 3,
      entries: ['C', 'A'].map(identity => ({ identity, nature: 'normative', decision: 'accepted', content: `${identity} 第一行\n第二行` })),
    };
    expect(JSON.parse(result.stdout)).toEqual({ success: true, data });
    expect(parseYaml((await runCLI(args, { cwd: root })).stdout)).toEqual(data);
    const failed = await runCLI([...args, '--entry', 'missing', '--json'], { cwd: root });
    expect(failed.exitCode).toBe(1);
    expect(JSON.parse(failed.stdout)).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'RECORD_ENTRY_UNKNOWN', scope: { kind: 'record', ref: 'design.md' },
    })] });
  });

  it('lists bound and unbound Records with decision counts but no content', async () => {
    await writeProjectModel(root, minimalModel());
    await fs.mkdir(path.join(root, '.xirang', 'changes', 'example'), { recursive: true });
    const payload = await input('payload.json', { schemaVersion: 6, context: 'change', entries: ['accepted', 'pending', 'accepted'].map((decision, index) => ({
      decision, identity: `entry-${index}`, nature: 'normative', content: 'Not requested',
    })) });
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    for (const filename of ['bound.md', 'unbound.md']) {
      expect((await run('create', filename, '--from', payload)).exitCode).toBe(0);
    }
    const bind = await run('bind', 'bound.md', '--change', 'example');
    expect(bind.exitCode).toBe(0);
    expect(JSON.parse(bind.stdout)).toEqual({ success: true });
    const entries = { accepted: 2, excluded: 0, pending: 1 };
    expect(JSON.parse((await run('list')).stdout)).toEqual({ success: true, data: { records: [
      { filename: 'bound.md', context: 'change', binding: { state: 'bound', change: 'example' }, entries },
      { filename: 'unbound.md', context: 'change', binding: { state: 'unbound' }, entries },
    ] } });
  });
  it('updates silently, requests differences and renames by filename without versions', async () => {
    await create();
    const patch = await input('patch.json', { entries: { upsert: [{ identity: 'B', nature: 'normative', decision: 'accepted', content: 'Changed' }] } });
    const result = await runCLI(['record', 'update', 'design.md', '--from', patch, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stdout: JSON.stringify({ success: true }) + '\n', stderr: '' });
    const shown = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(shown.stdout).data.entries.map((e: {content: string}) => e.content)).toEqual(['A 第一行\n第二行', 'Changed', 'C 第一行\n第二行']);
    expect(shown.stdout).not.toMatch(/sourceVersion|explorationId|baseline/);
    const diff = await runCLI(['record', 'update', 'design.md', '--from', patch, '--diff', '--json'], { cwd: root });
    expect(JSON.parse(diff.stdout).data.diff.entries.modified).toEqual([]);
    const validated = await runCLI(['record', 'check', 'design.md', '--json'], { cwd: root });
    expect(validated).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(validated.stdout)).toEqual({ success: true, data: { filename: 'design.md', valid: true, checks: { format: 'passed', structure: 'passed', modelChanged: false } } });
    expect(await runCLI(['record', 'rename', 'design.md', 'renamed.md', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: JSON.stringify({ success: true }) + '\n', stderr: '' });
    const listed = await runCLI(['record', 'list', '--json'], { cwd: root });
    expect(JSON.parse(listed.stdout).data).toEqual({ records: [{ filename: 'renamed.md', context: 'build', binding: { state: 'unbound' }, entries: { accepted: 3, excluded: 0, pending: 0 } }] });
  });
  it('returns a real empty list and rejects unsafe filenames without writes', async () => {
    await fs.mkdir(path.join(root, '.xirang'));
    const listed = await runCLI(['record', 'list', '--json'], { cwd: root });
    expect(JSON.parse(listed.stdout)).toEqual({ success: true, data: { records: [] } });
    const outside = path.join('..', 'outside.md');
    const result = await runCLI(['record', 'show', outside, '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'ARGUMENT_INVALID', scope: { kind: 'record', ref: outside },
    })] });
  });

  it('scopes input errors to the failing path without treating an unreadable file as an internal error', async () => {
    await fs.mkdir(path.join(root, '.xirang'));
    const file = path.join(root, 'missing.yaml');
    const result = await runCLI(['record', 'create', 'design.md', '--from', file, '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(normalizeOutputPaths(result.stdout, root))).toEqual({ success: false, diagnostics: [expect.objectContaining({
      code: 'INPUT_PATH_INVALID', scope: { kind: 'record', ref: 'design.md', file },
    })] });
  });

  it('keeps the Record size independent of model size and only refreshes together with a valid patch', async () => {
    await create();
    const filename = 'design.md';
    const file = path.join(root, '.xirang/records', filename);
    const before = await fs.readFile(file, 'utf8');
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    const elements = Array.from({ length: 20 }, (_, i) => ({ identity: `item-${i}` }));
    await writeProjectModel(root, minimalModel({ elements }));
    expect(JSON.parse((await run('status', filename)).stdout)).toEqual({ success: true, data: { filename, modelChanged: true } });
    expect(JSON.parse((await run('status', filename, '--reached')).stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
    expect(JSON.parse((await run('check', filename)).stdout)).toEqual({
      success: true, data: { filename, valid: true, checks: { format: 'passed', structure: 'passed', modelChanged: true } },
    });
    expect(await runCLI(['record', 'check', filename], { cwd: root })).toMatchObject({ exitCode: 0, stdout: expect.stringContaining('modelChanged: true'), stderr: '' });
    const patch = path.join(root, 'patch.yaml');
    const update = () => run('update', filename, '--refresh-baseline', '--from', patch, '--diff');
    for (const value of [undefined, '', '{}', 'entries: [', 'relatedIdentities: {add: [root]}', 'structure: {upsert: {elements: [{identity: a, parent: missing}]}}']) {
      if (value !== undefined) await fs.writeFile(patch, value);
      expect((await update()).exitCode).toBe(1);
      expect(await fs.readFile(file, 'utf8')).toBe(before);
    }
    const changed = before.replace('A 第一行', 'D 第一行');
    await input('patch.yaml', { entries: { upsert: [parseDecisionRecord(changed).payload.entries[0]] } });
    expect(JSON.parse((await update()).stdout).data.diff.entries.modified).toMatchObject([{ identity: 'A' }]);
    const after = await fs.readFile(file, 'utf8');
    expect(after.replace(/^semanticModelFingerprint:.*$/m, '')).toBe(changed.replace(/^semanticModelFingerprint:.*$/m, ''));
    expect(JSON.parse((await run('status', filename)).stdout).data).toEqual({ filename, modelChanged: false });
    expect(await fs.readdir(path.dirname(file))).toEqual([filename]);
  });

  it('includes structure comparison on failed validation only when details are requested', async () => {
    const filename = 'scope.md';
    const relationship = { source: 'a', kind: 'uses', target: 'b' };
    await writeProjectModel(root, minimalModel({
      elements: [{ identity: 'a' }, { identity: 'b' }],
      relationshipKinds: [{ identity: 'uses' }], relationships: [relationship],
    }));
    const payload = await input('scope.json', { schemaVersion: 6, context: 'change', structure: { relationships: [relationship] } });
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    expect((await run('create', filename, '--from', payload)).exitCode).toBe(0);
    const model = path.join(root, '.xirang', 'model');
    await fs.writeFile(path.join(model, 'relationships', 'uses.yaml'), 'identity: uses\ndefinition: Uses.\nrelationships: []\n');
    await fs.rm(path.join(model, 'elements', 'b.md'));
    const status = JSON.parse((await run('status', filename)).stdout);
    expect(status.data).toEqual({ filename, modelChanged: true });
    const text = await runCLI(['record', 'status', filename], { cwd: root });
    expect(parseYaml(text.stdout)).toEqual(status.data);
    const data = { filename, valid: false, checks: { format: 'passed', structure: 'failed', modelChanged: true }, blockers: [
      expect.objectContaining({ code: 'RELATIONSHIP_ENDPOINT_UNKNOWN', owner: 'explore', ids: ['a --uses--> b'] }),
    ] };
    const withoutDetails = await run('check', filename);
    expect(withoutDetails).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(withoutDetails.stdout)).toEqual({ success: false, data });
    const details = await run('check', filename, '--structure');
    expect(details).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(details.stdout)).toEqual({ success: false, data: { ...data, derived: [{ ref: { relationship }, status: 'added' }] } });
    const retiredCheckOption = await run('check', filename, '--details');
    expect(retiredCheckOption.exitCode).toBe(1);
    expect(JSON.parse(retiredCheckOption.stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
  });

  it.each(['create', 'update'])('omits unverified lines on YAML conversion failure during %s', async kind => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, '%YAML 1.1\n---\nentries:\n  - identity: A\n    <<: 22\n');
    const result = await runCLI(['record', kind, 'design.md', '--from', file, '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { message, repair } = JSON.parse(result.stdout).diagnostics[0];
    expect(message).toContain(file + ': Merge sources');
    expect(path.basename(repair.templatePath)).toBe('record-' + kind + '.yaml');
    const template = parseYaml(await fs.readFile(repair.templatePath, 'utf8'));
    if (kind === 'create') expect(template).toMatchObject({ schemaVersion: 6, context: 'change', entries: [expect.objectContaining({ identity: 'example' })] });
    else expect(template).toMatchObject({ entries: { upsert: [expect.objectContaining({ identity: 'example' })] } });
  });

  it.each(['semanticModelFingerprint', 'decision'])('does not blame the start of the Record block for an unresolved alias in %s', async key => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const damaged = (await fs.readFile(file, 'utf8')).replace(new RegExp(key + ': .*'), key + ': *unknown');
    await fs.writeFile(file, damaged);
    const result = await runCLI(['record', 'show', 'design.md'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('design.md: Unresolved alias');
    expect(result.stderr).toContain('record.md');
    expect(await fs.readFile(file, 'utf8')).toBe(damaged);
  });

  it.each(['create', 'update'])('retains the %s field path without exposing merged input', async kind => {
    await create();
    const file = path.join(root, 'input.yaml');
    const entry = '{identity: A, nature: normative, <<: {decision: invalid}, content: PRIVATE}';
    const data = kind === 'create' ? 'schemaVersion: 6\ncontext: build\nentries: [' + entry + ']'
      : 'entries: {upsert: [' + entry + ']}';
    await fs.writeFile(file, '%YAML 1.1\n---\n' + data);
    for (const json of [true, false]) {
      const result = await runCLI(['record', kind, kind === 'create' ? 'new.md' : 'design.md', '--from', file, ...(json ? ['--json'] : [])], { cwd: root });
      expect(result.exitCode).toBe(1);
      const out = normalizeOutputPaths(json ? result.stdout : result.stderr, root);
      expect(out).not.toContain('PRIVATE');
      expect(out).toContain(json ? file.replaceAll('\\', '\\\\') : file);
      expect(out).toContain('decision');
      expect(out).toContain('record-' + kind + '.yaml');
      if (json) expect(Object.keys(JSON.parse(result.stdout).diagnostics[0].repair).sort()).toEqual(['agentPrompt', 'field', 'templatePath']);
    }
  });

  it('reports the version of a complete v4 document, not a framing error', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const source = (await fs.readFile(file, 'utf8')).replace('schemaVersion: 6', 'schemaVersion: 4\nrelatedIdentities: []')
      + '<!-- XIRANG:SEMANTIC_MODEL_BASELINE\nmodelState: absent\nobjects: {}\n-->\n';
    await fs.writeFile(file, source);
    const listing = await runCLI(['record', 'list', '--json'], { cwd: root });
    expect(listing.exitCode).toBe(0);
    expect(JSON.parse(listing.stdout).data.records).toEqual([{ filename: 'design.md', unsupportedVersion: 4, binding: { state: 'unbound' } }]);
    for (const action of ['show', 'status', 'check']) {
      const result = await runCLI(['record', action, 'design.md', '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      const { code, repair } = JSON.parse(result.stdout).diagnostics[0];
      expect(code).toBe('RECORD_VERSION_UNSUPPORTED');
      expect(parseDecisionRecord(await fs.readFile(repair.templatePath, 'utf8')).payload.schemaVersion).toBe(6);
      expect(await fs.readFile(file, 'utf8')).toBe(source);
    }
  });

  it('locates the broken field across readers', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    const line = '    decision: obsolete # keep this comment';
    const source = valid.replace('    decision: accepted', line).replaceAll('\n', '\r\n');
    await fs.writeFile(file, source);
    for (const args of [['show', 'design.md'], ['list'], ['check', 'design.md'], ['update', 'design.md']]) {
      const result = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const response = JSON.parse(result.stdout);
      const [issue] = response.diagnostics;
      expect(issue).toMatchObject({
        code: 'RECORD_PAYLOAD_INVALID', level: 'error', scope: { kind: 'record', ref: 'design.md', line: expect.any(Number) },
      });
      expect(issue).not.toHaveProperty('identity');
      expect(issue).not.toHaveProperty('severity');
      const { repair } = issue;
      if (args[0] === 'check') {
        expect(response.data).toMatchObject({
          filename: 'design.md', valid: false, checks: { format: 'failed', structure: 'not-run' },
          blockers: [{ code: 'RECORD_PAYLOAD_INVALID', owner: 'explore' }],
        });
      }
      expect(repair.field).toEqual(['entries', 0, 'decision']);
      expect(result.stdout + result.stderr).not.toContain('keep this comment');
      expect(parseDecisionRecord(await fs.readFile(repair.templatePath, 'utf8')).payload.schemaVersion).toBe(6);
    }
    const missing = source.replace(line + '\r\n', '');
    await fs.writeFile(file, missing);
    const { stdout } = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(stdout).diagnostics[0].repair.field).toEqual(['entries', 0, 'decision']);
    expect(stdout).not.toContain('identity: B');
    expect(await fs.readFile(file, 'utf8')).toBe(missing);
  });

  it.each([
    ['entries', 'nature: normative, decision: accepted, content: private'],
    ['elements', 'definition: private'],
    ['relationshipKinds', 'definition: private'],
  ])('locates the duplicate identity in %s', async (field, extra) => {
    await create();
    const item = '{identity: same, ' + extra + '}';
    const source = 'schemaVersion: 6\ncontext: build\n' + (field === 'entries' ? '' : 'structure:\n  ')
      + field + ': [' + item + ', ' + item + ']\n';
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, source);
    const record = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(record, 'utf8');
    const start = original.indexOf('schemaVersion:');
    await fs.writeFile(record, original.slice(0, start) + source);
    for (const args of [['create', 'other.md', '--from', file], ['show', 'design.md']]) {
      const result = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'IDENTITY_DUPLICATE', repair: { field: expect.arrayContaining([1, 'identity']) } });
      expect(result.stdout + result.stderr).not.toContain('private');
    }
  });

  it.each(['"bad', "'bad"])('locates an unclosed Record quote %s', async value => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - content: ' + value + '\n# private\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ message: expect.stringContaining(file),
      repair: { templatePath: expect.stringContaining('record-create.yaml') } });
    expect(result.stdout + result.stderr).not.toContain('private');
  });

  it('isolates a mismatched collection inside a Record entry', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - {identity: example, nature: normative, content: private, decision: [pending}\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ message: expect.stringContaining(':2'),
      repair: { templatePath: expect.stringContaining('record-create.yaml') } });
    expect(result.stdout + result.stderr).not.toContain('private');
  });

  it('points to the second YAML document inside the Record payload', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const line = original.split('\n').length;
    await fs.writeFile(file, original + '---\n# personal\ncontext: private\n');
    const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ message: expect.stringContaining(':' + line + ':'), repair: { templatePath: expect.any(String) } });
    expect(result.stdout + result.stderr).not.toMatch(/private|personal/);
  });

  it.each(['entity:', 'schemaVersion:'])('retains invalid indentation before %s in a Record', async field => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const line = original.slice(0, original.indexOf(field)).split('\n').length;
    const prefix = original.slice(0, original.indexOf(field)).replaceAll('\n', '\r\n');
    await fs.writeFile(file, prefix + '\t' + original.slice(original.indexOf(field)));
    const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ message: expect.stringContaining(':' + line + ':'), repair: { location: { line, column: 1, offset: Buffer.byteLength(prefix) } } });
  });

  it.each([
    ['explorationId', 'explorationId: 20260729T120000Z-a1b2c3d4'],
    ['slug', 'slug: library'],
    ['slug', 'slug: library\nexplorationId: 20260729T120000Z-a1b2c3d4'],
    ['slug', 'slug: |\n  PRIVATE\n  other detail'],
  ])('rejects undeclared Record metadata starting with %s (%j)', async (field, metadata) => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    const damaged = valid.replace('entity:', metadata + '\nentity:').replaceAll('\n', '\r\n');
    await fs.writeFile(file, damaged);
    const show = ['record', 'show', 'design.md'];
    const json = await runCLI([...show, '--json'], { cwd: root });
    expect(json).toMatchObject({ exitCode: 1, stderr: '' });
    const [issue] = JSON.parse(json.stdout).diagnostics;
    expect(issue).toMatchObject({
      code: 'RECORD_PAYLOAD_INVALID', level: 'error',
      scope: { kind: 'record', ref: 'design.md', file: '.xirang/records/design.md', line: 2 },
      repair: { field: [field], location: { line: 2, column: 1, offset: 5 } },
    });
    expect(issue.repair.agentPrompt).not.toContain('--digest');
    expect(issue.repair.agentPrompt).toContain('xirang record check');
    expect(path.basename(issue.repair.templatePath)).toBe('record.md');
    expect(parseDecisionRecord(await fs.readFile(issue.repair.templatePath)).metadata.entity).toBe('decision-record');
    const text = await runCLI(show, { cwd: root });
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toContain(issue.repair.templatePath);
    expect(text.stderr).toContain('.xirang/records/design.md:2:');
    expect(json.stdout + text.stderr).not.toMatch(/PRIVATE|other detail/);

    const patch = await input('patch.json', { entries: { remove: ['B'] } });
    const update = await runCLI(['record', 'update', 'design.md', '--from', patch, '--json'], { cwd: root });
    expect(update.exitCode).toBe(1);
    expect(JSON.parse(update.stdout).diagnostics).toEqual([issue]);
    expect(await fs.readFile(file, 'utf8')).toBe(damaged);
  });

  it('locates the repeated YAML key in Record input and metadata', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - decision: accepted\n    decision: private\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ message: expect.stringContaining(':3'), repair: { templatePath: expect.any(String) } });
    const record = path.join(root, '.xirang/records/design.md');
    await fs.writeFile(record, (await fs.readFile(record, 'utf8')).replace('entity:', 'entity: private\nentity:'));
    const read = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(read.stdout).diagnostics[0].repair.templatePath).toContain('record.md');
    expect(read.stderr + result.stdout + result.stderr).not.toContain('private');
  });

  it.each(['\n', '\r\n', '\r'])('reports a missing Record closing delimiter without guessing the payload boundary (%j)', eol => {
    const header = recordTemplate('document').split('\n').slice(0, 3);
    const body = ['context: change', 'entries:', '  - identity: sample', '    content: private'];
    for (const parse of [parseDecisionRecord, parseRecordRouting]) {
      for (const ending of ['', eol]) {
        const bytes = Buffer.from([...header, ...body].join(eol) + ending);
        let failure;
        try { parse(bytes, 'sample.md'); } catch (error) { failure = error; }
        expect(failure).toMatchObject({ message: 'sample.md: Frontmatter is missing its closing delimiter',
          repair: { templatePath: expect.stringContaining('record.md') } });
        expect(failure).not.toHaveProperty('repair.fragment');
      }
      const known = Buffer.from([...header, 'schemaVersion: 6 # private', ...body].join(eol));
      expect(() => parse(known, 'sample.md')).toThrow(expect.objectContaining({
        message: expect.stringContaining('sample.md:4'), repair: expect.objectContaining({ templatePath: expect.stringContaining('record.md') }),
      }));
    }
  });

  it.each([[0, '--- '], [0, '--- # private'], [3, '--- # private'], [3, '---oops # private']] as const)(
    'retains only the damaged Record delimiter at index %i for %j', (index, marker) => {
      const lines = recordTemplate('document').split('\n');
      expect(lines[index]).toBe('---');
      lines[index] = marker;
      const bytes = Buffer.from(lines.join('\r\n'));
      for (const parse of [parseDecisionRecord, parseRecordRouting]) {
        expect(() => parse(bytes, 'sample.md')).toThrow(expect.objectContaining({
          message: expect.stringContaining('sample.md:' + (index + 1) + ':'),
          repair: expect.objectContaining({ templatePath: expect.stringContaining('record.md') }),
        }));
      }
    },
  );

  it.each(['elements', 'relationshipKinds', 'relationships'])(
    'rejects complex Record patch values with field evidence in %s', async type => {
      await create();
      const record = path.join(root, '.xirang/records/design.md');
      const before = await fs.readFile(record);
      const file = path.join(root, 'patch.yaml');
      const fields = type === 'relationships' ? ['source', 'kind', 'target'] : ['identity', 'clear'];
      for (const field of fields) {
        const fragment = field === 'clear' ? '{toString: false}' : field + ': {toString: false}';
        const item = type === 'relationships' ? ['source', 'kind', 'target'].map(key => key === field ? fragment : key + ': x').join(', ')
          : field === 'clear' ? 'identity: x, clear: [' + fragment + ']' : fragment;
        await fs.writeFile(file, 'structure:\n  upsert:\n    ' + type + ': [{' + item + '}]\n');
        const result = await runCLI(['record', 'update', 'design.md', '--from', file, '--json'], { cwd: root });
        expect.soft(JSON.parse(result.stdout).diagnostics[0]).toMatchObject({ code: 'RECORD_PATCH_INVALID', repair: { field: expect.arrayContaining([field]) } });
        expect(await fs.readFile(record)).toEqual(before);
      }
    },
  );

  it.each(['create', 'update', 'show'])('reports the alias key instead of the entry body on Record %s', async op => {
    await create();
    const record = path.join(root, '.xirang/records/design.md');
    const file = op === 'show' ? record : path.join(root, 'input.yaml');
    const item = '{identity: A, nature: normative, decision: accepted, content: &prior "PRIVATE note", *prior : 1}';
    const yaml = op === 'update' ? 'entries:\n  upsert:\n    - ' + item : 'schemaVersion: 6\ncontext: build\nentries:\n  - ' + item;
    const source = op === 'show' ? recordTemplate('document').replace(/schemaVersion:[\s\S]*$/, yaml + '\n') : yaml;
    await fs.writeFile(file, source);
    const before = await fs.readFile(record);
    const args = ['record', op, op === 'create' ? 'new.md' : 'design.md', ...(op === 'show' ? [] : ['--from', file])];
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
    expect.soft(text.stderr + json.stdout + json.stderr).not.toContain('PRIVATE');
    const field = op === 'update' ? ['entries', 'upsert', 0, '*prior'] : ['entries', 0, '*prior'];
    expect(text.stderr).toContain(JSON.stringify(field));
    expect(JSON.parse(json.stdout).diagnostics[0].repair).toMatchObject({ field, templatePath: expect.any(String),
      location: { offset: Buffer.byteLength(source.slice(0, source.indexOf('*prior'))) } });
    expect(await fs.readFile(record)).toEqual(before);
    await expect(fs.stat(path.join(root, '.xirang/records/new.md'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it.each(['elements', 'relationshipKinds'])('keeps aliased entry content out of %s clear diagnostics', async type => {
    await create();
    const record = path.join(root, '.xirang/records/design.md');
    const before = await fs.readFile(record);
    const file = path.join(root, 'patch.yaml');
    const patch = [
      'entries:', '  upsert:', '    - identity: B', '      nature: normative', '      decision: accepted',
      '      content: &prior |', '        PRIVATE', '        second line',
      'structure:', '  upsert:', '    ' + type + ':', '      - identity: x', '        clear: [removed, *prior]', '',
    ].join('\n');
    await fs.writeFile(file, patch);
    const args = ['record', 'update', 'design.md', '--from', file];
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    const field = ['structure', 'upsert', type, 0, 'clear', 1];
    for (const result of [text, json]) {
      expect(result.exitCode).toBe(1);
      expect.soft(result.stdout + result.stderr).not.toMatch(/PRIVATE|second line/);
      expect(result.stdout + result.stderr).toContain('undeclared field');
      expect(result.stdout + result.stderr).toContain('record-update.yaml');
      expect(result.stdout + result.stderr).toContain('xirang record update');
    }
    expect(text.stderr).toContain(file + ':13:');
    expect(text.stderr).toContain(JSON.stringify(field));
    expect(JSON.parse(json.stdout).diagnostics[0]).toMatchObject({ code: 'RECORD_PATCH_INVALID', message: expect.stringContaining(file + ':13:'),
      repair: { field, location: { line: 13, column: 26 } } });
    expect(await fs.readFile(record)).toEqual(before);
  });

  it('reports actual create and patch source lines without treating missing patch targets as syntax', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    const line = '      decision: invalid';
    await fs.writeFile(file, `entries:\n  upsert:\n    - identity: B\n      nature: normative\n${line}\n      content: new\n`);
    const invoke = (op: string) => runCLI(['record', op, 'design.md', '--from', file, '--json'], { cwd: root });
    const update = JSON.parse((await invoke('update')).stdout).diagnostics[0];
    expect(update.repair.field).toEqual(['entries', 'upsert', 0, 'decision']);
    expect(update.message).toContain(file + ':5');
    await fs.writeFile(file, 'entries:\n  remove: [unknown]\n');
    expect(JSON.parse((await invoke('update')).stdout).diagnostics[0]).not.toHaveProperty('repair');
    for (const source of ['context: build\nentries: [{content: private}]', 'entries: # private\n  - content: secret']) {
      await fs.writeFile(file, source);
      const missing = await invoke('create');
      expect(JSON.parse(missing.stdout).diagnostics[0].repair.templatePath).toContain('record-create.yaml');
      expect(missing.stdout + missing.stderr).not.toMatch(/private|secret/);
    }
    await fs.writeFile(file, 'schemaVersion: 6\ncontext: build\nentries:\n  - identity: A\n    nature: normative\n    content: keep # private');
    const missingDecision = await invoke('create');
    expect(JSON.parse(missingDecision.stdout).diagnostics[0].repair).toMatchObject({ field: ['entries', 0, 'decision'] });
    expect(missingDecision.stdout + missingDecision.stderr).not.toContain('private');
    await fs.writeFile(file, 'schemaVersion: 6\ncontext: change\nentries: [\n');
    const createError = JSON.parse((await invoke('create')).stdout).diagnostics[0];
    expect(createError.repair.templatePath).toContain('record-create.yaml');
    await fs.writeFile(file, 'entries: {one: # private-note\n');
    const brokenMap = await invoke('create');
    expect(JSON.parse(brokenMap.stdout).diagnostics[0].repair).toMatchObject({ templatePath: expect.stringContaining('record-create.yaml') });
    expect(brokenMap.stdout + brokenMap.stderr).not.toContain('private-note');
    await fs.writeFile(file, 'schemaVersion: 6\ncontext: change\nstructure:\n  elements: [{identity: foo, parent: unknown}]\n');
    const missingParent = JSON.parse((await invoke('create')).stdout).diagnostics[0];
    expect(missingParent.code).toBe('RECORD_STRUCTURE_INVALID');
    expect(missingParent).not.toHaveProperty('repair');
  });

  it.each(['\n', '\r\n', '\r'])('isolates Record fields in inline mappings and metadata with %j', async eol => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    for (const [original, field] of [['entity: decision-record', 'entity: invalid'], ['context: build', 'context: invalid']]) {
      await fs.writeFile(file, valid.replace(original, field + ' # private').replaceAll('\n', eol));
      const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
      expect(JSON.parse(result.stdout).diagnostics[0].repair.field).toContain(field.split(':')[0]);
      expect(result.stdout + result.stderr).not.toContain('private');
    }
    for (const decision of ['decision:\n      - bad # private', '']) {
      const damaged = valid.replace('decision: accepted', decision);
      await fs.writeFile(file, damaged.replaceAll('\n', eol));
      const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
      const { repair } = JSON.parse(result.stdout).diagnostics[0];
      expect(repair.field).toEqual(['entries', 0, 'decision']);
      expect(result.stdout + result.stderr).not.toContain('private');
    }
    const source = 'entries: {upsert: [{identity: A, nature: normative, decision: invalid, content: original}, {identity: B, content: private}]}';
    await fs.writeFile(file, valid);
    const patch = path.join(root, 'patch.yaml');
    await fs.writeFile(patch, source + eol);
    const result = await runCLI(['record', 'update', 'design.md', '--from', patch, '--json'], { cwd: root });
    expect(JSON.parse(result.stdout).diagnostics[0].repair.field).toEqual(['entries', 'upsert', 0, 'decision']);
    expect(result.stdout + result.stderr).not.toContain('private');
  });

  it('distinguishes a mismatched repair digest from evidence that the file changed during repair', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const broken = original.replace('\n---\nschemaVersion:', '\nschemaVersion:');
    await fs.writeFile(file, broken);
    await fs.writeFile(path.join(root, 'candidate.md'), original);
    const repair = (...args: string[]) => runCLI(['record', 'repair', 'design.md', ...args], { cwd: root });
    const { digest } = JSON.parse((await repair('--json')).stdout).data;
    const wrong = (digest[0] === '0' ? '1' : '0') + digest.slice(1);
    const submit = (value: string, ...args: string[]) => repair('--from', 'candidate.md', '--digest', value, ...args);
    const failed = await submit(wrong, '--json');
    expect(failed.exitCode).toBe(1);
    const [issue] = JSON.parse(failed.stdout).diagnostics;
    expect(issue).toMatchObject({ code: 'RECORD_SOURCE_CHANGED', message: expect.stringContaining('--digest') });
    expect(issue.message).not.toMatch(/changed/i);
    const text = await submit(wrong);
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toContain(issue.message);
    expect(await fs.readFile(file, 'utf8')).toBe(broken);
    expect((await submit(digest)).exitCode).toBe(0);
    expect(await fs.readFile(file, 'utf8')).toBe(original);
  });

  it('exposes exact bytes and digest for damaged UTF-8 but refuses unverifiable repair', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const candidate = path.join(root, 'candidate.md');
    await fs.copyFile(file, candidate);
    await fs.appendFile(file, Buffer.from([255]));
    const bytes = await fs.readFile(file);
    const digest = createHash('sha256').update(bytes).digest('hex');
    const repair = (...args: string[]) => runCLI(['record', 'repair', 'design.md', '--json', ...args], { cwd: root });
    const read = await repair();
    expect(read.exitCode).toBe(0);
    expect(JSON.parse(read.stdout).data).toEqual({ filename: 'design.md', source: bytes.toString('base64'), encoding: 'base64', digest });
    const submit = () => repair('--from', candidate, '--digest', digest);
    expect(JSON.parse((await submit()).stdout).diagnostics[0].code).toBe('RECORD_SOURCE_UNVERIFIABLE');
    expect(await fs.readFile(file)).toEqual(bytes);
    await fs.appendFile(file, 'changed');
    expect(JSON.parse((await submit()).stdout).diagnostics[0].code).toBe('RECORD_SOURCE_CHANGED');
  });

  it('lists v6 and v5 together without trusting or rewriting either old body', async () => {
    await create();
    const records = path.join(root, '.xirang', 'records');
    const original = await fs.readFile(path.join(records, 'design.md'), 'utf8');
    const old = original.slice(0, original.indexOf('schemaVersion:')) + 'schemaVersion: 5\ncontext: unknown\nentries: not-a-list\n';
    const unbound = path.join(records, 'old-design.md'), bound = path.join(records, 'old-feature.md');
    const boundBody = old.replace('entity: decision-record', 'entity: decision-record\nchange: my-feature');
    await fs.writeFile(unbound, old);
    await fs.writeFile(bound, boundBody);
    await fs.mkdir(path.join(root, '.xirang/changes/my-feature'), { recursive: true });
    const run = (...args: string[]) => runCLI(['record', ...args], { cwd: root });
    const listing = await run('list', '--json');
    expect(listing.exitCode).toBe(0);
    expect(JSON.parse(listing.stdout).data.records).toEqual([
      { filename: 'design.md', context: 'build', binding: { state: 'unbound' }, entries: { accepted: 3, excluded: 0, pending: 0 } },
      { filename: 'old-design.md', unsupportedVersion: 5, binding: { state: 'unbound' } },
      { filename: 'old-feature.md', unsupportedVersion: 5, binding: { state: 'bound', change: 'my-feature' } },
    ]);
    expect((await run('list')).stdout.trimEnd().split('\n').slice(1)).toEqual([
      'old-design.md  unsupported version (5)  unbound', 'old-feature.md  unsupported version (5)  bound:my-feature',
    ]);
    for (const args of [
      ['show', 'old-feature.md'], ['status', 'old-feature.md'], ['check', 'old-feature.md'],
      ['update', 'old-feature.md', '--refresh-baseline'], ['bind', 'old-design.md', '--change', 'my-feature'],
      ['rename', 'old-feature.md', 'renamed.md'], ['discard', 'old-feature.md'],
    ]) {
      const rejected = await run(...args, '--json');
      expect(rejected.exitCode).toBe(1);
      expect(JSON.parse(rejected.stdout).diagnostics[0].code).toBe('RECORD_VERSION_UNSUPPORTED');
    }
    expect((await fs.readdir(records)).sort()).toEqual(['design.md', 'old-design.md', 'old-feature.md']);
    expect(await fs.readFile(unbound, 'utf8')).toBe(old);
    expect(await fs.readFile(bound, 'utf8')).toBe(boundBody);
    await fs.writeFile(bound, boundBody.replace('change: my-feature', 'change: [unreliable]'));
    const rejected = await run('list', '--json');
    expect(rejected.exitCode).toBe(1);
    expect(JSON.parse(rejected.stdout).diagnostics[0]).toMatchObject({ code: 'RECORD_METADATA_INVALID', scope: { ref: 'old-feature.md' } });
  });

  it('does not rewrite a record on an equivalent tag update and compares auxiliary values as confirmed', async () => {
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'leaf', tags: ['SECOND', 'First'], note: 'Keep this note.' }] }));
    const initial = await input('initial.json', {
      schemaVersion: 6, context: 'change', structure: { elements: [{ identity: 'leaf', tags: ['First', 'Second'], note: 'Keep this note.' }] },
    });
    const record = path.join(root, '.xirang/records/scope.md');
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    expect((await run('create', 'scope.md', '--from', initial)).exitCode).toBe(0);
    await fs.appendFile(record, '# keep the original spelling, order, and comments\n');
    const original = await fs.readFile(record);
    const patch = await input('patch.json', { structure: { upsert: { elements: [{ identity: 'leaf', tags: ['second', 'FIRST'] }] } } });
    const updated = await run('update', 'scope.md', '--from', patch, '--diff');
    expect(updated.exitCode).toBe(0);
    expect(JSON.parse(updated.stdout).data).toEqual({
      diff: { entries: { added: [], modified: [], removed: [] }, structure: { added: [], modified: [], withdrawn: [] } },
      derived: [{ ref: { element: 'leaf' }, status: 'unchanged' }],
    });
    expect(await fs.readFile(record)).toEqual(original);
  });

  it('migrates a bound v4 Record without refreshing its baseline or accepting changes to the design', async () => {
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'child' }], relationshipKinds: [{ identity: 'uses' }] }));
    await fs.mkdir(path.join(root, '.xirang/changes/example'), { recursive: true });
    const payload = await input('design.yaml', {
      schemaVersion: 6, context: 'change',
      entries: ['accepted', 'pending', 'excluded'].map(decision => ({ identity: decision, decision, nature: 'normative', content: 'keep' })),
      structure: { elements: [{ identity: 'root', parent: null, definition: 'Project root definition.' }], relationshipKinds: [{ identity: 'uses' }], relationships: [{ source: 'root', kind: 'uses', target: 'child' }] },
    });
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    const name = 'design.md';
    const file = path.join(root, '.xirang/records', name);
    expect((await run('create', name, '--from', payload)).exitCode).toBe(0);
    expect((await run('bind', name, '--change', 'example')).exitCode).toBe(0);
    const valid = await fs.readFile(file, 'utf8');
    const modelFile = path.join(root, '.xirang/model/elements/root.md');
    const oldModel = await run('status', name);
    expect(JSON.parse(oldModel.stdout).data).toMatchObject({ modelChanged: false });
    await fs.writeFile(modelFile, elementUnit({ identity: 'root', parent: null, definition: 'Updated' }));
    const changed = await run('status', name);
    expect(JSON.parse(changed.stdout).data).toEqual({ filename: name, modelChanged: true });
    const broken = (valid.replace('schemaVersion: 6', 'schemaVersion: 4\nrelatedIdentities: [root]')
      .replace('structure:\n', 'structure:\n  elementKinds: []\n').replace('parent: null', 'parent: null\n      title: Historical')
      + '<!-- XIRANG:SEMANTIC_MODEL_BASELINE\nmodelState: present\nobjects: {element:root: {}}\n-->\n').replaceAll('\n', '\r\n');
    await fs.writeFile(file, broken);
    const { source, digest } = JSON.parse((await run('repair', name)).stdout).data;
    expect(source).toBe(broken);
    const submit = async (candidate: string) => {
      const candidateFile = path.join(root, 'candidate.md');
      await fs.writeFile(candidateFile, candidate);
      return run('repair', name, '--digest', digest, '--from', candidateFile);
    };
    expect(JSON.parse((await submit('entries: []')).stdout).diagnostics[0].repair.templatePath).toContain('record.md');
    expect(JSON.parse((await submit(valid.replace('kind: uses', 'kind: missing'))).stdout).diagnostics[0].code).toBe('RECORD_STRUCTURE_INVALID');
    for (const [field, replacement] of [
      ['change: example\n', ''], ['decision: pending', 'decision: accepted'], ['decision: excluded', 'decision: pending'],
      ['content: keep', 'content: lost'], ['definition: Project root definition.', 'definition: Different'], ['target: child', 'target: root'],
      [parseDecisionRecord(valid).metadata.semanticModelFingerprint, 'f'.repeat(64)], ['entity: decision-record', 'entity: decision-record\nbaseCommit: ' + 'a'.repeat(40)],
    ]) {
      const candidate = valid.replace(field, replacement);
      expect(candidate).not.toBe(valid);
      const rejected = await submit(candidate);
      expect(rejected).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(rejected.stdout).diagnostics[0].code).toBe('RECORD_REPAIR_CONFLICT');
      expect(await fs.readFile(file, 'utf8')).toBe(broken);
    }
    expect(await submit(valid)).toMatchObject({ exitCode: 0, stdout: JSON.stringify({ success: true }) + '\n', stderr: '' });
    expect(await fs.readFile(file, 'utf8')).toBe(valid);
    expect((await run('status', name)).stdout).toBe(changed.stdout);
    expect(JSON.parse((await run('list')).stdout).data.records).toEqual([{ filename: name, context: 'change', binding: { state: 'bound', change: 'example' }, entries: { accepted: 1, excluded: 1, pending: 1 } }]);
    expect(await run('repair', name)).toMatchObject({ exitCode: 1, stderr: '' });
  });
});

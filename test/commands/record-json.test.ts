import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { parseDesignRecord, parseRecordRouting, recordTemplate } from '../../src/core/record/document.js';
import { elementUnit, minimalModel, writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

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
    const payload = await input('payload.json', { schemaVersion: 4, context: 'build', entries: ['A', 'B', 'C'].map(identity => ({ identity, nature: 'normative', decision: 'accepted', content: `${identity} 第一行\n第二行` })) });
    const result = await runCLI(['record', 'create', 'design.md', '--from', payload, '--json'], { cwd: root });
    expect(result.exitCode).toBe(0);
    expect(result.stdout).toBe('');
  }
  it('reads selected complete entries and reports unknown entries on stderr', async () => {
    await create();
    const result = await runCLI(['record', 'show', 'design.md', '--entry', 'A', '--entry', 'C', '--json'], { cwd: root });
    expect(JSON.parse(result.stdout)).toEqual({ filename: 'design.md', entries: ['A', 'C'].map(identity => ({ identity, nature: 'normative', decision: 'accepted', content: `${identity} 第一行\n第二行` })) });
    const failed = await runCLI(['record', 'show', 'design.md', '--entry', 'missing', '--json'], { cwd: root });
    expect(failed.exitCode).toBe(1);
    expect(failed.stdout).toBe('');
    expect(JSON.parse(failed.stderr).code).toBe('RECORD_ENTRY_NOT_FOUND');
  });
  it('updates silently, requests differences and renames by filename without versions', async () => {
    await create();
    const patch = await input('patch.json', { entries: { upsert: [{ identity: 'B', nature: 'normative', decision: 'accepted', content: 'Changed' }] } });
    const result = await runCLI(['record', 'update', 'design.md', '--from', patch, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    const shown = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(shown.stdout).entries.map((e: {content: string}) => e.content)).toEqual(['A 第一行\n第二行', 'Changed', 'C 第一行\n第二行']);
    expect(shown.stdout).not.toMatch(/sourceVersion|explorationId|baseline/);
    const diff = await runCLI(['record', 'update', 'design.md', '--from', patch, '--diff', '--json'], { cwd: root });
    expect(JSON.parse(diff.stdout).diff.entries.modified).toEqual([]);
    expect(await runCLI(['record', 'validate', 'design.md', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    expect(await runCLI(['record', 'rename', 'design.md', 'renamed.md', '--json'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    const listed = await runCLI(['record', 'list', '--json'], { cwd: root });
    expect(JSON.parse(listed.stdout)).toEqual({ records: [{ filename: 'renamed.md', context: 'build' }] });
  });
  it('returns a real empty list and rejects unsafe filenames without writes', async () => {
    const listed = await runCLI(['record', 'list', '--json'], { cwd: root });
    expect(JSON.parse(listed.stdout)).toEqual({ records: [] });
    const result = await runCLI(['record', 'show', '../outside.md', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe('');
    expect(JSON.parse(result.stderr).message).toContain('filename');
  });

  it.each(['absent', '"absent"', "'absent'", '"a # b"'])('keeps only the modelState pair when the opening marker is missing (%s)', async value => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    const field = 'modelState: ' + value;
    const damaged = valid.replace('<!-- XIRANG:SEMANTIC_MODEL_BASELINE\n', '')
      .replace('modelState: absent', field + ' # personal-note').replaceAll('\n', '\r\n');
    await fs.writeFile(file, damaged);
    const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stderr).repair).toMatchObject({ fragment: field, scope: 'uncertain' });
    expect(result.stderr).not.toContain('personal-note');
  });

  it.each(['|-', '>-'])('excludes the %s header comment when the baseline opener is missing', async style => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const field = 'modelState: ' + style;
    const valid = original.replace('modelState: absent', field + ' # personal-note\n  absent');
    expect(parseDesignRecord(valid)).toEqual(parseDesignRecord(original));
    for (const eol of ['\n', '\r\n', '\r']) {
      const source = valid.replace('<!-- XIRANG:SEMANTIC_MODEL_BASELINE\n', '').replaceAll('\n', eol);
      await fs.writeFile(file, source);
      const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      expect.soft(JSON.parse(result.stderr).repair).toMatchObject({ fragment: field, scope: 'uncertain' });
      expect.soft(result.stderr).not.toContain('personal-note');
    }
  });

  it('distinguishes missing baseline blocks from missing closing markers across readers', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    const marker = '<!-- XIRANG:SEMANTIC_MODEL_BASELINE';
    for (const [source, fragment] of [[valid.split(marker)[0], undefined], [valid.split('-->')[0], marker]] as const) {
      await fs.writeFile(file, source);
      for (const action of ['show', 'validate']) {
        const result = await runCLI(['record', action, 'design.md', '--json'], { cwd: root });
        expect(result.exitCode).toBe(1);
        const { message, repair } = JSON.parse(result.stderr);
        expect(message).toContain('Missing Semantic Model baseline block');
        expect(repair.fragment).toBe(fragment);
        expect(repair.agentPrompt).toContain('xirang record repair');
        expect(() => parseDesignRecord(repair.template)).not.toThrow();
      }
      expect(await fs.readFile(file, 'utf8')).toBe(source);
    }
  });

  it('limits the source excerpt to the broken field or its containing entry across readers', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    const line = '    decision: obsolete # keep this comment';
    const source = valid.replace('    decision: accepted', line).replaceAll('\n', '\r\n');
    await fs.writeFile(file, source);
    for (const args of [['show', 'design.md'], ['list'], ['validate', 'design.md'], ['update', 'design.md']]) {
      const result = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(result).toMatchObject({ exitCode: 1, stdout: '' });
      const { message, repair } = JSON.parse(result.stderr);
      expect(message).toContain('design.md:');
      expect(repair.fragment).toBe('decision: obsolete');
      expect(result.stderr).not.toContain('keep this comment');
      expect(() => parseDesignRecord(repair.template)).not.toThrow();
    }
    const missing = source.replace(line + '\r\n', '');
    await fs.writeFile(file, missing);
    const { stderr } = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    const { fragment } = JSON.parse(stderr).repair;
    expect(missing).toContain(fragment);
    expect(fragment).toContain('identity: A');
    expect(fragment).not.toContain('identity: B');
    expect(await fs.readFile(file, 'utf8')).toBe(missing);
  });

  it.each([
    ['{}', '{}'],
    ['{context, entries: [{content: private}]}', '{context'],
    ['{relatedIdentities, schemaVersion: 4, entries: [{content: private}]}', '{relatedIdentities'],
    ['{context: , entries: [{content: private}]}', '{context:'],
  ])('limits the root excerpt when the first pair has no value in %s', async (source, fragment) => {
    await create();
    const file = path.join(root, 'bad.yaml');
    await fs.writeFile(file, source);
    const record = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(record, 'utf8');
    const start = original.indexOf('schemaVersion:');
    const end = original.indexOf('<!--', start);
    expect(end).toBeGreaterThan(start);
    await fs.writeFile(record, original.slice(0, start) + source + '\n\n' + original.slice(end));
    for (const args of [['create', 'other.md', '--from', file], ['show', 'design.md']]) {
      const result = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(JSON.parse(result.stderr).repair).toMatchObject({ scope: 'uncertain', fragment });
      expect(result.stderr).not.toContain('private');
    }
  });

  it.each([
    ['entries', 'nature: normative, decision: accepted, content: private'],
    ['elements', 'definition: private'],
    ['elementKinds', 'parents: [private]'],
    ['relationshipKinds', 'sourceKinds: [private]'],
  ])('quotes only the duplicate identity in %s', async (field, extra) => {
    await create();
    const item = '{identity: same, ' + extra + '}';
    const source = 'schemaVersion: 4\ncontext: build\n' + (field === 'entries' ? '' : 'structure:\n  ')
      + field + ': [' + item + ', ' + item + ']\n';
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, source);
    const record = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(record, 'utf8');
    const start = original.indexOf('schemaVersion:');
    await fs.writeFile(record, original.slice(0, start) + source + '\n' + original.slice(original.indexOf('<!--', start)));
    for (const args of [['create', 'other.md', '--from', file], ['show', 'design.md']]) {
      const result = await runCLI(['record', ...args, '--json'], { cwd: root });
      expect(JSON.parse(result.stderr)).toMatchObject({ code: 'DUPLICATE_IDENTITY', repair: { fragment: 'identity: same' } });
      expect(result.stderr).not.toContain('private');
    }
  });

  it.each(['"bad', "'bad"])('locates an unclosed Record quote %s', async value => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - content: ' + value + '\n# private\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stderr)).toMatchObject({ message: expect.stringContaining(':2'),
      repair: { fragment: 'content: ' + value, scope: 'uncertain' } });
    expect(result.stderr).not.toContain('private');
  });

  it('isolates a mismatched collection inside a Record entry', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - {identity: example, nature: normative, content: private, decision: [pending}\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stderr)).toMatchObject({ message: expect.stringContaining(':2'),
      repair: { fragment: 'decision: [pending', scope: 'uncertain' } });
    expect(result.stderr).not.toContain('private');
  });

  it('points to the second YAML document inside the Record payload', async () => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const offset = original.indexOf('<!--', original.indexOf('schemaVersion:'));
    const prefix = original.slice(0, offset);
    const line = prefix.split('\n').length;
    await fs.writeFile(file, prefix + '---\n# personal\ncontext: private\n' + original.slice(offset));
    const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(result.stderr)).toMatchObject({ message: expect.stringContaining(':' + line + ':'), repair: { fragment: '---' } });
    expect(result.stderr).not.toMatch(/private|personal/);
  });

  it.each(['entity:', 'schemaVersion:', 'modelState:'])('retains invalid indentation before %s in a Record', async field => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const original = await fs.readFile(file, 'utf8');
    const line = original.slice(0, original.indexOf(field)).split('\n').length;
    await fs.writeFile(file, original.replace(field, '\t' + field));
    const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(result.stderr)).toMatchObject({ message: expect.stringContaining(':' + line + ':'), repair: { fragment: '\t' } });
  });

  it('locates the repeated YAML key in Record input and metadata', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    await fs.writeFile(file, 'entries:\n  - decision: accepted\n    decision: private\n');
    const result = await runCLI(['record', 'create', 'other.md', '--from', file, '--json'], { cwd: root });
    expect(JSON.parse(result.stderr)).toMatchObject({ message: expect.stringContaining(':3'), repair: { fragment: 'decision' } });
    const record = path.join(root, '.xirang/records/design.md');
    await fs.writeFile(record, (await fs.readFile(record, 'utf8')).replace('entity:', 'entity: private\nentity:'));
    const read = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
    expect(JSON.parse(read.stderr).repair.fragment).toBe('entity');
    expect(read.stderr + result.stderr).not.toContain('private');
  });

  it.each(['\n', '\r\n', '\r'])('reports a missing Record closing delimiter without guessing the payload boundary (%j)', eol => {
    const header = recordTemplate('document').split('\n').slice(0, 3);
    const body = ['context: change', 'entries:', '  - identity: sample', '    content: private'];
    for (const parse of [parseDesignRecord, parseRecordRouting]) {
      for (const ending of ['', eol]) {
        const bytes = Buffer.from([...header, ...body].join(eol) + ending);
        let failure;
        try { parse(bytes, 'sample.md'); } catch (error) { failure = error; }
        expect(failure).toMatchObject({ message: 'sample.md: Frontmatter is missing its closing delimiter',
          repair: { agentPrompt: expect.stringContaining('xirang record repair'), template: recordTemplate('document') } });
        expect(failure).not.toHaveProperty('repair.fragment');
      }
      const known = Buffer.from([...header, 'schemaVersion: 4 # private', ...body].join(eol));
      expect(() => parse(known, 'sample.md')).toThrow(expect.objectContaining({
        message: expect.stringContaining('sample.md:4'), repair: expect.objectContaining({ fragment: 'schemaVersion: 4' }),
      }));
    }
  });

  it.each([[0, '--- '], [0, '--- # private'], [3, '--- # private'], [3, '---oops # private']] as const)(
    'retains only the damaged Record delimiter at index %i for %j', (index, marker) => {
      const lines = recordTemplate('document').split('\n');
      expect(lines[index]).toBe('---');
      lines[index] = marker;
      const bytes = Buffer.from(lines.join('\r\n'));
      for (const parse of [parseDesignRecord, parseRecordRouting]) {
        expect(() => parse(bytes, 'sample.md')).toThrow(expect.objectContaining({
          message: expect.stringContaining('sample.md:' + (index + 1) + ':'),
          repair: expect.objectContaining({ fragment: marker.split(' ')[0], agentPrompt: expect.stringContaining('record repair') }),
        }));
      }
    },
  );

  it.each(['elements', 'elementKinds', 'relationshipKinds', 'relationships'])(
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
        expect.soft(JSON.parse(result.stderr)).toMatchObject({ code: 'INVALID_PATCH', repair: { fragment } });
        expect(await fs.readFile(record)).toEqual(before);
      }
    },
  );

  it('reports actual create and patch source lines without treating missing patch targets as syntax', async () => {
    await create();
    const file = path.join(root, 'input.yaml');
    const line = '      decision: invalid';
    await fs.writeFile(file, `entries:\n  upsert:\n    - identity: B\n      nature: normative\n${line}\n      content: new\n`);
    const invoke = (op: string) => runCLI(['record', op, 'design.md', '--from', file, '--json'], { cwd: root });
    const update = JSON.parse((await invoke('update')).stderr);
    expect(update.repair.fragment).toBe('decision: invalid');
    await fs.writeFile(file, 'entries:\n  remove: [unknown]\n');
    expect(JSON.parse((await invoke('update')).stderr)).not.toHaveProperty('repair');
    for (const [source, fragment] of [
      ['context: build\nentries: [{content: private}]', 'context: build'],
      ['entries: [{content: private}]', 'entries: ['],
      ['entries: # private\n  - content: secret', 'entries:'],
      ['schemaVersion: 4\nrelatedIdentities: [a]\nentries: [{content: private}]', 'schemaVersion: 4'],
    ]) {
      await fs.writeFile(file, source);
      const missing = await invoke('create');
      expect(JSON.parse(missing.stderr)).toMatchObject({
        message: expect.stringContaining('root mapping, lines 1–' + source.split('\n').length),
        repair: { scope: 'uncertain', fragment },
      });
      expect(missing.stderr).not.toMatch(/private|secret/);
    }
    await fs.writeFile(file, 'schemaVersion: 4\ncontext: build\nentries:\n  - identity: A\n    nature: normative\n    content: keep # private');
    const missingDecision = await invoke('create');
    expect(JSON.parse(missingDecision.stderr).repair).toMatchObject({ scope: 'uncertain', fragment: expect.stringContaining('content: keep') });
    expect(missingDecision.stderr).not.toContain('private');
    await fs.writeFile(file, 'schemaVersion: 4\ncontext: change\nentries: [\n');
    const createError = JSON.parse((await invoke('create')).stderr);
    expect(createError.repair.fragment).toBe('entries: [');
    await fs.writeFile(file, 'entries: {one: # private-note\n');
    const brokenMap = await invoke('create');
    expect(JSON.parse(brokenMap.stderr).repair).toMatchObject({ fragment: 'entries: {one:', scope: 'uncertain' });
    expect(brokenMap.stderr).not.toContain('private-note');
    await fs.writeFile(file, 'schemaVersion: 4\ncontext: change\nstructure:\n  elements: [{identity: foo, kind: unknown}]\n');
    const missingKind = JSON.parse((await invoke('create')).stderr);
    expect(missingKind.code).toBe('INVALID_STRUCTURE');
    expect(missingKind).not.toHaveProperty('repair');
  });

  it.each(['\n', '\r\n', '\r'])('isolates Record fields in inline mappings and metadata with %j', async eol => {
    await create();
    const file = path.join(root, '.xirang/records/design.md');
    const valid = await fs.readFile(file, 'utf8');
    for (const [original, field] of [['entity: confirmed-design-record', 'entity: invalid'], ['objects: {}', 'objects: []']]) {
      await fs.writeFile(file, valid.replace(original, field + ' # private').replaceAll('\n', eol));
      const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
      expect(JSON.parse(result.stderr).repair.fragment).toBe(field);
      expect(result.stderr).not.toContain('private');
    }
    for (const decision of ['decision:\n      - bad # private', '']) {
      const damaged = valid.replace('decision: accepted', decision);
      await fs.writeFile(file, damaged.replaceAll('\n', eol));
      const result = await runCLI(['record', 'show', 'design.md', '--json'], { cwd: root });
      const { repair } = JSON.parse(result.stderr);
      expect(repair.fragment).toContain(decision ? 'decision:' : 'identity: A');
      expect(result.stderr).not.toContain('private');
    }
    const source = 'entries: {upsert: [{identity: A, nature: normative, decision: invalid, content: original}, {identity: B, content: private}]}';
    await fs.writeFile(file, valid);
    const patch = path.join(root, 'patch.yaml');
    await fs.writeFile(patch, source + eol);
    const result = await runCLI(['record', 'update', 'design.md', '--from', patch, '--json'], { cwd: root });
    expect(JSON.parse(result.stderr).repair.fragment).toBe('decision: invalid');
    expect(result.stderr).not.toContain('private');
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
    expect(JSON.parse(read.stdout)).toEqual({ filename: 'design.md', source: bytes.toString('base64'), encoding: 'base64', digest });
    const submit = () => repair('--from', candidate, '--digest', digest);
    expect(JSON.parse((await submit()).stderr).code).toBe('UNVERIFIABLE_RECORD');
    expect(await fs.readFile(file)).toEqual(bytes);
    await fs.appendFile(file, 'changed');
    expect(JSON.parse((await submit()).stderr).code).toBe('RECORD_SOURCE_CHANGED');
  });

  it('repairs complete bound Markdown without refreshing drift or accepting changes to the design', async () => {
    await writeProjectModel(root, minimalModel());
    await fs.mkdir(path.join(root, '.xirang/changes/example'), { recursive: true });
    const payload = await input('design.yaml', {
      schemaVersion: 4, context: 'change', relatedIdentities: ['root'],
      entries: ['accepted', 'pending', 'excluded'].map(decision => ({ identity: decision, decision, nature: 'normative', content: 'keep' })),
      structure: { elements: [{ identity: 'root', kind: 'project', title: 'Project' }] },
    });
    const run = (...args: string[]) => runCLI(['record', ...args, '--json'], { cwd: root });
    const name = 'design.md';
    const file = path.join(root, '.xirang/records', name);
    expect((await run('create', name, '--from', payload)).exitCode).toBe(0);
    expect((await run('bind', name, '--change', 'example')).exitCode).toBe(0);
    const valid = await fs.readFile(file, 'utf8');
    const oldModel = await run('status', name);
    expect(JSON.parse(oldModel.stdout).drift).toBe('fresh');
    await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'), elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'Updated' }));
    const drift = await run('status', name);
    expect(JSON.parse(drift.stdout).drift).toBe('relevant-drift');
    const broken = valid.replace('schemaVersion: 4', 'schemaVersion: old').replaceAll('\n', '\r\n');
    await fs.writeFile(file, broken);
    const { source, digest } = JSON.parse((await run('repair', name)).stdout);
    expect(source).toBe(broken);
    const submit = async (candidate: string) => {
      const candidateFile = path.join(root, 'candidate.md');
      await fs.writeFile(candidateFile, candidate);
      return run('repair', name, '--digest', digest, '--from', candidateFile);
    };
    expect(JSON.parse((await submit('entries: []')).stderr).repair.fragment).toBe('entries: []');
    expect(JSON.parse((await submit(valid.replace('kind: project', 'kind: missing'))).stderr).code).toBe('INVALID_STRUCTURE');
    for (const [field, replacement] of [
      ['change: example\n', ''], ['decision: pending', 'decision: accepted'], ['decision: excluded', 'decision: pending'],
      ['content: keep', 'content: lost'], ['title: Project', 'title: Different'],
      [parseDesignRecord(valid).metadata.semanticModelFingerprint, 'f'.repeat(64)], ['Project root definition.', 'Altered history.'],
    ]) {
      const candidate = valid.replace(field, replacement);
      expect(candidate).not.toBe(valid);
      const rejected = await submit(candidate);
      expect(rejected).toMatchObject({ exitCode: 1, stdout: '' });
      expect(JSON.parse(rejected.stderr).code).toBe('RECORD_REPAIR_CONFLICT');
      expect(await fs.readFile(file, 'utf8')).toBe(broken);
    }
    expect(await submit(valid)).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    expect(await fs.readFile(file, 'utf8')).toBe(valid);
    expect((await run('status', name)).stdout).toBe(drift.stdout);
    expect(JSON.parse((await run('list')).stdout).records).toEqual([{ filename: name, context: 'change', change: 'example' }]);
    expect(await run('repair', name)).toMatchObject({ exitCode: 1, stdout: '' });
  });
});

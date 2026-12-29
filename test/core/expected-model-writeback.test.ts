import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { WritebackError, writebackExpectedModel } from '../../src/core/expected-model-writeback.js';
import { compileChangeDelta } from '../../src/core/change-compiler.js';
import { renderDecisionRecord } from '../../src/core/record/document.js';
import { splitFrontmatter } from '../../src/core/model/frontmatter.js';
import { serializeSemanticModel, serializeElementUnit } from '../../src/core/model/serializer.js';
import { runCLI } from '../helpers/run-cli.js';
import { deltaElementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';
import type { ModelElement } from '../../src/core/model/types.js';

const section = (name: string, body: string) => ({ name, body });

describe('Expected Model text writeback', () => {
  let root: string;
  let source: string;
  let original: string;
  const relative = path.join('elements', 'custom-name.md');
  const sourceId = path.posix.join('elements', 'custom-name.md');
  const ignoredFields = (...names: string[]) => names.map(name => ({ scope: 'field', name, reason: expect.any(String) }));
  const item = { identity: 'item', sections:
    '## Contract\n\n### Section: Existing\n\nItem SHALL keep old text.\n\n### Section: Context\n\nItem SHALL keep context.' };
  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-writeback-'));
    await writeProjectModel(root, minimalModel({ elements: [item] }));
    original = deltaElementUnit({ identity: 'item', sections: '## MODIFIED Sections\n\n### Section: Existing\n\nItem SHALL have planned text.' });
    const directory = await writeChangeDelta(root, 'demo', {
      'elements/custom-name.md': original,
      'elements/other.md': deltaElementUnit({ identity: 'other', definition: 'Other definition.' }, 'ADDED'),
    });
    await fs.writeFile(path.join(directory, 'proposal.md'), '# Change: Demo\n');
    source = path.join(directory, relative);
  });
  afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

  async function expected(): Promise<ModelElement> {
    const result = await compileChangeDelta(root, 'demo');
    expect(result.compiled.valid).toBe(true);
    return structuredClone(result.compiled.target!.elements.find(item => item.declaration.identity === 'item')!);
  }

  it('distinguishes an invalid Change name, an unknown Change and an invalid active Change', async () => {
    await expect(writebackExpectedModel(root, 'BAD NAME', relative, original)).rejects.toMatchObject({ code: 'CHANGE_NAME_INVALID' });
    await expect(writebackExpectedModel(root, 'absent', relative, original)).rejects.toMatchObject({ code: 'CHANGE_UNKNOWN' });
    await fs.writeFile(source, original.replace('### Section: Existing', '### Section: Missing'));
    await expect(writebackExpectedModel(root, 'demo', relative, original)).rejects.toMatchObject({
      code: 'CHANGE_INVALID', diagnostics: expect.arrayContaining([expect.objectContaining({ code: 'DELTA_MODIFIED_TARGET_MISSING' })]),
    });
  });

  it('rejects custom metadata in the selected Delta without replacing it', async () => {
    const invalid = original.replace('identity: item', 'identity: item\nowner: [draft, author]');
    await fs.writeFile(source, invalid);
    await expect(writebackExpectedModel(root, 'demo', relative, original)).rejects.toMatchObject({
      code: 'CHANGE_INVALID', diagnostics: expect.arrayContaining([expect.objectContaining({ code: 'DELTA_FIELD_UNSUPPORTED' })]),
    });
    expect(await fs.readFile(source, 'utf8')).toBe(invalid);
  });

  it('saves Definition, tags, note and Section edits together and preserves other sources and the current Semantic Model', async () => {
    await fs.writeFile(path.join(path.dirname(source), '..', 'tasks.md'), [
      '## Goals', '', '- [ ] G1: Adjust the visible plan',
      '  - Contract: `item` / Section "Existing"',
      '  - Contract: `item` / Section "Context"',
      '  - Verify: The expected text keeps both rules.', '',
    ].join('\r\n'));
    const current = await fs.readFile(path.join(root, '.xirang', 'model', 'elements', 'item.md'), 'utf8');
    const otherPath = path.join(path.dirname(source), 'other.md');
    const other = await fs.readFile(otherPath, 'utf8');
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    target.declaration.tags = ['Reviewed', 'Release'];
    target.declaration.note = 'First line.  \nSecond line. ';
    target.declaration.identity = 'ignored-identity';
    target.declaration.parent = 'missing-parent';
    target.sections[1].body = 'Item SHALL adjust previously unchanged context.';
    const input = serializeElementUnit(target).replace('identity: ignored-identity', 'entity: relationship-kind\nidentity: ignored-identity');
    const result = await writebackExpectedModel(root, 'demo', relative, input);
    expect(result).toEqual({ source: sourceId, changed: true, ignored: ignoredFields('entity', 'identity', 'parent') });
    const actual = await expected();
    expect(actual.declaration).toMatchObject({ identity: 'item', parent: 'root', definition: 'Adjusted definition.',
      tags: target.declaration.tags, note: target.declaration.note });
    expect(actual.sections[1].body).toBe(target.sections[1].body);
    expect((await compileChangeDelta(root, 'demo')).delta.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ entity: 'element-declaration', identity: 'item', operation: 'MODIFIED',
        target: { identity: 'item', definition: 'Adjusted definition.', tags: target.declaration.tags, note: target.declaration.note } }),
      expect.objectContaining({ identity: 'item#Existing', operation: 'MODIFIED' }),
      expect.objectContaining({ identity: 'item#Context', operation: 'MODIFIED' }),
    ]));
    expect(await fs.readFile(otherPath, 'utf8')).toBe(other);
    expect(await fs.readFile(path.join(root, '.xirang', 'model', 'elements', 'item.md'), 'utf8')).toBe(current);
  });

  it('distinguishes deleting current metadata from replacing tags with an empty set', async () => {
    const baseline = path.join(root, '.xirang', 'model', 'elements', 'item.md');
    const authored = (await fs.readFile(baseline, 'utf8')).replace('\n---\n', '\ntags: [Current]\nnote: Current note.\n---\n');
    await fs.writeFile(baseline, authored);
    const target = await expected();
    target.declaration.tags = [];
    delete target.declaration.note;
    const write = () => writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    await expect(write()).resolves.toMatchObject({ changed: true });
    const header = async () => splitFrontmatter(await fs.readFile(source, 'utf8'));
    expect(await header()).toMatchObject({ ok: true, data: { identity: 'item', operation: 'MODIFIED', tags: [], note: null } });
    expect((await expected()).declaration).toHaveProperty('tags', []);
    expect((await expected()).declaration).not.toHaveProperty('note');

    delete target.declaration.tags;
    await expect(write()).resolves.toMatchObject({ changed: true });
    expect(await header()).toMatchObject({ ok: true, data: { identity: 'item', operation: 'MODIFIED', tags: null, note: null } });
    expect((await expected()).declaration).not.toHaveProperty('tags');
    expect(await fs.readFile(baseline, 'utf8')).toBe(authored);
  });

  it('keeps equivalent tags unchanged and drops additions when a stale complete edit removes them', async () => {
    const stale = await expected();
    const target = structuredClone(stale);
    target.declaration.tags = ['Reviewed', 'Release'];
    target.declaration.note = 'New note.';
    const write = (value: ModelElement) => writebackExpectedModel(root, 'demo', relative, serializeElementUnit(value));
    await expect(write(target)).resolves.toMatchObject({ changed: true });
    const saved = await fs.readFile(source, 'utf8');
    target.declaration.tags = ['release', 'REVIEWED'];
    await expect(write(target)).resolves.toMatchObject({ changed: false });
    expect(await fs.readFile(source, 'utf8')).toBe(saved);
    target.sections[1].body = 'Updated Section.';
    await expect(write(target)).resolves.toMatchObject({ changed: true });
    expect((await expected()).declaration.tags).toEqual(['Reviewed', 'Release']);

    await expect(write(stale)).resolves.toMatchObject({ changed: true });
    expect(await expected()).toEqual(stale);
    expect(splitFrontmatter(await fs.readFile(source, 'utf8'))).toMatchObject({ ok: true, data: { identity: 'item' } });
    expect((await compileChangeDelta(root, 'demo')).delta.entries).not.toContainEqual(
      expect.objectContaining({ identity: 'item', entity: 'element-declaration' }));
  });

  async function rejected(input: Buffer | string, code: string) {
    const error = await writebackExpectedModel(root, 'demo', relative, input).catch(error => error);
    expect(error).toBeInstanceOf(WritebackError);
    expect(error.code).toBe(code);
    expect(await fs.readFile(source)).toEqual(Buffer.from(original));
    return error.diagnostics;
  }

  function pipe(input: Buffer | string, status: number) {
    const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const result = spawnSync(process.execPath, [cli, 'delta', 'writeback', 'demo', '--source', relative, '--json'],
      { cwd: root, input, encoding: 'utf8', timeout: 10_000 });
    expect(result).toMatchObject({ status, stderr: '' });
    const response = JSON.parse(result.stdout);
    expect(response.success).toBe(status === 0);
    return response;
  }

  it('locates invalid references in the submitted Definition and Section, not the generated Delta', async () => {
    const submitted = [
      '---', 'identity: item', 'parent: root', '', '# First comment', '# Second comment',
      'definition: See [missing](element:ghost).', '---', '## Contract', '',
      '### Section: Existing', '', 'See [missing](element:ghost).',
    ].join('\n');
    const diagnostics = await rejected(submitted, 'WRITEBACK_TARGET_INVALID');
    expect(diagnostics).toMatchObject([7, 11].map(line => ({ code: 'ELEMENT_REFERENCE_UNKNOWN', path: 'stdin', line })));
    for (const issue of diagnostics) expect(issue).not.toHaveProperty('repair');
  });

  it('pipes the review projection through the CLI and rejects invalid bytes without replacing the saved result', async () => {
    const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const review = spawnSync(process.execPath, [cli, 'show', 'demo', '--editor', '--json'],
      { cwd: root, encoding: 'utf8', timeout: 15000 });
    expect(review).toMatchObject({ status: 0, stderr: '' });
    const projection = JSON.parse(review.stdout).data.sources.find((item: { after?: string }) => item.after?.includes('planned text'));
    const text = projection.after.replace('planned text', 'saved \uFFFD text');
    expect(pipe(text, 0)).toEqual({ success: true, data: { change: 'demo', source: sourceId, changed: true, ignored: [] } });
    expect((await expected()).sections[0].body).toContain('saved \uFFFD text');
    const saved = await fs.readFile(source);
    const invalid = Buffer.from(text);
    const offset = invalid.indexOf('\uFFFD');
    expect(offset).toBeGreaterThan(0);
    invalid[offset] = 255;
    expect(pipe(invalid, 1).diagnostics).toMatchObject([{ code: 'INPUT_INVALID' }, { scope: { file: 'stdin' }, code: 'UNIT_ENCODING_INVALID' }]);
    expect(await fs.readFile(source)).toEqual(saved);
    const target = text.replace('Item SHALL keep context.', '<!-- Not written yet. -->');
    expect(pipe(target, 1).diagnostics).toMatchObject([{ code: 'WRITEBACK_TARGET_INVALID' }, { code: 'SECTION_EMPTY', scope: { file: 'stdin' } }]);
    expect(await fs.readFile(source)).toEqual(saved);
  });

  it.each([
    ['definition: ', 'element-declaration'], ['Item SHALL ', 'relationship-kind'], ['identity: ', 'element-declaration'],
  ])('rejects malformed stdin bytes after %s with submitted entity %s', async (prefix, entity) => {
    const text = serializeElementUnit(await expected()).replace('identity: item', `entity: ${entity}\nidentity: item`);
    const offset = text.indexOf(prefix) + prefix.length;
    expect(offset).toBeGreaterThan(prefix.length);
    const input = Buffer.concat([Buffer.from(text.slice(0, offset)), Buffer.from([255]), Buffer.from(text.slice(offset))]);
    const diagnostics = await rejected(input, 'INPUT_INVALID');
    const lines = input.toString('latin1').split('\n');
    const index = lines.findIndex(line => line.includes('\xff'));
    expect(diagnostics).toMatchObject([{ code: 'UNIT_ENCODING_INVALID',
      path: 'stdin', line: index + 1, repair: {
        templatePath: expect.stringMatching(/model-element-declaration\.md$/) },
    }]);
  });

  it.each([
    ['definition: [bad', 5, 'element-declaration'], ['definition: 21', 4, 'element-declaration'], ['### Section:', 7, 'element-declaration'],
    ['definition: [bad', 5, 'relationship-kind'], ['definition: 21', 4, 'relationship-kind'], ['### Section:', 7, 'relationship-kind'],
  ] as const)('identifies the stdin repair template for %s at line %i with %s', async (fragment, line, entity) => {
    const text = ['---', 'entity: ' + entity, 'identity: item', line <= 5 ? fragment : 'definition: valid',
      '---', '## Contract', line === 7 ? fragment : '### Section: Existing', 'Item SHALL keep text.', ''].join('\n');
    const diagnostics = await rejected(text, 'INPUT_INVALID');
    expect(diagnostics).toContainEqual(expect.objectContaining({ path: 'stdin', line, repair: expect.objectContaining({
      templatePath: expect.stringMatching(/model-element-declaration\.md$/),
    }) }));
  });

  it('accepts an explicitly encoded replacement character in a definition', async () => {
    const target = await expected();
    target.declaration.definition = 'Literal \uFFFD character.';
    await expect(writebackExpectedModel(root, 'demo', relative, Buffer.from(serializeElementUnit(target))))
      .resolves.toEqual({ source: sourceId, changed: true, ignored: [] });
    expect((await expected()).declaration.definition).toBe(target.declaration.definition);
  });

  it('reports an unrecognized input tag without rewriting unchanged semantics', async () => {
    const text = serializeElementUnit(await expected()).replace('definition: ', 'definition: !vendor ');
    const response = pipe(text.replace('identity: item', 'identity: ignored'), 0);
    expect(response.data).toEqual({ change: 'demo', source: sourceId, changed: false, ignored: ignoredFields('identity') });
    expect(response.diagnostics[0]).toMatchObject({ code: 'TAG_RESOLVE_FAILED' });
    expect(await fs.readFile(source, 'utf8')).toBe(original);
  });

  it('is quiet in text mode except for each ignored edit', async () => {
    const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const text = serializeElementUnit(await expected());
    const write = (input: string) => spawnSync(process.execPath, [cli, 'delta', 'writeback', 'demo', '--source', relative],
      { cwd: root, input, encoding: 'utf8', timeout: 10_000 });
    expect(write(text)).toMatchObject({ status: 0, stdout: '', stderr: '' });
    const ignored = write(text.replace('identity: item', 'identity: ignored').replace('parent: root', 'parent: ignored'));
    expect(ignored).toMatchObject({ status: 0, stderr: '' });
    expect(ignored.stdout.trim().split('\n')).toEqual([
      expect.stringMatching(/^Ignored field `identity`: .+/), expect.stringMatching(/^Ignored field `parent`: .+/),
    ]);
    expect(await fs.readFile(source, 'utf8')).toBe(original);
  });

  it('saves an Expected Model edit even though the Change has a coverage warning', async () => {
    await fs.writeFile(path.join(path.dirname(source), '..', 'tasks.md'), [
      '## Goals', '', '- [ ] G1: Verify a separate rule',
      '  - Contract: `item` / Section "Context"',
      '  - Contract: `other` / Section "Default"',
      '  - Verify: The context rule remains observable.', '',
    ].join('\n'));
    const validation = await runCLI(['check', 'demo', '--json'], { cwd: root });
    expect(validation.exitCode).toBe(0);
    expect(JSON.parse(validation.stdout).diagnostics).toEqual([
      expect.objectContaining({ level: 'warning', scope: expect.objectContaining({ file: 'tasks.md' }), identity: 'item#Existing' }),
    ]);
    const target = await expected();
    target.sections[0].body = 'Item SHALL use revised text.';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target)))
      .resolves.toMatchObject({ changed: true });
    expect((await expected()).sections[0].body).toBe('Item SHALL use revised text.');
  });

  it('rejects a supported definition edit that violates a bound Record without replacing the source', async () => {
    const target = await expected();
    const directory = path.join(root, '.xirang', 'records');
    await fs.mkdir(directory, { recursive: true });
    await fs.writeFile(path.join(directory, 'demo.md'), renderDecisionRecord({
      metadata: { entity: 'decision-record', semanticModelFingerprint: 'f'.repeat(64), change: 'demo' },
      payload: { schemaVersion: 6, context: 'change', entries: [], structure: {
        elements: [{ identity: 'item', definition: target.declaration.definition }],
        relationshipKinds: [], relationships: [],
      } },
    }));
    const validation = await runCLI(['check', 'demo', '--json'], { cwd: root });
    expect(validation.exitCode).toBe(0);
    expect(JSON.parse(validation.stdout).data.checks.records).toBe('ok');
    target.declaration.definition = 'Unauthorised definition.';
    const issues = await rejected(serializeElementUnit(target), 'WRITEBACK_TARGET_INVALID');
    expect(issues).toContainEqual(expect.objectContaining({ code: 'RECORD_STRUCTURE_MISMATCH',
      path: path.posix.join('.xirang', 'records', 'demo.md'),
    }));
  });

  const contractErrors = [
    ['SECTION_EMPTY', '<!-- Missing text. -->', '### Section: Context'],
    ['SECTION_EMPTY', '', '### Section: Context'],
  ].flatMap(([code, body, fragment]) => ['element-declaration', 'element-kind'].map(entity => ({ code, body, fragment, entity })));

  it.each(contractErrors)('locates $code alongside tasks.md with $entity', async ({ code, body, fragment, entity }) => {
    const target = await expected();
    const marker = '### Section: Context';
    const header = serializeElementUnit(target).split(marker)[0];
    const submitted = entity === 'element-declaration' ? header : header
      .replace('identity: item', 'entity: element-kind\ncontractFormat: business-specification\nidentity: ignored');
    const input = (submitted + marker + '\n' + body + '\n').replaceAll('\n', '\r\n');
    const line = input.slice(0, input.lastIndexOf(fragment)).split('\n').length;
    const legacy = '- [ ] [code_fix] Fix this';
    const tasks = ['## Goals', '- [x] G1: Existing', '  - Contract: `item` / Section "Existing"',
      '  - Verify: Keep it.', '## Required Corrections', legacy].join('\n');
    await fs.writeFile(path.join(path.dirname(path.dirname(source)), 'tasks.md'), tasks);
    const diagnostics = await rejected(input, 'WRITEBACK_TARGET_INVALID');
    const issue = diagnostics.find((item: { code: string }) => item.code === code);
    expect.soft(issue).toMatchObject({ path: 'stdin', line, repair: {
      templatePath: expect.stringMatching(/model-element-declaration\.md$/) } });
    expect.soft(issue).not.toHaveProperty('source', 'delta');
    const task = diagnostics.find((item: { code: string }) => item.code === 'CORRECTION_MALFORMED');
    expect(task).toMatchObject({ path: 'tasks.md', line: 6, repair: { templatePath: expect.stringContaining('tasks.md') } });
  });

  it.each(['G1', 'R1'])('allows removing a planned Section only after the reference in %s becomes historical', async id => {
    const dir = path.dirname(path.dirname(source));
    const target = await expected();
    target.sections.push(section('Withdrawn', 'Item SHALL export the data.'));
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    const before = await fs.readFile(source);
    target.sections.pop();
    const write = () => writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    const tasks = path.join(dir, 'tasks.md');
    const declaration = id === 'G1' ? '## Goals' : '## Goals: none\n## Required Corrections';
    const task = [declaration, `- [ ] ${id}: Export`, '  - Design: Preserve format',
      '  - Contract: `item` / Section "Withdrawn"', '  - Verify: Export data.'].join('\n');
    for (const live of [task, task.replace('[ ]', '[x]')]) {
      await fs.writeFile(tasks, live);
      await expect(write()).rejects.toMatchObject({ code: 'WRITEBACK_TARGET_INVALID', diagnostics: expect.arrayContaining([
        expect.objectContaining({ path: 'tasks.md', identity: 'item#Withdrawn' }),
      ]) });
      expect(await fs.readFile(source)).toEqual(before);
    }
    const historical = task.replace('[ ]', '[-]') + '\n  - Skip: Withdrawn.\n';
    await fs.writeFile(tasks, historical);
    await expect(write()).resolves.toMatchObject({ changed: true });
    expect(await fs.readFile(tasks, 'utf8')).toBe(historical);
    expect((await expected()).sections).toEqual(target.sections);
  });

  it('rejects a present empty task plan without writing the Delta', async () => {
    await fs.writeFile(path.join(path.dirname(path.dirname(source)), 'tasks.md'), '');
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target)))
      .rejects.toMatchObject({ code: 'WRITEBACK_TARGET_INVALID', diagnostics: expect.arrayContaining([
        expect.objectContaining({ code: 'TASKS_FORMAT_UNSUPPORTED', path: 'tasks.md' }),
      ]) });
    await expect(fs.readFile(source, 'utf8')).resolves.toBe(original);
  });

  it('derives Section removal, rename, addition and partial text deletion against the current Semantic Model', async () => {
    const target = await expected();
    target.sections = [section('Renamed', 'Item SHALL have planned text.'), section('New', 'Item SHALL add behavior.')];
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    let result = await compileChangeDelta(root, 'demo');
    expect(result.delta.entries.filter(entry => entry.entity === 'section' && entry.identity.startsWith('item#')).map(({ identity, operation }) => ({ identity, operation }))).toEqual([
      { identity: 'item#Renamed', operation: 'ADDED' }, { identity: 'item#New', operation: 'ADDED' },
      { identity: 'item#Existing', operation: 'REMOVED' }, { identity: 'item#Context', operation: 'REMOVED' },
    ]);
    const next = await expected();
    next.sections[0].body = 'Item SHALL have text.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(next));
    result = await compileChangeDelta(root, 'demo');
    expect(result.delta.entries.find(entry => entry.identity === 'item#Renamed')).toMatchObject({ operation: 'ADDED', target: next.sections[0] });
    next.sections = [section('Existing', 'Item SHALL keep text.'), section('Context', 'Item SHALL keep context.')];
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(next));
    expect((await compileChangeDelta(root, 'demo')).delta.entries.filter(entry => entry.entity === 'section' && entry.identity.startsWith('item#')))
      .toEqual([expect.objectContaining({ identity: 'item#Existing', operation: 'MODIFIED' })]);
  });

  it('drops cancelled new Sections and no-op Entries while retaining the source for further edits', async () => {
    const target = await expected();
    target.sections.push(section('Temporary', 'Item SHALL add a draft.'));
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    target.sections.pop();
    target.sections[0].body = 'Item SHALL keep old text.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    const result = await compileChangeDelta(root, 'demo');
    expect(result.delta.entries.filter(entry => entry.identity.startsWith('item'))).toEqual([]);
    expect(result.sources.some(item => item.path === 'elements/custom-name.md')).toBe(true);
  });

  it('preserves added Declaration operation and cancels a newly added Section without a REMOVED entry', async () => {
    const result = await compileChangeDelta(root, 'demo');
    const target = structuredClone(result.compiled.target!.elements.find(item => item.declaration.identity === 'other')!);
    target.declaration.definition = 'Adjusted new element.';
    const required = target.sections[0];
    target.sections.push(section('New', 'Other SHALL work.'));
    await writebackExpectedModel(root, 'demo', path.join('elements', 'other.md'), serializeElementUnit(target));
    target.sections.pop();
    await writebackExpectedModel(root, 'demo', path.join('elements', 'other.md'), serializeElementUnit(target));
    expect((await compileChangeDelta(root, 'demo')).delta.entries.filter(entry => entry.identity.startsWith('other')))
      .toEqual([expect.objectContaining({ entity: 'element-declaration', operation: 'ADDED', target: target.declaration }),
        expect.objectContaining({ entity: 'section', operation: 'ADDED', target: required })]);
  });

  it('last successful save replaces supported text and unsupported-only save leaves bytes unchanged', async () => {
    const first = await expected();
    const second = structuredClone(first);
    first.declaration.definition = 'First saved text.';
    second.declaration.definition = 'Last saved text.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(first));
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(second));
    expect((await expected()).declaration.definition).toBe('Last saved text.');
    const before = await fs.readFile(source, 'utf8');
    second.declaration.parent = 'other';
    const unsupported = serializeElementUnit(second).replace('parent: other', 'parent: other\nowner: draft');
    expect(await writebackExpectedModel(root, 'demo', relative, unsupported))
      .toEqual({ source: sourceId, changed: false, ignored: ignoredFields('parent', 'owner') });
    expect(await fs.readFile(source, 'utf8')).toBe(before);
  });

  it.each(['tags: [Release, release]', 'note: [not, a, string]'])('rejects invalid submitted metadata %s without changing the Delta', async field => {
    const input = serializeElementUnit(await expected()).replace('\n---\n', `\n${field}\n---\n`);
    await rejected(input, 'INPUT_INVALID');
  });

  it('rejects malformed or invalid supported text without changing the Delta', async () => {
    await expect(writebackExpectedModel(root, 'demo', relative, 'malformed')).rejects.toMatchObject({ code: 'INPUT_INVALID' });
    const target = await expected();
    target.declaration.definition = '';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target))).rejects.toMatchObject({ code: 'INPUT_INVALID' });
    target.declaration.definition = 'Valid definition.';
    target.sections[0].body = '<!-- Not written yet. -->';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target))).rejects.toMatchObject({ code: 'WRITEBACK_TARGET_INVALID' });
    expect(await fs.readFile(source, 'utf8')).toBe(original);
  });

  it.each(['Item keeps the context.', '```sh\nitem --context\n```', '<div>Item keeps the context.</div>'])('accepts Section content without a normative keyword (%j)', async body => {
    const target = await expected();
    target.sections[0].body = body;
    expect(await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target))).toEqual({ source: sourceId, changed: true, ignored: [] });
    expect((await expected()).sections[0].body).toBe(body);
  });

  it.each(['```', '~~~~'])('preserves complete fenced Markdown examples through %s writeback and recompilation', async fence => {
    const target = await expected();
    target.sections[0].body = `Item SHALL preserve Markdown examples.\n\n${fence}markdown\n## Example heading\n### Section: Example section\n#### Example case\nExample content\n${fence}\n\n#### Actual case\n\n**WHEN** saved **THEN** complete.\n\n${fence}markdown\n## ADDED Sections\n### Section: Example\n${fence}\n\nText after the fence.`;
    const result = await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect(result).toEqual({ source: sourceId, changed: true, ignored: [] });
    expect((await expected()).sections).toEqual(target.sections);
  });

  it('does not reorder split additions when a Declaration edit appears or disappears', async () => {
    const add = (name: string) => deltaElementUnit({ identity: 'item', sections: `## ADDED Sections\n\n### Section: ${name}\n\nRule.` });
    await fs.writeFile(source, add('C'));
    await fs.writeFile(path.join(path.dirname(source), 'second.md'), add('B'));
    const target = await expected();
    expect(target.sections.map(item => item.name)).toEqual(['Existing', 'Context', 'B', 'C']);
    const originalDefinition = target.declaration.definition;
    for (const definition of ['Changed.', originalDefinition]) {
      target.declaration.definition = definition;
      await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
      expect(await expected()).toEqual(target);
    }
  });

  it.each(['reorder', 'insert'])('rejects an unrepresentable Section order (%s) before replacing the source', async edit => {
    const target = await expected();
    if (edit === 'reorder') target.sections.reverse();
    else target.sections.unshift(section('First', 'New rule.'));
    const issues = await rejected(serializeElementUnit(target), 'WRITEBACK_TARGET_INVALID');
    expect(issues).toMatchObject([{ code: 'DELTA_ROUNDTRIP_MISMATCH' }]);
  });

  it('preserves unaffected entries in another source for the same Element', async () => {
    const external = deltaElementUnit({ identity: 'item', sections: '## MODIFIED Sections\n\n### Section: Context\n\nItem SHALL keep externally planned context.' });
    const externalPath = path.join(path.dirname(source), 'second.md');
    await fs.writeFile(externalPath, external);
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).declaration.definition).toBe('Adjusted definition.');
    expect((await expected()).sections).toEqual(target.sections);
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);
    expect(await fs.readFile(source, 'utf8')).not.toContain('### Section: Context');
    target.sections[0].body = 'Item SHALL save locally edited behavior.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).sections).toEqual(target.sections);
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);
  });

  it('preserves an unaffected Declaration Entry owned by another source', async () => {
    const external = deltaElementUnit({ identity: 'item', parent: 'other' }, 'MODIFIED');
    const externalPath = path.join(path.dirname(source), 'second.md');
    await fs.writeFile(externalPath, external);
    const target = await expected();
    target.sections[0].body = 'Item SHALL save locally edited behavior.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).declaration.parent).toBe('other');
    expect((await expected()).sections).toEqual(target.sections);
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);
    expect(await fs.readFile(source, 'utf8')).not.toMatch(/^operation:/m);
  });

  it('keeps a sibling-owned Declaration editable after reverting the last local Section', async () => {
    const currentPath = path.join(root, '.xirang', 'model', 'elements', 'item.md');
    const current = await fs.readFile(currentPath, 'utf8');
    const external = deltaElementUnit({ identity: 'item', parent: 'other' }, 'MODIFIED');
    const externalPath = path.join(path.dirname(source), 'second.md');
    await fs.writeFile(externalPath, external);
    const target = await expected();
    target.sections[0].body = 'Item SHALL keep old text.';

    expect(await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target))).toMatchObject({ changed: true });
    expect(await expected()).toEqual(target);
    const placeholder = await fs.readFile(source, 'utf8');
    expect(splitFrontmatter(placeholder)).toMatchObject({ ok: true, data: { identity: 'item' }, body: '' });
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);

    target.sections[0].body = 'Item SHALL save from the Declaration source.';
    expect(await writebackExpectedModel(root, 'demo', path.join('elements', 'second.md'), serializeElementUnit(target)))
      .toEqual({ source: path.posix.join('elements', 'second.md'), changed: true, ignored: [] });
    expect(await expected()).toEqual(target);
    expect((await compileChangeDelta(root, 'demo')).delta.entries.filter(entry => entry.identity === 'item'))
      .toEqual([expect.objectContaining({ entity: 'element-declaration', operation: 'MODIFIED', target: { identity: 'item', parent: 'other' } })]);
    expect(await fs.readFile(externalPath, 'utf8')).toMatch(/^operation: MODIFIED$/m);
    expect(await fs.readFile(source, 'utf8')).toBe(placeholder);
    expect(await fs.readFile(currentPath, 'utf8')).toBe(current);
  });

  it('retains existing rejection and original bytes when an externally owned entry changes', async () => {
    const external = deltaElementUnit({ identity: 'item', sections: '## MODIFIED Sections\n\n### Section: Context\n\nItem SHALL keep externally planned context.' });
    const externalPath = path.join(path.dirname(source), 'second.md');
    await fs.writeFile(externalPath, external);
    const target = await expected();
    target.sections[1].body = 'Item SHALL edit externally owned behavior.';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target)))
      .rejects.toMatchObject({ code: 'WRITEBACK_TARGET_INVALID', diagnostics: expect.arrayContaining([
        expect.objectContaining({ code: 'DELTA_OPERATION_CONFLICT' }),
      ]) });
    expect(await fs.readFile(source, 'utf8')).toBe(original);
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);
  });

  it('retains a new entry when another source only contains a no-operation navigation declaration', async () => {
    const external = deltaElementUnit({ identity: 'item' });
    const externalPath = path.join(path.dirname(source), 'second.md');
    await fs.writeFile(externalPath, external);
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).declaration.definition).toBe(target.declaration.definition);
    expect(await fs.readFile(externalPath, 'utf8')).toBe(external);
  });

  it('keeps entity types distinct when another source uses the same identity', async () => {
    const directory = path.dirname(path.dirname(source));
    const kind = 'identity: item\noperation: ADDED\ndefinition: References the item.\n';
    await writeChangeDelta(root, 'demo', { 'relationships/item.yaml': kind });
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).declaration.definition).toBe(target.declaration.definition);
    expect(await fs.readFile(path.join(directory, 'relationships', 'item.yaml'), 'utf8')).toBe(kind);
  });

  it('stores example edits in the host Section body and treats their deletion as Section modification', async () => {
    const target = await expected();
    const plain = target.sections[0].body;
    target.sections[0].body = `${plain}\n\n#### Saved case\n\n**WHEN** saved **THEN** visible.`;
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).sections[0].body).toBe(target.sections[0].body);
    target.sections[0].body = plain;
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await compileChangeDelta(root, 'demo')).delta.entries.find(entry => entry.identity === 'item#Existing'))
      .toMatchObject({ operation: 'MODIFIED', target: { body: plain } });
  });

  it('keeps unsupported Declaration changes already present in the Expected model', async () => {
    await fs.writeFile(source, original.replace('identity: item', 'operation: MODIFIED\nidentity: item\nparent: other'));
    const target = await expected();
    target.declaration.parent = 'root';
    target.declaration.definition = 'Adjusted definition.';
    await writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target));
    expect((await expected()).declaration).toMatchObject({ parent: 'other', definition: 'Adjusted definition.' });
    expect(await fs.readFile(source, 'utf8')).toContain('parent: other');
  });

  it('reports relationship container edits as ignored and keeps every existing entry', async () => {
    const directory = path.dirname(path.dirname(source));
    await writeProjectModel(root, minimalModel({
      elements: [item], relationshipKinds: [{ identity: 'uses', definition: 'Uses the target.' }],
      relationships: [{ source: 'root', kind: 'uses', target: 'item' }],
    }));
    const relativePath = 'relationships/custom.yaml';
    const content = ['identity: uses', 'operation: MODIFIED', 'definition: Uses resources from the target.',
      'relationships:', '  - source: other', '    target: item', '    operation: ADDED', ''].join('\n');
    await writeChangeDelta(root, 'demo', { [relativePath]: content });
    const compiled = await compileChangeDelta(root, 'demo');
    expect(compiled.compiled.valid).toBe(true);
    const text = serializeSemanticModel(compiled.compiled.target!).get('relationships/uses.yaml')!.toString('utf8');
    expect(await writebackExpectedModel(root, 'demo', relativePath, text)).toEqual({ source: relativePath, changed: false, ignored: [] });
    const edited = text.replace('Uses resources from the target.', 'Edited definition.').replace('source: root', 'source: item');
    expect(await writebackExpectedModel(root, 'demo', relativePath, edited))
      .toEqual({ source: relativePath, changed: false, ignored: [{ scope: 'source', name: relativePath, reason: expect.any(String) }] });
    const invalid = Buffer.concat([Buffer.from('identity: uses\ndefinition: text\n'), Buffer.from([255])]);
    await expect(writebackExpectedModel(root, 'demo', relativePath, invalid)).rejects.toMatchObject({
      code: 'INPUT_INVALID', diagnostics: [{ path: 'stdin', line: 3, repair: { templatePath: expect.stringContaining('model-relationship.yaml') } }],
    });
    expect(await fs.readFile(path.join(directory, relativePath), 'utf8')).toBe(content);
  });

  it('keeps original bytes and cleans temporary files when replacement fails', async () => {
    const target = await expected();
    target.declaration.definition = 'Adjusted definition.';
    await expect(writebackExpectedModel(root, 'demo', relative, serializeElementUnit(target), async () => { throw new Error('write failure'); }))
      .rejects.toThrow('write failure');
    expect(await fs.readFile(source, 'utf8')).toBe(original);
    expect((await fs.readdir(path.dirname(source))).sort()).toEqual(['custom-name.md', 'other.md']);
  });

  it('rejects escaping, unrelated files and symlink source paths', async () => {
    const target = serializeElementUnit(await expected());
    await expect(writebackExpectedModel(root, 'demo', path.join('..', '..', 'model', 'elements', 'item.md'), target))
      .rejects.toMatchObject({ code: 'WRITEBACK_SOURCE_INVALID' });
    const plan = path.join(path.dirname(path.dirname(source)), 'proposal.md');
    await fs.writeFile(plan, 'plan');
    await expect(writebackExpectedModel(root, 'demo', 'proposal.md', target)).rejects.toMatchObject({ code: 'WRITEBACK_SOURCE_INVALID' });
    const link = path.join(path.dirname(source), 'link.md');
    try { await fs.symlink(source, link); }
    catch (error) { if (process.platform === 'win32' && (error as NodeJS.ErrnoException).code === 'EPERM') return; throw error; }
    await expect(writebackExpectedModel(root, 'demo', path.join('elements', 'link.md'), target)).rejects.toMatchObject({ code: 'WRITEBACK_SOURCE_INVALID' });
  });
});

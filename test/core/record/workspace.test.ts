import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  createRecord,
  discardRecord,
  listRecords,
  listBoundRecords,
  readRecordForRepair,
  repairRecord,
  withRecordWriteLock,
  renameRecord,
  showRecord,
  updateRecord,
} from '../../../src/core/record/workspace.js';
import { renderDecisionRecord } from '../../../src/core/record/document.js';
import type { DecisionRecordPayload } from '../../../src/core/record/types.js';

const roots: string[] = [];
afterEach(async () => {
  while (roots.length > 0) await fs.rm(roots.pop()!, { recursive: true, force: true });
});

async function workspace(): Promise<string> {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-record-'));
  roots.push(root);
  return root;
}

function payload(identity = 'a'): DecisionRecordPayload {
  return {
    schemaVersion: 6, context: 'build',
    entries: [{ identity, nature: 'normative', decision: 'accepted' as const, content: `${identity} 的确认内容` }],
    structure: { elements: [], relationships: [], relationshipKinds: [] },
  };
}

const context = { model: null, semanticModelFingerprint: 'f'.repeat(64) };
const identity = 'first.md';

describe('record workspace', () => {
  it('distinguishes a missing workspace from an unknown Record', async () => {
    const root = await workspace();
    const action = () => Promise.reject(new Error('The write must not run without a workspace'));
    await expect(withRecordWriteLock(root, action)).rejects.toMatchObject({ code: 'WORKSPACE_MISSING' });
    await expect(showRecord(root, identity)).rejects.toMatchObject({ code: 'RECORD_UNKNOWN' });
  });

  it('creates, shows, partially updates, renames and discards by filename', async () => {
    const root = await workspace();
    const created = await createRecord(root, 'first.md', payload(), context);
    expect(path.basename(created.path)).toBe(identity);

    expect(created.path).toBe('.xirang/records/first.md');
    expect((await listRecords(root)).map(item => path.basename(item.path))).toEqual(['first.md']);

    const updated = await updateRecord(root, identity, {
      entries: { upsert: [{ identity: 'b', nature: 'informative', decision: 'accepted' as const, content: 'b 的确认内容' }] },
      structure: { upsert: { elements: [{ identity: 'root', parent: null }] } },
    }, context);
    expect(updated.record.document.payload.entries).toEqual([...created.document.payload.entries, { identity: 'b', nature: 'informative', decision: 'accepted' as const, content: 'b 的确认内容' }]);
    expect(updated.diff.entries).toEqual({ added: [expect.objectContaining({ identity: 'b' })], modified: [], removed: [] });
    expect(updated.diff.structure.added).toEqual([{ ref: { element: 'root' }, after: { identity: 'root', parent: null } }]);
    expect(updated.derived).toEqual([{ ref: { element: 'root' }, status: 'added' }]);
    expect(updated.summary).toEqual({ entries: 2, normativeEntries: 1, decisions: { pending: 0, accepted: 2, excluded: 0 }, elements: 1, relationships: 0, relationshipKinds: 0 });

    const renamed = await renameRecord(root, identity, 'renamed.md');
    expect(path.basename(renamed.path)).toBe('renamed.md');
    expect(renamed.bytes).toEqual(updated.record.bytes);
    expect(renamed.document.payload).toEqual(updated.record.document.payload);
    expect(renamed.document.metadata).toEqual(created.document.metadata);
    expect(renamed.path).toContain('renamed.md');
    expect((await showRecord(root, 'renamed.md')).path).toBe(renamed.path);

    await discardRecord(root, 'renamed.md');
    await expect(showRecord(root, identity)).rejects.toMatchObject({ code: 'RECORD_UNKNOWN' });
  });

  it('treats a name differing only in case from another Record as taken, but lets a Record be recased', async () => {
    const root = await workspace();
    await createRecord(root, 'Scope.md', payload(), context);
    await createRecord(root, 'other.md', payload(), context);
    await expect(createRecord(root, 'scope.md', payload(), context)).rejects.toMatchObject({ code: 'RECORD_ALREADY_EXISTS', message: expect.stringContaining('Scope.md') });
    await expect(renameRecord(root, 'other.md', 'SCOPE.md')).rejects.toMatchObject({ code: 'RECORD_ALREADY_EXISTS' });
    await renameRecord(root, 'Scope.md', 'scope.md');
    expect((await fs.readdir(path.join(root, '.xirang', 'records'))).sort()).toEqual(['other.md', 'scope.md']);
    await expect(showRecord(root, 'Scope.md')).rejects.toMatchObject({ code: 'RECORD_UNKNOWN' });
  });

  it('refuses to recase a Record onto an existing one of an older pair', async ({ skip }) => {
    const root = await workspace();
    await createRecord(root, 'A.md', payload('upper'), context);
    const records = path.join(root, '.xirang', 'records');
    const upper = await fs.readFile(path.join(records, 'A.md'));
    if (await fs.access(path.join(records, 'a.md')).then(() => true, () => false)) return skip('records directory is case-insensitive');
    await fs.writeFile(path.join(records, 'a.md'), upper);
    await expect(renameRecord(root, 'A.md', 'a.md')).rejects.toMatchObject({ code: 'RECORD_ALREADY_EXISTS' });
    expect((await fs.readdir(records)).sort()).toEqual(['A.md', 'a.md']);
  });

  it('repairs a v5 Record without treating its historical Element title as a confirmation', async () => {
    const root = await workspace();
    const input = payload();
    input.structure.elements = [{ identity: 'root', definition: 'Confirmed definition.' }];
    const created = await createRecord(root, identity, input, context);
    await fs.writeFile(path.join(root, '.xirang/config.yaml'), '{}\n');
    const document = { ...created.document, metadata: { ...created.document.metadata, baseCommit: 'a'.repeat(40) } };
    const valid = renderDecisionRecord(document);
    const legacy = valid.replace('schemaVersion: 6', 'schemaVersion: 5')
      .replace('- identity: root\n', '- identity: root\n      title: Historical title\n');
    await fs.writeFile(created.absolutePath, legacy);
    await expect(showRecord(root, identity)).rejects.toMatchObject({ code: 'RECORD_VERSION_UNSUPPORTED' });
    const { digest } = await readRecordForRepair(root, identity);
    await expect(repairRecord(root, identity, digest, valid.replace(/^baseCommit:.*\n/m, ''), 'replacement.md'))
      .rejects.toMatchObject({ code: 'RECORD_REPAIR_CONFLICT' });
    expect(await fs.readFile(created.absolutePath, 'utf8')).toBe(legacy);
    await repairRecord(root, identity, digest, valid, 'replacement.md');
    expect((await showRecord(root, identity)).document).toEqual(document);
    expect(await fs.readFile(created.absolutePath, 'utf8')).toBe(valid);
  });

  it('discovers only the records directory and still diagnoses malformed Records there', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, payload(), context);
    const changes = path.join(root, '.xirang', 'changes');
    const oldFile = path.join(changes, '.explore-old.md');
    const oldDirectory = path.join(changes, '.explore-draft');
    await fs.mkdir(oldDirectory, { recursive: true });
    await fs.writeFile(oldFile, 'not a current Record');
    await fs.writeFile(path.join(oldDirectory, 'draft.md'), created.bytes);

    expect((await listRecords(root)).map(record => record.path)).toEqual([created.path]);
    const invalid = Buffer.from('not a Decision Record\n');
    const file = path.join(path.dirname(created.absolutePath), 'invalid.md');
    await fs.writeFile(file, invalid);
    await expect(listRecords(root)).rejects.toMatchObject({
      code: 'RECORD_DOCUMENT_MALFORMED', file: '.xirang/records/invalid.md',
    });
    expect(await fs.readFile(file)).toEqual(invalid);
    expect(await fs.readFile(oldFile, 'utf8')).toBe('not a current Record');
    expect(await fs.readFile(path.join(oldDirectory, 'draft.md'))).toEqual(created.bytes);
  });

  it('lists managed Records even if the changes path is not a directory', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, payload(), context);
    const changes = path.join(root, '.xirang', 'changes');
    await fs.writeFile(changes, 'not a managed path for Record discovery');
    expect((await listRecords(root)).map(record => record.path)).toEqual([created.path]);
    expect(await fs.readFile(changes, 'utf8')).toBe('not a managed path for Record discovery');
  });

  it('rejects invalid structure without changing the record', async () => {
    const root = await workspace();
    const created = await createRecord(root, 'first.md', payload(), context);
    await expect(updateRecord(root, identity, { structure: { upsert: { elements: [{ identity: 'a', parent: 'ghost' }] } } }, context))
      .rejects.toMatchObject({ code: 'RECORD_STRUCTURE_INVALID', diagnostics: [expect.objectContaining({ code: 'ELEMENT_PARENT_UNKNOWN', identity: 'a' })] });
    await expect(createRecord(root, 'second.md', { ...payload('c'), structure: { ...payload().structure, elements: [{ identity: 'a', parent: 'ghost' }] } }, context))
      .rejects.toMatchObject({ code: 'RECORD_STRUCTURE_INVALID' });
    expect((await showRecord(root, identity)).bytes.equals(created.bytes)).toBe(true);
    expect(await listRecords(root)).toHaveLength(1);
  });

  it('rejects empty payloads and duplicate filenames', async () => {
    const root = await workspace();
    const empty: DecisionRecordPayload = { ...payload(), entries: [] };
    await expect(createRecord(root, 'empty.md', empty, context)).rejects.toMatchObject({ code: 'RECORD_PAYLOAD_EMPTY' });
    const created = await createRecord(root, 'first.md', payload(), context);
    await expect(updateRecord(root, identity, { entries: { remove: ['a'] } }, context)).rejects.toMatchObject({ code: 'RECORD_PAYLOAD_EMPTY' });
    await expect(createRecord(root, 'first.md', payload('b'), context)).rejects.toMatchObject({
      code: 'RECORD_ALREADY_EXISTS',
    });
  });

  it('fails closed on symlinked managed files and roots', async ctx => {
    if (process.platform === 'win32') return ctx.skip();
    const root = await workspace();
    const outside = path.join(await workspace(), 'outside.md');
    const old = renderDecisionRecord({ metadata: { entity: 'decision-record', semanticModelFingerprint: context.semanticModelFingerprint }, payload: payload() })
      .replace('schemaVersion: 6', 'schemaVersion: 5');
    await fs.writeFile(outside, old, 'utf8');
    const changes = path.join(root, '.xirang', 'records');
    await fs.mkdir(changes, { recursive: true });
    await fs.symlink(outside, path.join(changes, `linked-${identity}.md`));
    await expect(listRecords(root)).rejects.toMatchObject({ code: 'MANAGED_PATH_UNSAFE' });
    expect(await fs.readFile(outside, 'utf8')).toBe(old);

    const root2 = await workspace();
    const outsideDir = await workspace();
    await fs.mkdir(path.join(root2, '.xirang'), { recursive: true });
    await fs.symlink(outsideDir, path.join(root2, '.xirang', 'records'));
    await expect(createRecord(root2, 'first.md', payload(), context)).rejects.toMatchObject({
      code: 'MANAGED_PATH_UNSAFE',
    });
  });

  it('carries routing source diagnostics through throws and callbacks without parsing the body', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, { ...payload(), context: 'change' }, context);
    const raw = created.bytes.toString('utf8').replace('entity:', 'change: [\nentity:');
    await fs.writeFile(created.absolutePath, raw);
    const expected = { repair: expect.objectContaining({ templatePath: expect.stringContaining('record.md') }) };
    await expect(listBoundRecords(root, 'example')).rejects.toMatchObject(expected);
    await expect(showRecord(root, identity)).rejects.toMatchObject(expected);
    const templates: string[] = [];
    await listBoundRecords(root, 'example', ({ scope, repair }) => {
      templates.push(`${scope.ref}:${path.basename(repair!.templatePath)}`);
    });
    expect(templates).toEqual([`${identity}:record.md`]);
    await fs.writeFile(created.absolutePath, raw.replace('change: [', 'change: example').replace('decision: accepted', 'decision: ['));
    expect(await listBoundRecords(root, 'example')).toHaveLength(1);
  });

  it('never commits just the patch or just the new baseline when another writer holds the lock', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, payload(), context);
    await withRecordWriteLock(root, async () => {
      const update = updateRecord(root, identity, { entries: { upsert: payload('second').entries } },
        { model: null, semanticModelFingerprint: 'a'.repeat(64) }, true);
      await expect(update).rejects.toMatchObject({ code: 'RECORD_WRITE_BUSY' });
    });
    expect(await fs.readFile(created.absolutePath)).toEqual(created.bytes);
  });

  it('requires fresh bytes and the common lock for repairs and preserves a competing write', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, payload(), context);
    await fs.writeFile(path.join(root, '.xirang/config.yaml'), '{}');
    const original = created.bytes.toString('utf8');
    const broken = original.replace('\n---\nschemaVersion:', '\nschemaVersion:');
    await fs.writeFile(created.absolutePath, broken);
    await expect(readRecordForRepair(root, 'FIRST.md')).rejects.toMatchObject({ code: 'RECORD_UNKNOWN' });
    const { digest } = await readRecordForRepair(root, identity);
    const repair = () => repairRecord(root, identity, digest, original, 'replacement.md');
    await withRecordWriteLock(root, async () => {
      await expect(repair()).rejects.toMatchObject({ code: 'RECORD_WRITE_BUSY' });
    });
    const competing = broken.replace('确认内容', '新内容');
    await fs.writeFile(created.absolutePath, competing);
    await expect(repair()).rejects.toMatchObject({ code: 'RECORD_SOURCE_CHANGED' });
    expect(await fs.readFile(created.absolutePath, 'utf8')).toBe(competing);
    await fs.writeFile(created.absolutePath, broken);
    await repair();
    expect(await fs.readFile(created.absolutePath, 'utf8')).toBe(original);
  });

  it('does not fill in missing evidence from an otherwise valid candidate', async () => {
    const root = await workspace();
    const created = await createRecord(root, identity, payload(), context);
    await fs.writeFile(path.join(root, '.xirang/config.yaml'), '{}');
    const valid = created.bytes.toString('utf8');
    for (const broken of [
      valid.replace('    decision: accepted\n', ''), valid.replace('decision: accepted', 'decision: unknown'),
      valid.replace('decision: accepted', '&status decision: pending\n    *status : accepted').replace('schemaVersion: 6', 'schemaVersion: 5'),
      valid.replace('entity:', 'change: [\nentity:'), valid.replace('entity:', 'changed: example\nentity:'),
      valid.replace('entity:', 'explorationId: 20260729T120000Z-a1b2c3d4\nslug: library\nentity:'),
      valid.replace('context: build', ''), valid.replace(context.semanticModelFingerprint, 'unknown'),
    ]) {
      await fs.writeFile(created.absolutePath, broken);
      const { digest } = await readRecordForRepair(root, identity);
      await expect(repairRecord(root, identity, digest, valid, 'replacement.md')).rejects.toMatchObject({ code: 'RECORD_SOURCE_UNVERIFIABLE' });
      expect(await fs.readFile(created.absolutePath, 'utf8')).toBe(broken);
    }
  });
});

import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  applyPreparedChangeSync,
  prepareChangeSync,
} from '../../src/core/change-sync.js';
import { splitFrontmatter } from '../../src/core/model/frontmatter.js';
import { compileChange } from '../../src/core/change-compiler.js';
import { readModelTree } from '../../src/core/model/parser.js';
import { modelRoot } from '../../src/core/model/paths.js';
import { minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Contract\n\n### Section: Existing behavior\nThe system SHALL keep behaving.\n\n#### Existing\n- **WHEN** invoked\n- **THEN** it works';

const ADD_ELEMENT = '---\noperation: ADDED\nentity: element-declaration\nidentity: cap.added\nkind: capability\nparent: root\ndefinition: Added summary\n---\n\n'
  + '## ADDED Sections\n\n### Section: Added behavior\nThe system SHALL add behavior.\n\n'
  + '#### Added succeeds\n- **WHEN** added runs\n- **THEN** it succeeds\n';

const ADD_KIND = '---\noperation: ADDED\nentity: element-kind\nidentity: detail\ncontract: optional\n---\n';

describe('Semantic Model sync workflow', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-architecture-sync-'));
    await writeProjectModel(root, minimalModel({
      elements: [{ identity: 'cap.existing', parent: 'root', title: 'Existing', definition: 'Existing summary', sections: CONTRACT }],
    }));
    await fs.mkdir(path.join(root, '.xirang', 'changes', 'add'), { recursive: true });
  });

  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  it('treats an absent Semantic Delta as no sync', async () => {
    const prepared = await prepareChangeSync(root, 'add');
    expect(prepared.manifest).toEqual([]);
  });

  it('prepares a sorted manifest with preimage bytes across partitions', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT, 'metamodel/detail.md': ADD_KIND });

    const prepared = await prepareChangeSync(root, 'add');

    expect(prepared.manifest.map(entry => entry.path)).toEqual([
      '.xirang/model/elements/cap.added.md',
      '.xirang/model/metamodel/detail.md',
    ]);
    expect(prepared.manifest.every(entry => entry.preimage === null)).toBe(true);
    expect(prepared.partitions).toEqual({ metamodel: 1, elements: 1, relationships: 0 });
  });

  it('rewrites only the units the delta touched', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT });
    const before = await readModelTree(modelRoot(root));

    const prepared = await prepareChangeSync(root, 'add');
    await applyPreparedChangeSync(root, prepared);

    const after = await readModelTree(modelRoot(root));
    for (const [file, bytes] of before) expect(after.get(file)).toEqual(bytes);
    expect(after.get('elements/cap.added.md')?.toString('utf8')).toContain('### Section: Added behavior');
  });

  it('keeps the Declaration and drops metadata when the last optional Section is removed', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const header = '---\nentity: element-declaration\nidentity: cap.existing\n---\n';
    await writeChangeDelta(root, 'clear', {
      'elements/clear.md': header + '## REMOVED Sections\n\n### Section: Existing behavior\n',
    });
    const result = await compileChange(root, 'clear');
    const host = result.target?.elements.find(element => element.declaration.identity === 'cap.existing');
    expect(host?.declaration).toEqual({ identity: 'cap.existing', kind: 'capability', parent: 'root', definition: 'Existing summary' });
    expect(host?.sections).toEqual([]);
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'clear'));
    const stored = splitFrontmatter(await fs.readFile(file, 'utf8'));
    expect(stored).toMatchObject({ ok: true, data: { entity: 'element-declaration', ...host!.declaration }, body: '' });
  });

  it('delivers the previewed Kind patches and keeps a retry free of writes', async () => {
    await writeProjectModel(root, minimalModel({
      elementKinds: [{ identity: 'detail', parents: ['project'], children: ['capability'], body: 'Detail prose.' }],
      relationshipKinds: [{ identity: 'uses', sourceKinds: ['capability'], targetKinds: ['project'], body: 'Usage prose.' }],
    }));
    await writeChangeDelta(root, 'add', {
      'metamodel/detail.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: detail\nparents: null\nchildren: []\n---\n\u3000\n',
      'metamodel/uses.md': '---\noperation: MODIFIED\nentity: relationship-kind\nidentity: uses\nsourceKinds: []\ntargetKinds: null\n---\n\u00a0\n',
    });
    const preview = await compileChange(root, 'add');
    expect(preview.diagnostics).toEqual([]);
    expect(preview.target!.elementKinds.find(kind => kind.identity === 'detail')).toEqual({
      identity: 'detail', contract: 'optional', children: [], body: 'Detail prose.',
    });
    expect(preview.target!.relationshipKinds).toEqual([{ identity: 'uses', sourceKinds: [], body: 'Usage prose.' }]);
    const prepared = await prepareChangeSync(root, 'add');
    expect(prepared.manifest).toHaveLength(2);
    await applyPreparedChangeSync(root, prepared);
    expect((await prepareChangeSync(root, 'add')).manifest).toEqual([]);
    const read = (name: string) => fs.readFile(path.join(modelRoot(root), 'metamodel', name), 'utf8');
    expect(await read('detail.md')).toContain('Detail prose.');
    expect(await read('uses.md')).toContain('Usage prose.');
    expect(await read('detail.md')).toContain('children: []');
    expect(await read('detail.md')).not.toContain('parents:');
    expect(await read('uses.md')).toContain('sourceKinds: []');
    expect(await read('uses.md')).not.toContain('targetKinds:');
  });

  it('reads custom Model metadata and discards it only in rewritten units', async () => {
    const model = modelRoot(root);
    const host = path.join(model, 'elements', 'cap.existing.md');
    const kind = path.join(model, 'metamodel', 'other-name.md');
    await fs.writeFile(host, (await fs.readFile(host, 'utf8')).replace('entity:', 'owner: team-a\nentity:'));
    await fs.writeFile(kind, '---\nentity: element-kind\nidentity: cap.existing\ncontract: optional\nparents: [project]\nowner: team-a\n---\n');
    await writeChangeDelta(root, 'add', {
      'elements/modified.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: cap.existing\ndefinition: Updated\n---\n',
      'metamodel/modified.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: cap.existing\ncontract: required\n---\n',
    });
    expect((await compileChange(root, 'add')).valid).toBe(true);
    const untouched = path.join(model, 'elements', 'root.md');
    const before = await fs.readFile(untouched);
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'add'));
    expect(splitFrontmatter(await fs.readFile(host, 'utf8'))).toMatchObject({
      data: { entity: 'element-declaration', identity: 'cap.existing', definition: 'Updated' },
    });
    for (const file of [host, kind]) expect(await fs.readFile(file, 'utf8')).not.toMatch(/^(?:owner|title):/m);
    expect(splitFrontmatter(await fs.readFile(kind, 'utf8'))).toMatchObject({ data: { contract: 'required', parents: ['project'] } });
    expect(await fs.readFile(untouched)).toEqual(before);
  });

  it('restores original metadata on rollback and drops it after a successful retry', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const metadata = [
      'owner: supply-chain', 'priority: high', 'credit: &credit 123456789012345.68',
      'details: { copy: *credit, stamp: 1735689600.123456789 }',
      'time: !!timestamp 2025-01-01T00:00:00.123456Z',
    ].join('\n');
    const before = (await fs.readFile(file, 'utf8')).replace('entity:', `${metadata}\nentity:`);
    await fs.writeFile(file, before);
    await writeChangeDelta(root, 'add', {
      'elements/edit.md': '---\nentity: element-declaration\nidentity: cap.existing\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Existing behavior\nThe system SHALL adapt.\n\n#### Revised\n',
    });
    const prepared = await prepareChangeSync(root, 'add');
    await expect(applyPreparedChangeSync(root, prepared, {
      postWrite: async () => { throw new Error('archive failed'); },
    })).rejects.toThrow('archive failed');
    expect(await fs.readFile(file, 'utf8')).toBe(before);
    await applyPreparedChangeSync(root, prepared);
    const written = await fs.readFile(file, 'utf8');
    expect(written).not.toMatch(/^(?:owner|priority|credit|details|time):/m);
    expect(splitFrontmatter(written)).toMatchObject({
      data: { identity: 'cap.existing', definition: 'Existing summary' },
      body: expect.stringContaining('### Section: Existing behavior\n\nThe system SHALL adapt.\n\n#### Revised'),
    });
  });

  it('rejects Delta metadata and detects external edits before writing', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const before = (await fs.readFile(file, 'utf8')).replace('entity:', 'owner: first\nentity:');
    await fs.writeFile(file, before);
    const delta = before.split('## Contract')[0].replace('owner: first', 'operation: MODIFIED\nowner: second');
    await writeChangeDelta(root, 'add', { 'elements/edit.md': delta });
    expect((await compileChange(root, 'add')).diff.entries).toEqual([]);
    await expect(prepareChangeSync(root, 'add')).rejects.toThrow();
    await writeChangeDelta(root, 'add', { 'elements/edit.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: cap.existing\ndefinition: Changed\n---\n' });
    const prepared = await prepareChangeSync(root, 'add');
    const external = before.replace('owner: first', 'owner: external');
    await fs.writeFile(file, external);
    await expect(applyPreparedChangeSync(root, prepared)).rejects.toThrow(/stale/i);
    expect(await fs.readFile(file, 'utf8')).toBe(external);
  });

  it('rolls back every partition when a prepared write fails', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT, 'metamodel/detail.md': ADD_KIND });
    const before = await readModelTree(modelRoot(root));
    const prepared = await prepareChangeSync(root, 'add');

    await expect(applyPreparedChangeSync(root, prepared, {
      filesystem: {
        writeFile: async (file, data) => {
          if (String(file).startsWith(path.join(modelRoot(root), 'metamodel') + path.sep)) throw Object.assign(new Error('injected failure'), { code: 'EIO' });
          await fs.writeFile(file as string, data as Buffer);
        },
      },
    })).rejects.toThrow('injected failure');

    expect(await readModelTree(modelRoot(root))).toEqual(before);
  });

  it('does not undo an independent current Semantic Model write when staging failed before installation', async () => {
    const model = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const original = await fs.readFile(model, 'utf8');
    const modified = original.replace('---\n', '---\noperation: MODIFIED\n').replace('Existing summary', 'Planned summary').split('## Contract')[0].replace(/^title:.*\n/m, '');
    const external = original.replace('Existing summary', 'Independent summary');
    await writeChangeDelta(root, 'add', { 'elements/cap.existing.md': modified });
    const prepared = await prepareChangeSync(root, 'add');
    await expect(applyPreparedChangeSync(root, prepared, {
      filesystem: {
        writeFile: async () => {
          await fs.writeFile(model, external);
          throw new Error('staging failed before target write');
        },
      },
    })).rejects.toThrow('staging failed before target write');
    await expect(fs.readFile(model, 'utf8')).resolves.toBe(external);
  });

  it('does not start the archive move if the ordinary reader sees different current Semantic Model bytes', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT });
    const prepared = await prepareChangeSync(root, 'add');
    const before = await readModelTree(modelRoot(root));
    const postWrite = async () => { throw new Error('archive move started'); };
    await expect(applyPreparedChangeSync(root, { ...prepared, targetFingerprint: 'different target' }, {
      postWrite,
    })).rejects.toMatchObject({ code: 'DELTA_ROUNDTRIP_MISMATCH', suggestion: expect.stringMatching(/rollback before retrying/i) });
    expect(await readModelTree(modelRoot(root))).toEqual(before);
  });

  it('removes a unit when its Element is removed', async () => {
    await writeChangeDelta(root, 'add', {
      'elements/cap.existing.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: cap.existing\n---\n',
    });

    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'add'));

    await expect(fs.access(path.join(modelRoot(root), 'elements', 'cap.existing.md'))).rejects.toThrow();
    await expect(fs.access(path.join(modelRoot(root), 'elements', 'root.md'))).resolves.toBeUndefined();
  });

  it('rejects an invalid Expected Semantic Model before any write', async () => {
    await writeChangeDelta(root, 'add', {
      'elements/cap.orphan.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: cap.orphan\nkind: capability\nparent: ghost\ndefinition: Orphan\n---\n',
    });
    const before = await readModelTree(modelRoot(root));

    await expect(prepareChangeSync(root, 'add')).rejects.toThrow(/ELEMENT_PARENT_UNKNOWN/);
    expect(await readModelTree(modelRoot(root))).toEqual(before);
  });

  it('rejects a stale current Semantic Model snapshot before any write', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT });
    const prepared = await prepareChangeSync(root, 'add');
    await fs.writeFile(path.join(modelRoot(root), 'metamodel', 'concurrent.md'),
      '---\nentity: element-kind\nidentity: concurrent\ncontract: optional\n---\n');

    await expect(applyPreparedChangeSync(root, prepared)).rejects.toThrow(/stale/i);
    await expect(fs.access(path.join(modelRoot(root), 'elements', 'cap.added.md'))).rejects.toThrow();
  });

  it('reports no pending work after a successful sync', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT });
    const initial = await prepareChangeSync(root, 'add');
    expect(initial.manifest).toHaveLength(1);
    await applyPreparedChangeSync(root, initial);
    expect((await prepareChangeSync(root, 'add')).manifest).toEqual([]);
  });

  it('rejects conflicting content for a previously added identity', async () => {
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT });
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'add'));
    const before = await readModelTree(modelRoot(root));
    await writeChangeDelta(root, 'add', { 'elements/cap.added.md': ADD_ELEMENT.replace('Added summary', 'Conflicting summary') });
    await expect(prepareChangeSync(root, 'add')).rejects.toThrow(/DELTA_ADDED_TARGET_EXISTS/);
    expect(await readModelTree(modelRoot(root))).toEqual(before);
  });
});

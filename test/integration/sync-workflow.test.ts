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

const ADD_ELEMENT = '---\noperation: ADDED\nentity: element-declaration\nidentity: cap.added\nkind: capability\nparent: root\ntitle: Added\ndefinition: Added summary\n---\n\n'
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

  it('keeps the Declaration and stored metadata when the last optional Section is removed', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const original = await fs.readFile(file, 'utf8');
    const header = original.split('## Contract')[0].replace(/^title:.*\n/m, '');
    await writeChangeDelta(root, 'clear', {
      'elements/clear.md': header + '## REMOVED Sections\n\n### Section: Existing behavior\n',
    });
    const result = await compileChange(root, 'clear');
    const host = result.target?.elements.find(element => element.declaration.identity === 'cap.existing');
    expect(host?.declaration).toEqual({ identity: 'cap.existing', kind: 'capability', parent: 'root', definition: 'Existing summary' });
    expect(host?.sections).toEqual([]);
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'clear'));
    const stored = splitFrontmatter(await fs.readFile(file, 'utf8'));
    expect(stored).toMatchObject({ ok: true, data: { ...host!.declaration, title: 'Existing' }, body: '' });
  });

  it('keeps current Semantic Model metadata by entity and identity, never importing the Delta’s keys', async () => {
    const model = modelRoot(root);
    const host = path.join(model, 'elements', 'cap.existing.md');
    const kind = path.join(model, 'metamodel', 'other-name.md');
    const declaration = await fs.readFile(host, 'utf8');
    await fs.writeFile(host, declaration.replace('title:', 'title: &old').replace('entity:', 'owner: team-a\ntags: [inventory, transaction]\nentity:')
      .replace('definition:', 'original: *old\nicon: !!binary AQI=\ndefinition:'));
    await fs.writeFile(kind, '---\nentity: element-kind\nidentity: cap.existing\ncontract: optional\nparents: [project]\n'
      + 'contractFormat: business-specification\nowner: {teams: [a, b], primary: false}\nticket: 9007199254740993\n---\n');
    const header = declaration.split('## Contract')[0];
    await writeChangeDelta(root, 'add', {
      'elements/modified.md': header.replace('entity:', 'operation: MODIFIED\nowner: team-b\nextra: true\nentity:').replace('Existing summary', 'Updated').replace('title: "Existing"', 'title: Renamed'),
      'metamodel/modified.md': '---\noperation: MODIFIED\nentity: element-kind\nidentity: cap.existing\ncontract: required\ncontractFormat: false\n---\n',
      'elements/new.md': ADD_ELEMENT.replace('entity:', 'owner: new\nentity:'),
    });
    await applyPreparedChangeSync(root, await prepareChangeSync(root, 'add'));
    const read = async (file: string) => splitFrontmatter(await fs.readFile(file, 'utf8'));
    const updated = await read(host);
    expect(updated).toMatchObject({ data: { title: 'Existing', definition: 'Updated', owner: 'team-a',
      tags: ['inventory', 'transaction'], original: 'Existing', icon: Buffer.from([1, 2]) } });
    expect(updated).not.toHaveProperty('data.extra');
    expect(await read(kind)).toMatchObject({ data: { contract: 'required', contractFormat: 'business-specification', owner: { teams: ['a', 'b'], primary: false } } });
    expect(await read(kind)).not.toHaveProperty('data.parents');
    expect(await fs.readFile(kind, 'utf8')).toContain('9007199254740993');
    expect(await read(path.join(model, 'elements', 'cap.added.md'))).not.toHaveProperty('data.owner');
  });

  it('preserves Section-only host metadata and the case’s original Section across rollback and retry', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const metadata = [
      'owner: supply-chain', 'priority: high', 'credit: &credit 123456789012345.68',
      'details: { copy: *credit, stamp: 1735689600.123456789 }',
      'time: !!timestamp 2025-01-01T00:00:00.123456Z',
    ].join('\n');
    const before = (await fs.readFile(file, 'utf8')).replace('entity:', `${metadata}\nentity:`);
    await fs.writeFile(file, before);
    await writeChangeDelta(root, 'add', {
      'elements/edit.md': '---\nentity: element-declaration\nidentity: cap.existing\ndefinition: Context.\nowner: draft\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Existing behavior\nThe system SHALL adapt.\n\n#### Revised\n',
    });
    const prepared = await prepareChangeSync(root, 'add');
    await expect(applyPreparedChangeSync(root, prepared, {
      postWrite: async () => { throw new Error('archive failed'); },
    })).rejects.toThrow('archive failed');
    expect(await fs.readFile(file, 'utf8')).toBe(before);
    await applyPreparedChangeSync(root, prepared);
    const written = await fs.readFile(file, 'utf8');
    expect(written).toContain('123456789012345.68');
    expect(written).toContain('1735689600.123456789');
    expect(written).toContain('!!timestamp 2025-01-01T00:00:00.123456Z');
    expect(splitFrontmatter(written)).toMatchObject({
      data: { owner: 'supply-chain', priority: 'high', details: { copy: 123456789012345.68 } },
      body: expect.stringContaining('### Section: Existing behavior\n\nThe system SHALL adapt.\n\n#### Revised'),
    });
  });

  it('ignores metadata-only changes in the diff, but never overlooks an external edit before writing', async () => {
    const file = path.join(modelRoot(root), 'elements', 'cap.existing.md');
    const before = (await fs.readFile(file, 'utf8')).replace('entity:', 'owner: first\nentity:');
    await fs.writeFile(file, before);
    const delta = before.split('## Contract')[0].replace('owner: first', 'operation: MODIFIED\nowner: second');
    await writeChangeDelta(root, 'add', { 'elements/edit.md': delta });
    expect((await compileChange(root, 'add')).diff.entries).toEqual([]);
    expect((await prepareChangeSync(root, 'add')).manifest).toEqual([]);
    await writeChangeDelta(root, 'add', { 'elements/edit.md': delta.replace('Existing summary', 'Changed') });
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
    const modified = original.replace('---\n', '---\noperation: MODIFIED\n').replace('Existing summary', 'Planned summary').split('## Contract')[0];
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
      'elements/cap.orphan.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: cap.orphan\nkind: capability\nparent: ghost\ntitle: Orphan\ndefinition: Orphan\n---\n',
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

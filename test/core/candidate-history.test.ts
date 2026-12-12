import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { writeProjectModel } from '../helpers/model-fixture.js';
import { getCandidateStatus, initializeCandidate } from '../../src/core/candidate/workspace.js';
import { validateCandidate } from '../../src/core/candidate/validator.js';
import { createRecord } from '../../src/core/record/workspace.js';
import { readRecordSemanticContext } from '../../src/core/record/validator.js';
import { promoteCandidate } from '../../src/core/candidate/promotion.js';

describe('Candidate build history', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-history-'));
    await writeProjectModel(root, {
      elementKinds: [{ identity: 'project', root: true }],
      elements: [{ identity: 'project.root', kind: 'project', parent: null, definition: 'Candidate history test project.' }],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('does not publish a Candidate when initialization cannot read history', async () => {
    const history = path.join(root, '.xirang', 'history');
    await fs.writeFile(history, 'not a directory');
    await expect(initializeCandidate(root, { kind: 'clean' })).rejects.toMatchObject({ code: 'INVALID_CANDIDATE_PATH' });
    await fs.unlink(history);
    await expect(initializeCandidate(root, { kind: 'clean' })).resolves.toMatchObject({ active: true });
  });

  it.each(['history', 'history/builds'])('refuses a linked %s before reading or writing history', async name => {
    await initializeCandidate(root, { kind: 'current' });
    const { reviewDigest } = await validateCandidate(root);
    const external = path.join(root, 'outside');
    const link = path.join(root, '.xirang', name);
    await fs.mkdir(external);
    await fs.mkdir(path.dirname(link), { recursive: true });
    await fs.symlink(external, link, process.platform === 'win32' ? 'junction' : 'dir');
    await expect(promoteCandidate(root, reviewDigest!)).rejects.toMatchObject({ code: 'INVALID_CANDIDATE_PATH' });
    expect(await fs.readdir(external)).toEqual([]);
    expect((await validateCandidate(root)).reviewDigest).toBe(reviewDigest);
    await expect(getCandidateStatus(root)).rejects.toMatchObject({ code: 'INVALID_CANDIDATE_PATH' });
  });

  it('retains every successful build history entry', async () => {
    await initializeCandidate(root, { kind: 'current' });
    const source = await createRecord(root, 'history-source.md', {
      schemaVersion: 4, context: 'build', relatedIdentities: ['project.root'],
      entries: [{ identity: 'intent', nature: 'normative', decision: 'accepted', content: 'Preserve history without promoting provenance.' }],
    }, await readRecordSemanticContext(root));
    await fs.mkdir(path.join(root, '.xirang', 'candidate', 'records'));
    await fs.writeFile(path.join(root, '.xirang', 'candidate', 'records', 'history-source.md'), source.bytes);
    const first = await validateCandidate(root);
    const promoted = await promoteCandidate(root, first.reviewDigest!, {
      now: () => new Date('2030-01-01T00:00:00.000Z'),
    });

    expect(await fs.readFile(path.join(root, promoted.historyPath, 'records', 'history-source.md'))).toEqual(source.bytes);

    expect((await fs.readdir(path.join(root, '.xirang', 'model'))).sort()).toEqual(['elements', 'metamodel', 'relationships', 'views']);
    await initializeCandidate(root, { kind: 'current' });
    await expect(fs.access(path.join(root, '.xirang', 'candidate', 'records', 'history-source.md'))).rejects.toMatchObject({ code: 'ENOENT' });
    const second = await validateCandidate(root);
    await promoteCandidate(root, second.reviewDigest!, {
      now: () => new Date('2030-01-01T00:00:01.000Z'),
    });

    const entries = await fs.readdir(path.join(root, '.xirang', 'history', 'builds'));
    expect(entries).toHaveLength(2);
    expect(entries[0]).not.toBe(entries[1]);
    for (const entry of entries) {
      expect((await fs.stat(path.join(root, '.xirang', 'history', 'builds', entry, 'previous', 'elements'))).isDirectory())
        .toBe(true);
      await expect(fs.readFile(path.join(root, '.xirang', 'history', 'builds', entry, 'promotion.yaml'), 'utf8'))
        .resolves.toContain('reviewDigest:');
    }
  });
});

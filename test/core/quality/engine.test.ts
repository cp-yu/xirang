import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { QUALITY_FILE, QualityEngineError, loadQualityRecord, readQualityRecord, transactQualityRecord } from '../../../src/core/quality/engine.js';
import { removeTempDir } from '../../helpers/quality-fixture.js';
import { recordBaseline } from '../../../src/core/quality/baseline.js';

import { renderDesignRecord } from '../../../src/core/record/document.js';

const execFileAsync = promisify(execFile);

describe('quality single-file protocol', () => {
  let root: string;
  let changeDir: string;
  let commit: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-quality-'));
    changeDir = path.join(root, '.xirang', 'changes', 'c1');
    await fs.mkdir(path.join(changeDir, 'elements'), { recursive: true });
    await fs.writeFile(path.join(root, 'source.ts'), 'export const value = 1;\n');
    await execFileAsync('git', ['init', '-q'], { cwd: root });
    await execFileAsync('git', ['config', 'user.name', 'Quality Test'], { cwd: root });
    await execFileAsync('git', ['config', 'user.email', 'quality@example.com'], { cwd: root });
    await execFileAsync('git', ['add', '.'], { cwd: root });
    await execFileAsync('git', ['commit', '-qm', 'initial'], { cwd: root });
    commit = (await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  });

  afterEach(async () => removeTempDir(root));

  it('classifies uncommitted links by their own Git path', async context => {
    if (process.platform === 'win32') return context.skip();
    const proposal = path.join(changeDir, 'proposal.md');
    const records = path.join(root, '.xirang', 'records');
    await fs.mkdir(records);
    const record = path.join(records, 'ours.md');
    await fs.writeFile(record, boundRecord('c1', 'ours'));
    await fs.writeFile(proposal, 'proposal');
    await fs.symlink(proposal, path.join(root, 'external'));
    await git('add', 'external');
    await fs.symlink(record, path.join(root, 'external-record'));
    await fs.symlink(path.join(root, 'source.ts'), path.join(changeDir, 'internal'));
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({
      code: 'BASELINE_CHECKOUT_DIRTY', diagnostics: [{ path: 'external' }, { path: 'external-record' }],
    });
    await git('restore', '--staged', '--', 'external');
    await fs.unlink(path.join(root, 'external'));
    await fs.unlink(path.join(root, 'external-record'));
    expect((await recordBaseline(root, changeDir)).baseCommit).toBe(commit);
  });

  it('excludes only Records routed to this Change', async () => {
    const records = path.join(root, '.xirang', 'records');
    await fs.mkdir(records);
    await fs.writeFile(path.join(records, 'ours.md'), boundRecord('c1', 'ours'));
    await fs.writeFile(path.join(records, 'theirs.md'), boundRecord('other', 'theirs'));
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ diagnostics: [{ path: '.xirang/records/theirs.md' }] });
    await fs.rm(path.join(records, 'theirs.md'));
    expect((await recordBaseline(root, changeDir)).baseCommit).toBe(commit);
  });

  it('records only with consent for outside changes, then verifies the checkout without moving the baseline', async () => {
    await fs.writeFile(path.join(changeDir, 'proposal.md'), 'proposal');
    const file = path.join(root, 'outside work');
    await fs.writeFile(file, 'user edits');
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'BASELINE_CHECKOUT_DIRTY', diagnostics: [{ path: 'outside work' }] });
    expect(await loadQualityRecord(changeDir)).toBeUndefined();
    const saved = await recordBaseline(root, changeDir, true);
    expect(saved.baseCommit).toBe(commit);
    expect(await fs.readFile(file, 'utf8')).toBe('user edits');
    await execFileAsync('git', ['commit', '--allow-empty', '-qm', 'advance'], { cwd: root });
    expect(await recordBaseline(root, changeDir)).toEqual(saved);
    await execFileAsync('git', ['switch', '-qc', 'different-checkout-branch'], { cwd: root });
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'BASELINE_CHECKOUT_MISMATCH' });
    expect(await readQualityRecord(changeDir)).toMatchObject({ baseline: saved });
  });

  it('locks before rechecking, preserves history on retry and rolls back interrupted replacement', async () => {
    const legacySnapshot = Buffer.from('legacy snapshot bytes\n');
    await fs.writeFile(path.join(changeDir, '.quality-state.json'), legacySnapshot);
    await recordBaseline(root, changeDir);
    await transactQualityRecord(changeDir, async current => {
      await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'QUALITY_RECORD_WRITE_BUSY' });
      return { ...current, opt: { disposition: 'not_performed', reason: 'Small change.' } };
    });
    expect((await recordBaseline(root, changeDir)).baseCommit).toBe(commit);
    expect((await readQualityRecord(changeDir)).opt).toMatchObject({ reason: 'Small change.' });
    const before = await fs.readFile(path.join(changeDir, QUALITY_FILE));
    await expect(transactQualityRecord(changeDir, current => ({ ...current, opt: null }), {
      beforeReplace: async () => { throw new Error('simulated interruption'); },
    })).rejects.toThrow('simulated interruption');
    expect(await fs.readFile(path.join(changeDir, QUALITY_FILE))).toEqual(before);
    expect((await fs.readdir(changeDir)).sort()).toEqual(['.quality-state.json', QUALITY_FILE, 'elements']);
    expect(await fs.readFile(path.join(changeDir, '.quality-state.json'))).toEqual(legacySnapshot);
  });

  const git = async (...args: string[]) => (await execFileAsync('git', args, { cwd: root })).stdout.trim();
  function boundRecord(change: string | undefined, content: string) {
    return renderDesignRecord({
      metadata: { entity: 'confirmed-design-record', semanticModelFingerprint: 'f'.repeat(64), ...(change ? { change } : {}) },
      payload: { schemaVersion: 4, context: 'change', relatedIdentities: [], entries: [{ identity: 'ruling', nature: 'normative', decision: 'accepted', content }],
        structure: { elements: [], relationships: [], elementKinds: [], relationshipKinds: [] } },
      baseline: { modelState: 'present', objects: {} },
    });
  }

  it('rejects a symlinked .xirang/changes parent before creating Quality storage', async () => {
    const changesDir = path.join(root, '.xirang', 'changes');
    const outsideDir = path.join(root, 'outside');
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.mkdir(outsideDir);
    await fs.symlink(outsideDir, changesDir, 'junction');

    await expect(transactQualityRecord(changeDir, current => current))
      .rejects.toMatchObject({ code: 'QUALITY_PATH_UNSAFE' });
    await expect(fs.access(path.join(outsideDir, 'c1'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it.each([3, 4, 5, 6])('rejects v%s .quality.json explicitly without changing its bytes', async version => {
    const file = path.join(changeDir, QUALITY_FILE);
    const v3Bytes = Buffer.from(JSON.stringify({ schemaVersion: version, changeId: 'c1', revision: 0, reviews: [], opt: null, seal: null }, null, 2));
    await fs.writeFile(file, v3Bytes);
    await expect(readQualityRecord(changeDir)).rejects.toMatchObject({ code: 'QUALITY_RECORD_VERSION_UNSUPPORTED' });
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'QUALITY_RECORD_VERSION_UNSUPPORTED' });
    expect(await fs.readFile(file)).toEqual(v3Bytes);
  });

  it('does not read legacy files and fails closed for malformed or mismatched JSON', async () => {
    const legacyLog = Buffer.from('legacy log bytes\n');
    await fs.writeFile(path.join(changeDir, '.quality-log.jsonl'), legacyLog);
    expect(await loadQualityRecord(changeDir)).toBeUndefined();
    expect(await fs.readFile(path.join(changeDir, '.quality-log.jsonl'))).toEqual(legacyLog);
    await fs.writeFile(path.join(changeDir, QUALITY_FILE), '{broken');
    await expect(readQualityRecord(changeDir)).rejects.toMatchObject({ code: 'QUALITY_RECORD_MALFORMED' });
    await fs.writeFile(path.join(changeDir, QUALITY_FILE), JSON.stringify({ schemaVersion: 8, changeId: 'other', reviews: [], opt: null }));
    await expect(readQualityRecord(changeDir)).rejects.toMatchObject({ code: 'QUALITY_RECORD_CHANGE_MISMATCH' });
    await expect(readQualityRecord(path.join(root, 'outside'))).rejects.toBeInstanceOf(QualityEngineError);
  });
});

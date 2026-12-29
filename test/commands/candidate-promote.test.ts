import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runCLI } from '../helpers/run-cli.js';
import { createRecord, updateRecord } from '../../src/core/record/workspace.js';
import { readRecordSemanticContext } from '../../src/core/record/validator.js';
import { writeModel } from '../helpers/model-fixture.js';
import { initializeCandidate } from '../../src/core/candidate/workspace.js';
import { validateCandidate } from '../../src/core/candidate/validator.js';
import {
  promoteCandidate,
  recoverPendingCandidatePromotions,
} from '../../src/core/candidate/promotion.js';
import { SEMANTIC_DIRECTORY_JOURNAL, SEMANTIC_DIRECTORY_JOURNAL_VERSION, SEMANTIC_PARTITIONS } from '../../src/core/model/transaction.js';

async function exists(target: string): Promise<boolean> {
  return fs.lstat(target).then(() => true, () => false);
}

async function readCurrentModelTree(root: string): Promise<Map<string, Buffer>> {
  const files = new Map<string, Buffer>();
  const visit = async (directory: string): Promise<void> => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(target);
      else if (entry.isFile()) files.set(path.relative(root, target), await fs.readFile(target));
    }
  };
  for (const partition of SEMANTIC_PARTITIONS) await visit(path.join(root, '.xirang', 'model', partition));
  return files;
}

async function writeProvenance(root: string, candidate: string) {
  const record = await createRecord(root, 'promotion-source.md', {
    schemaVersion: 6, context: 'build',
    entries: [{ identity: 'intent', nature: 'normative', decision: 'accepted', content: 'Preserve the confirmed exception.' }],
  }, await readRecordSemanticContext(root));
  await fs.mkdir(path.join(candidate, 'records'));
  await fs.writeFile(path.join(candidate, 'records/promotion-source.md'), record.bytes);
  return record;
}

describe('Candidate promotion', () => {
  let root: string;
  let candidate: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-promote-'));
    await writeModel(path.join(root, '.xirang', 'model'), {
      elements: [{ identity: 'project.root', parent: null, definition: 'Candidate promotion test project.' }],
      relationshipKinds: [{ identity: 'invokes', definition: 'Source calls target.' }],
    });
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'extensions: []\n');
    await initializeCandidate(root, { kind: 'current' });
    candidate = path.join(root, '.xirang', 'candidate');
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('backs up the complete preimage and replaces the current Semantic Model exactly', async () => {
    const stale = path.join(root, '.xirang', 'model', 'relationships', 'stale', 'old.yaml');
    const oldKind = 'identity: old-kind\ndefinition: Source consumed target.\nrelationships: []\n';
    const ignored = path.join(root, '.xirang', 'model', 'views', 'x.md');
    const ignoredBytes = Buffer.from([0xff]);
    await fs.mkdir(path.dirname(ignored));
    await fs.writeFile(ignored, ignoredBytes);
    await fs.mkdir(path.dirname(stale), { recursive: true });
    await fs.writeFile(stale, oldKind);
    const validation = await validateCandidate(root);
    expect(validation.valid).toBe(true);

    const result = await promoteCandidate(root, validation.reviewDigest!, {
      now: () => new Date('2030-01-02T03:04:05.000Z'),
    });

    expect(result.reviewDigest).toBe(validation.reviewDigest);
    expect(await exists(candidate)).toBe(false);
    expect(await exists(path.dirname(stale))).toBe(false);
    const history = path.join(root, result.historyPath);
    expect(await fs.readFile(path.join(history, 'previous', 'relationships', 'stale', 'old.yaml'), 'utf8'))
      .toBe(oldKind);
    expect(await fs.readFile(ignored)).toEqual(ignoredBytes);
    expect(await fs.readFile(path.join(history, 'build.md'), 'utf8')).toBe('\n');
    expect(await exists(path.join(history, 'candidate'))).toBe(false);
    const historyEntries = await fs.readdir(history);
    expect(historyEntries.sort()).toEqual(['build.md', 'previous', 'promotion.yaml']);
    const manifest = await fs.readFile(path.join(history, 'promotion.yaml'), 'utf8');
    expect(manifest).toContain(`reviewDigest: ${validation.reviewDigest}`);
    expect(manifest).toMatch(/^previousSemanticModelFingerprint: [a-f0-9]{64}$/m);
    for (const partition of SEMANTIC_PARTITIONS) expect(manifest).toContain(`previous/${partition}`);
    expect(await exists(path.join(history, 'previous', 'views'))).toBe(false);
    expect(manifest).not.toContain('views:');
    expect(manifest).not.toContain('candidate:');
    expect(manifest).not.toContain(root);
  });

  it('promotes the first Semantic Model using the reviewed digest', async () => {
    await fs.rm(path.join(root, '.xirang', 'model'), { recursive: true, force: true });
    const validation = await validateCandidate(root);

    expect(validation.diff!.summary.ADDED).toBeGreaterThan(0);

    await fs.appendFile(path.join(root, '.xirang', 'config.yaml'), 'hooks: {build.after: [promoted]}\n');
    const result = await runCLI(['candidate', 'promote', '--digest', validation.reviewDigest!, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    const response = JSON.parse(result.stdout);
    expect(response.data).toHaveProperty('historyPath');
    expect(response.data).not.toHaveProperty('hooks');
    expect(response.guidance).toEqual([{ point: 'build.after', sections: [
      { source: 'project hooks', kind: 'inline', content: 'promoted' },
    ] }]);

    expect(await exists(candidate)).toBe(false);
    for (const partition of SEMANTIC_PARTITIONS) {
      expect(await exists(path.join(root, '.xirang', 'model', partition))).toBe(true);
    }
  });

  it('does not deliver build.after when the confirmed Candidate digest is stale', async () => {
    const { reviewDigest } = await validateCandidate(root);
    await fs.appendFile(path.join(root, '.xirang', 'config.yaml'), 'hooks: {build.after: [promoted]}\n');
    await fs.writeFile(path.join(candidate, 'build.md'), 'Updated after confirmation\n');
    const result = await runCLI(['candidate', 'promote', '--digest', reviewDigest!, '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const response = JSON.parse(result.stdout);
    expect(response.success).toBe(false);
    expect(response).not.toHaveProperty('guidance');
    expect(await exists(candidate)).toBe(true);
  });

  it.each([false, true])('restores absence and permits retry after a failed first promotion (journal fallback: %s)', async (forceRecovery) => {
    const current = path.join(root, '.xirang', 'model');
    await fs.rm(current, { recursive: true });
    const { reviewDigest } = await validateCandidate(root);
    expect(reviewDigest).toBeDefined();
    const builds = path.join(root, '.xirang', 'history', 'builds');

    await expect(promoteCandidate(root, reviewDigest!, {
      transactionFilesystem: {
        rename: async (source, target) => {
          if (target === path.join(current, 'relationships')) throw new Error('injected first promotion failure');
          await fs.rename(source, target);
        },
        ...(forceRecovery ? { rmdir: async () => { throw new Error('injected local rollback failure'); } } : {}),
      },
    })).rejects.toThrow(/injected first promotion failure/);

    if (forceRecovery) await recoverPendingCandidatePromotions(root);
    await expect(fs.lstat(current)).rejects.toMatchObject({ code: 'ENOENT' });
    expect(await fs.readdir(builds).catch(() => [])).toEqual([]);
    expect(await validateCandidate(root)).toMatchObject({ valid: true, reviewDigest });
    await expect(promoteCandidate(root, reviewDigest!)).resolves.toMatchObject({ reviewDigest });
  });

  it.each(['build.md', 'candidate.yaml', 'relationships/invokes.yaml', 'records/promotion-source.md'])('rejects stale %s bytes without changing the current Semantic Model or history', async (file) => {
    const record = file === 'records/promotion-source.md' ? await writeProvenance(root, candidate) : undefined;
    const validation = await validateCandidate(root);
    const before = await readCurrentModelTree(root);
    const original = await fs.readFile(path.join(candidate, file), 'utf8');
    const edited = file === 'build.md' ? 'changed section\n'
      : file === 'candidate.yaml' ? original.replace(/createdAt: .+/, 'createdAt: 2030-01-01T00:00:00.000Z')
      : file === 'relationships/invokes.yaml' ? original.replace('calls', 'contacts')
      : original.replace('Preserve', 'Retain');
    expect(edited).not.toBe(original);
    await fs.writeFile(path.join(candidate, file), edited);

    await expect(promoteCandidate(root, validation.reviewDigest!)).rejects.toThrow(/digest mismatch/i);
    if (record) expect(await fs.readFile(record.absolutePath)).toEqual(record.bytes);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
    expect(await exists(path.join(root, '.xirang', 'history', 'builds'))).toBe(false);
  });

  it('reports digest mismatch when the model and build notes disappear but Candidate metadata remains', async () => {
    const reviewed = await validateCandidate(root);
    const before = await readCurrentModelTree(root);
    await fs.unlink(path.join(candidate, 'build.md'));
    for (const partition of SEMANTIC_PARTITIONS) {
      const directory = path.join(candidate, partition);
      for (const name of await fs.readdir(directory)) await fs.rm(path.join(directory, name), { recursive: true });
    }
    await expect(promoteCandidate(root, reviewed.reviewDigest!)).rejects.toThrow(/digest mismatch[\s\S]*CANDIDATE_FILE_MISSING/i);
    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(path.join(candidate, 'candidate.yaml'))).toBe(true);
    expect(await exists(path.join(root, '.xirang', 'history', 'builds'))).toBe(false);
  });

  it.each(['changed', 'missing'] as const)('promotes the reviewed snapshot without removing an active Record that is %s', async status => {
    const record = await writeProvenance(root, candidate);
    const reviewed = await validateCandidate(root);
    const current = record.bytes.toString('utf8').replace('Preserve', 'Keep');
    if (status === 'missing') await fs.rm(record.absolutePath);
    else await fs.writeFile(record.absolutePath, current);
    const promoted = await promoteCandidate(root, reviewed.reviewDigest!);
    expect(promoted.record).toEqual({ filename: path.basename(record.path), status });
    expect(await fs.readFile(path.join(root, promoted.historyPath, 'records/promotion-source.md'))).toEqual(record.bytes);
    if (status === 'missing') expect(await exists(record.absolutePath)).toBe(false);
    else expect(await fs.readFile(record.absolutePath, 'utf8')).toBe(current);
  });

  it('stops when the staging directory cannot distinguish two Candidate filenames', async () => {
    const partitions = path.join(root, 'aliased');
    await writeModel(partitions, {
      elements: [
        { identity: 'project.root', parent: null, definition: 'Candidate promotion test project.' },
        ...['alpha', 'beta'].map(identity => ({ identity, parent: 'project.root', definition: `${identity} definition.` })),
      ],
    });
    for (const partition of SEMANTIC_PARTITIONS) await fs.cp(path.join(partitions, partition), path.join(candidate, partition), { recursive: true });
    const review = await validateCandidate(root);
    expect(review.valid).toBe(true);
    const before = await readCurrentModelTree(root);
    const writeFile = fs.writeFile.bind(fs);
    // Both names resolve to one entry, as `A.md` and `a.md` do in a case-insensitive directory.
    const alias = vi.spyOn(fs, 'writeFile').mockImplementation((file, ...rest) => writeFile(
      String(file).includes('.candidate-promotion-') && path.basename(String(file)) === 'beta.md'
        ? path.join(path.dirname(String(file)), 'alpha.md') : file, ...rest));
    try {
      await expect(promoteCandidate(root, review.reviewDigest!)).rejects.toMatchObject({
        code: 'CANDIDATE_PATH_INVALID', message: expect.stringContaining('elements/beta.md'),
      });
    } finally { alias.mockRestore(); }
    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(path.join(candidate, 'elements', 'beta.md'))).toBe(true);
  });

  it('reports successful Record removal even if releasing the Record lock fails', async () => {
    const record = await writeProvenance(root, candidate);
    const review = await validateCandidate(root);
    const lock = path.join(root, '.xirang', '.record-write-lock');
    const rmdir = fs.rmdir.bind(fs);
    const release = vi.spyOn(fs, 'rmdir').mockImplementation(async (target, options) => {
      if (target === lock) throw new Error('injected release failure');
      await rmdir(target, options);
    });
    const warnings = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      const promoted = await promoteCandidate(root, review.reviewDigest!);
      expect(promoted.record).toEqual({ filename: path.basename(record.path), status: 'removed' });
      expect(await exists(record.absolutePath)).toBe(false);
      expect(await exists(lock)).toBe(true);
      expect(warnings).toHaveBeenCalledWith(expect.stringMatching(/record write lock.*injected release failure/i));
    } finally { release.mockRestore(); warnings.mockRestore(); }
  });

  it('serializes CLI cleanup against an overlapping Record update', async () => {
    const record = await writeProvenance(root, candidate);
    const filename = path.basename(record.path);
    const review = await validateCandidate(root);
    const patch = { entries: { upsert: [{ ...record.document.payload.entries[0], content: 'New revision' }] } };
    const context = await readRecordSemanticContext(root);
    const unlink = fs.unlink.bind(fs);
    let rival: unknown;
    const boundary = vi.spyOn(fs, 'unlink').mockImplementation(async file => {
      if (file === record.absolutePath) {
        rival = await updateRecord(root, filename, patch, context).catch(error => error);
      }
      await unlink(file);
    });
    try {
      const promoted = await promoteCandidate(root, review.reviewDigest!);
      expect(rival).toMatchObject({ code: 'RECORD_WRITE_BUSY' });
      expect(promoted.record).toEqual({ filename, status: 'removed' });
      expect(await exists(record.absolutePath)).toBe(false);
      expect(await fs.readFile(path.join(root, promoted.historyPath, 'records/promotion-source.md'))).toEqual(record.bytes);
    } finally {
      boundary.mockRestore();
    }
  });

  it('rejects Candidate revalidation failures before writing the Semantic Model', async () => {
    const validation = await validateCandidate(root);
    const before = await readCurrentModelTree(root);
    await fs.writeFile(path.join(candidate, 'build.md'), Buffer.from('invalid  \r\n'));

    await expect(promoteCandidate(root, validation.reviewDigest!)).rejects.toThrow(/validation failed/i);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
  });

  it.each(['build.md', 'candidate.yaml', 'records/promotion-source.md'])('rolls back after post-write digest revalidation detects concurrent %s changes', async (file) => {
    const record = file === 'records/promotion-source.md' ? await writeProvenance(root, candidate) : undefined;
    const original = await fs.readFile(path.join(candidate, file), 'utf8');
    const modified = file === 'build.md' ? 'concurrent change\n'
      : file === 'candidate.yaml' ? original.replace(/createdAt: .+/, 'createdAt: 2030-01-01T00:00:00.000Z')
      : original.replace('Preserve', 'Retain');
    const validation = await validateCandidate(root);
    const before = await readCurrentModelTree(root);

    await expect(promoteCandidate(root, validation.reviewDigest!, {
      transactionFilesystem: {
        rename: async (source, target) => {
          await fs.rename(source, target);
          if (target === path.join(root, '.xirang', 'model', 'relationships')
            && source.includes('.candidate-promotion-')
            && !source.includes('.backup-')) {
            const build = path.join(path.dirname(source), 'candidate', file);
            await fs.writeFile(build, modified);
          }
        },
      },
    })).rejects.toThrow(/digest mismatch during promotion/i);
    if (record) expect(await fs.readFile(record.absolutePath)).toEqual(record.bytes);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
    expect(await fs.readFile(path.join(candidate, file), 'utf8')).toBe(modified);
    expect(await fs.readdir(path.join(root, '.xirang', 'history', 'builds')).catch(() => [])).toEqual([]);
  });

  it('rejects and preserves files added after target installation', async () => {
    const validation = await validateCandidate(root);
    const before = await readCurrentModelTree(root);

    await expect(promoteCandidate(root, validation.reviewDigest!, {
      transactionFilesystem: {
        rename: async (source, target) => {
          await fs.rename(source, target);
          if (target === path.join(root, '.xirang', 'model', 'relationships')
            && source.includes('.candidate-promotion-')
            && !source.includes('.backup-')) {
            await fs.writeFile(path.join(target, 'unreviewed.txt'), 'late model edit\n');
          }
        },
      },
    })).rejects.toThrow(/does not exactly match/i);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
    const recoveryRoot = path.join(root, '.xirang', 'history', 'recovery');
    const recoveryEntry = (await fs.readdir(recoveryRoot))[0];
    expect(await fs.readFile(path.join(recoveryRoot, recoveryEntry, 'relationships', 'unreviewed.txt'), 'utf8'))
      .toBe('late model edit\n');
  });

  it('rejects concurrent model edits and preserves them outside Candidate history', async () => {
    const validation = await validateCandidate(root);
    const concurrent = path.join(root, '.xirang', 'model', 'relationships', 'concurrent.txt');
    let injected = false;

    await expect(promoteCandidate(root, validation.reviewDigest!, {
      transactionFilesystem: {
        stat: async (target) => {
          if (!injected && target === path.join(root, '.xirang', 'model', 'elements')) {
            injected = true;
            await fs.writeFile(concurrent, 'concurrent model edit\n');
          }
          return fs.stat(target);
        },
      },
    })).rejects.toThrow(/changed while promotion was preparing/i);

    expect(await fs.readFile(concurrent, 'utf8')).toBe('concurrent model edit\n');
    expect(await exists(candidate)).toBe(true);
    expect(await fs.readdir(path.join(root, '.xirang', 'history', 'builds')).catch(() => [])).toEqual([]);
  });

  it.each([false, true])('excludes init and promote during a live promotion (first build: %s)', async first => {
    const record = await writeProvenance(root, candidate);
    const model = path.join(root, '.xirang', 'model');
    if (first) await fs.rm(model, { recursive: true });
    const { reviewDigest } = await validateCandidate(root);
    let checkedContention = false;
    const result = await promoteCandidate(root, reviewDigest!, {
      transactionFilesystem: {
        rename: async (from, to) => {
          await fs.rename(from, to);
          if (to !== path.join(model, 'relationships') || checkedContention) return;
          checkedContention = true;
          for (const args of [['init', '--clean'], ['promote', '--digest', reviewDigest!]]) {
            const base = 'Cannot write the Candidate because another write may still be running';
            const message = (args[0] === 'promote' ? `${base}; no active Build Record was removed` : base) + '.';
            const json = await runCLI(['candidate', ...args, '--json'], { cwd: root });
            const text = await runCLI(['candidate', ...args], { cwd: root });
            expect(json).toMatchObject({ exitCode: 1, stderr: '' });
            expect(JSON.parse(json.stdout)).toEqual({ success: false, diagnostics: [{
              code: 'CANDIDATE_WRITE_BUSY', level: 'error', scope: { kind: 'command', ref: `candidate ${args[0]}` }, message,
            }] });
            expect(text).toMatchObject({ exitCode: 1, stdout: '', stderr: `error[CANDIDATE_WRITE_BUSY] ${message}\n` });
          }
          expect(await fs.readFile(record.absolutePath)).toEqual(record.bytes);
        },
      },
    });
    expect(checkedContention).toBe(true);
    expect(await exists(candidate)).toBe(false);
    expect(await exists(path.join(model, 'elements', 'project.root.md'))).toBe(true);
    expect(await fs.readFile(path.join(root, result.historyPath, 'records', 'promotion-source.md'))).toEqual(record.bytes);
    expect(await exists(record.absolutePath)).toBe(false);
    await expect(initializeCandidate(root, { kind: 'current' })).resolves.toMatchObject({ active: true });
  });

  it.each(['committed', 'marker-only', 'marker-removed'])('keeps promoted history across interrupted cleanup (%s)', async state => {
    const record = await writeProvenance(root, candidate);
    const { reviewDigest } = await validateCandidate(root);
    const rm = fs.rm;
    let staging = '';
    const interrupt = vi.spyOn(fs, 'rm').mockImplementation(async (target, options) => {
      if (typeof target === 'string' && path.basename(target).startsWith('.candidate-promotion-')) {
        staging = target;
        throw new Error('interrupted cleanup');
      }
      return rm(target, options);
    });
    const result = await promoteCandidate(root, reviewDigest!).finally(() => interrupt.mockRestore());
    expect(staging).not.toBe('');
    const marker = path.join(staging, 'candidate-promotion.json');
    const frozen = path.join(staging, 'candidate');
    if (state === 'marker-removed') {
      expect(await exists(marker)).toBe(false);
      await fs.unlink(path.join(staging, SEMANTIC_DIRECTORY_JOURNAL));
    } else {
      await fs.writeFile(marker, JSON.stringify({ schemaVersion: 1, historyPath: result.historyPath, reviewDigest }));
      if (state === 'marker-only') {
        await fs.unlink(path.join(staging, SEMANTIC_DIRECTORY_JOURNAL));
        await fs.rm(frozen, { recursive: true });
      }
    }
    await recoverPendingCandidatePromotions(root);
    expect(await exists(staging)).toBe(false);
    expect(await exists(candidate)).toBe(false);
    expect(await fs.readFile(path.join(root, result.historyPath, 'records', 'promotion-source.md'))).toEqual(record.bytes);
    expect(await exists(path.join(root, result.historyPath, 'previous', 'elements'))).toBe(true);
  });

  it('retries a blocked Candidate restore after rollback and interrupted recovery', async () => {
    const record = await writeProvenance(root, candidate);
    const { reviewDigest } = await validateCandidate(root);
    const before = await readCurrentModelTree(root);
    const rename = fs.rename;
    const busy = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (to === candidate) throw Object.assign(new Error('restore busy'), { code: 'EBUSY' });
      return rename(from, to);
    });
    try {
      await expect(promoteCandidate(root, reviewDigest!, {
        transactionFilesystem: { rename: async () => { throw new Error('stop installation'); } },
      })).rejects.toMatchObject({ code: 'EBUSY' });
      await expect(recoverPendingCandidatePromotions(root)).rejects.toMatchObject({ code: 'EBUSY' });
    } finally {
      busy.mockRestore();
    }
    await recoverPendingCandidatePromotions(root);
    expect((await validateCandidate(root)).reviewDigest).toBe(reviewDigest);
    expect(await fs.readFile(record.absolutePath)).toEqual(record.bytes);
    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await fs.readdir(path.join(root, '.xirang', 'history', 'builds'))).toEqual([]);
  });

  it.skipIf(process.platform === 'win32').each([false, true])('leaves Candidate permissions unchanged (promotion fails: %s)', async fail => {
    const build = path.join(candidate, 'build.md');
    const elements = path.join(candidate, 'elements');
    const linked = path.join(root, 'linked-build.md');
    await fs.link(build, linked);
    await fs.chmod(build, 0o600);
    await fs.chmod(elements, 0o700);
    const mode = async (target: string) => (await fs.stat(target)).mode & 0o777;
    const { reviewDigest } = await validateCandidate(root);
    const promotion = promoteCandidate(root, reviewDigest!, fail ? {
      transactionFilesystem: { rename: async () => { throw new Error('stop installation'); } },
    } : {});
    if (fail) {
      await expect(promotion).rejects.toThrow('stop installation');
      expect(await mode(build)).toBe(0o600);
      expect(await mode(elements)).toBe(0o700);
    } else {
      await promotion;
    }
    expect(await mode(linked)).toBe(0o600);
  });

  it('preserves recovered Candidate when an active Candidate already exists', async () => {
    const staging = path.join(root, '.xirang', '.candidate-promotion-active-exists');
    const frozen = path.join(staging, 'candidate');
    for (const partition of SEMANTIC_PARTITIONS) await fs.mkdir(path.join(frozen, partition), { recursive: true });
    await fs.writeFile(path.join(frozen, 'build.md'), 'recovered candidate\n');
    await fs.writeFile(path.join(staging, 'candidate-promotion.json'), `${JSON.stringify({
      schemaVersion: 1,
      historyPath: '.xirang/history/builds/active-exists',
      reviewDigest: 'b'.repeat(64),
    }, null, 2)}\n`);

    const outside = path.join(root, 'outside');
    const recovery = path.join(root, '.xirang', 'history', 'recovery');
    await fs.mkdir(outside);
    await fs.mkdir(path.dirname(recovery), { recursive: true });
    await fs.symlink(outside, recovery, process.platform === 'win32' ? 'junction' : 'dir');
    await expect(recoverPendingCandidatePromotions(root)).rejects.toMatchObject({ code: 'CANDIDATE_PATH_INVALID' });
    expect(await fs.readdir(outside)).toEqual([]);
    expect(await fs.readFile(path.join(frozen, 'build.md'), 'utf8')).toBe('recovered candidate\n');
    await fs.unlink(recovery);
    await recoverPendingCandidatePromotions(root);

    expect(await exists(candidate)).toBe(true);
    expect(await exists(staging)).toBe(false);
    expect(await fs.readFile(path.join(
      root,
      '.xirang',
      'history',
      'recovery',
      '.candidate-promotion-active-exists',
      'candidate',
      'build.md',
    ), 'utf8')).toBe('recovered candidate\n');
  });

  it('rejects a recovery staging directory linked outside the workspace', async () => {
    const before = await readCurrentModelTree(root);
    const { reviewDigest } = await validateCandidate(root);
    const outside = path.join(root, 'outside');
    await fs.mkdir(outside);
    await fs.writeFile(path.join(outside, 'sentinel'), 'leave untouched\n');
    const staging = path.join(root, '.xirang', '.candidate-promotion-linked');
    await fs.symlink(outside, staging, process.platform === 'win32' ? 'junction' : 'dir');

    await expect(promoteCandidate(root, reviewDigest!)).rejects.toMatchObject({ code: 'CANDIDATE_PATH_INVALID', path: staging });
    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await validateCandidate(root)).toMatchObject({ valid: true, reviewDigest });
    expect(await fs.readFile(path.join(outside, 'sentinel'), 'utf8')).toBe('leave untouched\n');
  });

  it('recovers an interrupted directory swap from its durable journal', async () => {
    const before = await readCurrentModelTree(root);
    const staging = path.join(root, '.xirang', '.candidate-promotion-interrupted');
    const backup = path.join(staging, '.backup-interrupted');
    const historyPath = '.xirang/history/builds/interrupted';
    await fs.mkdir(backup, { recursive: true });
    await fs.writeFile(path.join(staging, 'candidate-promotion.json'), `${JSON.stringify({
      schemaVersion: 1,
      historyPath,
      reviewDigest: 'a'.repeat(64),
    }, null, 2)}\n`);
    await fs.writeFile(path.join(staging, SEMANTIC_DIRECTORY_JOURNAL), `${JSON.stringify({
      schemaVersion: SEMANTIC_DIRECTORY_JOURNAL_VERSION,
      state: 'prepared',
      semanticModelFingerprint: 'a'.repeat(64),
      targetFingerprint: 'b'.repeat(64),
      targetFingerprints: Object.fromEntries(SEMANTIC_PARTITIONS.map(partition => [partition, 'c'.repeat(64)])),
      backupDirectory: '.backup-interrupted',
      existed: Object.fromEntries(SEMANTIC_PARTITIONS.map(partition => [partition, true])),
      currentModelRootAbsent: false,
    }, null, 2)}\n`);
    await fs.rename(candidate, path.join(staging, 'candidate'));
    for (const partition of SEMANTIC_PARTITIONS) {
      await fs.rename(path.join(root, '.xirang', 'model', partition), path.join(backup, partition));
    }
    await fs.mkdir(path.join(root, '.xirang', 'model', 'elements'), { recursive: true });
    await fs.writeFile(path.join(root, '.xirang', 'model', 'elements', 'partial.md'), 'partial\n');
    await fs.mkdir(path.join(root, ...historyPath.split('/')), { recursive: true });
    const outside = path.join(root, 'outside');
    const recovery = path.join(root, '.xirang', 'history', 'recovery', path.basename(staging));
    await fs.mkdir(outside);
    await fs.mkdir(path.dirname(recovery));
    await fs.symlink(outside, recovery, process.platform === 'win32' ? 'junction' : 'dir');
    await expect(recoverPendingCandidatePromotions(root)).rejects.toMatchObject({ code: 'CANDIDATE_PATH_INVALID' });
    expect(await fs.readdir(outside)).toEqual([]);
    await fs.unlink(recovery);
    await recoverPendingCandidatePromotions(root);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
    expect(await exists(staging)).toBe(false);
    expect(await exists(path.join(root, ...historyPath.split('/')))).toBe(false);
    expect(await fs.readFile(path.join(
      root,
      '.xirang',
      'history',
      'recovery',
      '.candidate-promotion-interrupted',
      'elements',
      'partial.md',
    ), 'utf8')).toBe('partial\n');
  });

  it.each([[1, true], [1, false], [2, true], [2, false]] as const)(
    'preserves unsupported promotion journal v%s and its data (promotion marker present: %s)', async (version, hasMarker) => {
    const workspace = path.join(root, '.xirang');
    const current = path.join(workspace, 'model');
    const staging = path.join(workspace, '.candidate-promotion-legacy');
    const backup = path.join(staging, '.backup-preimage');
    const history = path.join(workspace, 'history', 'builds', 'interrupted');
    const previous = path.join(history, 'previous');
    const partitions = [...SEMANTIC_PARTITIONS, 'metamodel', ...(version === 1 ? ['views'] : [])];
    await fs.mkdir(path.join(current, 'metamodel'));
    await fs.writeFile(path.join(current, 'metamodel', 'project.md'), '---\nentity: element-kind\nidentity: project\nroot: true\n---\n');
    if (version === 1) {
      await fs.mkdir(path.join(current, 'views'));
      await fs.writeFile(path.join(current, 'views', 'demo-view.md'), '---\nentity: authored-view\nidentity: demo-view\ninclude: [project.root]\n---\n');
    }
    await fs.mkdir(backup, { recursive: true });
    await fs.mkdir(previous, { recursive: true });
    await fs.cp(candidate, path.join(staging, 'candidate'), { recursive: true });
    for (const partition of partitions) {
      await fs.rename(path.join(current, partition), path.join(backup, partition));
      await fs.cp(path.join(backup, partition), path.join(staging, partition), { recursive: true });
      await fs.cp(path.join(backup, partition), path.join(previous, partition), { recursive: true });
    }
    const fingerprint = 'a'.repeat(64);
    const journal = path.join(staging, SEMANTIC_DIRECTORY_JOURNAL);
    await fs.writeFile(journal, JSON.stringify({
      schemaVersion: version,
      state: hasMarker ? 'prepared' : 'committed',
      ...(version === 1 ? { formalFingerprint: fingerprint, formalRootAbsent: false }
        : { semanticModelFingerprint: fingerprint, currentModelRootAbsent: false }),
      targetFingerprint: fingerprint,
      targetFingerprints: Object.fromEntries(partitions.map(partition => [partition, fingerprint])),
      backupDirectory: path.basename(backup),
      existed: Object.fromEntries(partitions.map(partition => [partition, true])),
    }));
    if (hasMarker) await fs.writeFile(path.join(staging, 'candidate-promotion.json'), JSON.stringify({
      schemaVersion: 1, historyPath: '.xirang/history/builds/interrupted', reviewDigest: fingerprint,
    }));
    // Even earlier staging directories must not be cleaned before the version check.
    await fs.mkdir(path.join(workspace, '.candidate-promotion-abandoned'));
    const workspaceSnapshot = async () => Promise.all((await fs.readdir(workspace, { recursive: true })).sort().map(async entry => {
      const file = path.join(workspace, entry);
      return [entry, (await fs.stat(file)).isFile() ? await fs.readFile(file) : null];
    }));
    const before = await workspaceSnapshot();

    for (const args of [['init', '--clean'], ['promote', '--digest', fingerprint]]) {
      const result = await runCLI(['candidate', ...args, '--json'], { cwd: root });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{
        code: 'MODEL_TRANSACTION_VERSION_UNSUPPORTED', level: 'error', message: expect.stringContaining(`version \`${version}\` is unsupported`),
        suggestion: expect.stringContaining('Use the CLI version that created the journal to complete recovery before upgrading.'),
      }] });
      expect(await workspaceSnapshot()).toEqual(before);
    }
  });

  it('rolls back Semantic Model writes and removes incomplete history when the transaction fails', async () => {
    await fs.writeFile(path.join(candidate, 'relationships', 'index.yaml'), 'identity: indexes\ndefinition: Source indexes target.\nrelationships: []\n');
    const validation = await validateCandidate(root);
    expect(validation.valid).toBe(true);
    const before = await readCurrentModelTree(root);

    await expect(promoteCandidate(root, validation.reviewDigest!, {
      transactionFilesystem: {
        rename: async (source, target) => {
          if (target === path.join(root, '.xirang', 'model', 'elements')
            && source.includes('.candidate-promotion-')
            && !source.includes('.backup-')) {
            throw Object.assign(new Error('injected transaction failure'), { code: 'EIO' });
          }
          return fs.rename(source, target);
        },
      },
    })).rejects.toThrow(/injected transaction failure/);

    expect(await readCurrentModelTree(root)).toEqual(before);
    expect(await exists(candidate)).toBe(true);
    const builds = path.join(root, '.xirang', 'history', 'builds');
    expect(await fs.readdir(builds).catch(() => [])).toEqual([]);
  });
});

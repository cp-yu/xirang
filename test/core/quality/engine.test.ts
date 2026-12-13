import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import {
  QUALITY_FILE,
  assertOptStart,
  latestEffectiveClarification,
  QualityEngineError,
  readQualityRecord,
  readQualityRecordStatus,
  readQualitySeal,
  recordQualityOpt,
  recordQualityReview,
  recordQualitySeal,
  transactQualityRecord,
} from '../../../src/core/quality/engine.js';
import { fixtureReview, removeTempDir } from '../../helpers/quality-fixture.js';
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

  it.runIf(process.platform !== 'win32')('classifies uncommitted links by their own Git path', async () => {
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
      code: 'DIRTY_BASELINE', diagnostics: [{ path: 'external' }, { path: 'external-record' }],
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
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'DIRTY_BASELINE', diagnostics: [{ path: 'outside work' }] });
    expect((await readQualityRecordStatus(changeDir, root)).qualityStatus).toBe('missing');
    const saved = await recordBaseline(root, changeDir, true);
    expect(saved.baseCommit).toBe(commit);
    expect(await fs.readFile(file, 'utf8')).toBe('user edits');
    await execFileAsync('git', ['commit', '--allow-empty', '-qm', 'advance'], { cwd: root });
    expect(await recordBaseline(root, changeDir)).toEqual(saved);
    await execFileAsync('git', ['switch', '-qc', 'different-checkout-branch'], { cwd: root });
    await expect(recordBaseline(root, changeDir)).rejects.toMatchObject({ code: 'BASELINE_CHECKOUT_MISMATCH' });
    expect(await readQualityRecord(changeDir)).toMatchObject({ baseline: saved });
  });

  it('locks before rechecking, preserves concurrent opinions on retry and rolls back interrupted replacement', async () => {
    const legacySnapshot = Buffer.from('legacy snapshot bytes\n');
    await fs.writeFile(path.join(changeDir, '.quality-state.json'), legacySnapshot);
    await recordBaseline(root, changeDir);
    const first = fixtureReview(root, changeDir, commit);
    const other = { ...first, scope: { dimensions: ['completeness'] } };
    await recordQualityReview({ ...first, async checkReview(context, record) {
      await first.checkReview(context, record);
      await expect(recordQualityReview(other)).rejects.toMatchObject({ code: 'QUALITY_RECORD_LOCKED' });
    } });
    await recordQualityReview(other);
    expect((await readQualityRecord(changeDir)).reviews.map(r => 'scope' in r && r.scope)).toEqual([first.scope, other.scope]);
    await rejectUnchanged(() => recordQualityReview({ ...first, async checkReview() {
      throw new QualityEngineError('REVIEW_CONTEXT_MISMATCH', 'HEAD changed.');
    } }), 'REVIEW_CONTEXT_MISMATCH');
    const before = await fs.readFile(path.join(changeDir, QUALITY_FILE));
    await expect(transactQualityRecord(changeDir, current => ({ ...current, reviews: [] }), {
      beforeReplace: async () => { throw new Error('simulated interruption'); },
    })).rejects.toThrow('simulated interruption');
    expect(await fs.readFile(path.join(changeDir, QUALITY_FILE))).toEqual(before);
    expect((await fs.readdir(changeDir)).sort()).toEqual(['.quality-state.json', QUALITY_FILE, 'elements']);
    expect(await fs.readFile(path.join(changeDir, '.quality-state.json'))).toEqual(legacySnapshot);
  });

  it('retains interleaved partial results and conflicting judgments on one commit without deducing resolution', async () => {
    await recordBaseline(root, changeDir);
    const branch = (parent: string, name: string) => git('commit-tree', `${commit}^{tree}`, '-p', parent, '-m', name);
    const b1 = await branch(commit, 'one');
    const b2 = await branch(commit, 'two');
    const b3 = await branch(commit, 'three');
    const c = await branch(b2, 'four');
    await incremental(b2, 'PASS', true);
    await incremental(c, 'PASS', true);
    await incremental(b1, 'FAIL', true);
    await incremental(b3, 'PASS', true);
    expect((await readQualityRecordStatus(changeDir, root)).status).toBe('needs_review');
    await review(commit, ['CRITICAL [input] Incorrect.'], 'FAIL');
    const next = await recordQualityReview({ ...fixtureReview(root, changeDir, commit), scope: { dimensions: ['completeness'] } });
    expect(next.reviews.map(r => 'reviewContext' in r && [r.reviewContext.commit, r.result])).toEqual([
      [b2, 'PASS'], [c, 'PASS'], [b1, 'FAIL'], [b3, 'PASS'], [commit, 'FAIL'], [commit, 'PASS'],
    ]);
    expect(next.reviews[4]).toMatchObject({ scope: { dimensions: ['correctness'] }, findings: ['CRITICAL [input] Incorrect.'] });
    expect((await readQualityRecordStatus(changeDir, root)).status).toBe('needs_optimize');
  });

  const question = 'QUESTION [design D1: Check supported inputs.] Include optional inputs?';
  const sealAt = (commit: string) => ({ commit, canRun: true, testsExpectedToPass: true, testScope: 'supported inputs', assessment: 'Verified.' });
  const location = () => ({ changeDir, projectRoot: root });
  const git = async (...args: string[]) => (await execFileAsync('git', args, { cwd: root })).stdout.trim();
  const commitPaths = async (...paths: string[]) => {
    await git('add', '-A', '--', ...paths);
    await git('commit', '-qm', 'test edit');
    return git('rev-parse', 'HEAD');
  };
  const revise = async (content: string, file = path.join(changeDir, 'design.md')) => {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, content);
    return commitPaths(file);
  };
  const review = async (at: string, findings = [question], result: 'PASS' | 'FAIL' = 'PASS') => {
    const baseline = await recordBaseline(root, changeDir, true);
    return recordQualityReview({ ...fixtureReview(root, changeDir, baseline.baseCommit, at), result, findings });
  };
  const incremental = (at: string, result: 'PASS' | 'FAIL' = 'PASS', earlyPartial = false) => {
    const fixture = fixtureReview(root, changeDir, commit, at);
    return recordQualityReview({ ...fixture, result, scope: { dimensions: ['correctness'], subject: 'Selected behavior' },
      reviewContext: { ...fixture.reviewContext, reviewKind: 'incremental', earlyPartial, ...(earlyPartial ? { goals: ['G1'] } : {}) },
    });
  };
  const clarify = (basedOn: string, at: string, projectRoot = root) => recordQualityReview({
    changeDir, projectRoot, checkReview: fixtureReview(root, changeDir, commit).checkReview, reviewKind: 'clarification',
    commit: at, basedOn, result: 'PASS', summary: 'Clarified the reviewed reading.', findings: [],
  });
  const opinion = (summary: string, baseCommit: string, resultCommit = baseCommit) =>
    ({ baseCommit, resultCommit, summary, findings: [] });
  const deliver = (base: string, result = base, summary = 'inspection', reviewedCommit = commit) => recordQualityOpt({
    ...location(), reviewedCommit, disposition: 'delivered', opinions: [opinion(summary, base, result)],
  });
  const skip = () => recordQualityOpt({ ...location(), reviewedCommit: commit, disposition: 'not_performed', reason: 'No Opt.' });
  const seal = (at: string) => recordQualitySeal({ ...location(), seal: sealAt(at) });
  const rejectUnchanged = async (action: () => Promise<unknown>, code: string, message?: string) => {
    const file = path.join(changeDir, QUALITY_FILE);
    const before = await fs.readFile(file);
    await expect(action()).rejects.toMatchObject({ code, ...(message === undefined ? {} : { message }) });
    expect(await fs.readFile(file)).toEqual(before);
  };

  it('selects the terminal clarification by ancestry, not opinion order or a different full-change PASS', async () => {
    await review(commit);
    const b = await revise('Supported required inputs.');
    const c = await revise('Required inputs, excluding optional ones.');
    await clarify(commit, c);
    const recorded = await clarify(commit.toUpperCase(), b.toUpperCase());
    expect(recorded.reviews.at(-1)).toMatchObject({ basedOn: commit, commit: b });
    expect(await latestEffectiveClarification(recorded.reviews, root)).toMatchObject({ basedOn: commit, commit: c });
    const d = await revise('Another review.');
    const after = await review(d);
    expect(await latestEffectiveClarification(after.reviews, root)).toBeUndefined();
    await expect(assertOptStart(after, root, d, d)).resolves.toBeUndefined();
    for (const stale of [commit, b, d]) await rejectUnchanged(() => deliver(stale), 'OPT_COMMIT_SEQUENCE_INVALID');
    const selected = await deliver(c);
    expect(await latestEffectiveClarification(selected.reviews, root, selected.opt)).toMatchObject({ basedOn: commit, commit: c });
    expect((await seal(c)).seal?.commit).toBe(c);
  });

  it('checks the caller-selected full-change PASS and permits only its own clarification chain', async () => {
    await review(commit);
    const b = await revise('Supported inputs.');
    await incremental(b);
    await rejectUnchanged(() => deliver(b, b, 'inspection', b), 'FULL_CHANGE_REVIEW_REQUIRED');
    const d = await revise('Another review.');
    await review(d);
    await clarify(commit, b);
    await rejectUnchanged(() => deliver(b, b, 'inspection', d), 'OPT_COMMIT_SEQUENCE_INVALID');
    expect((await deliver(d, d, 'inspection', d)).opt).toMatchObject({ opinions: [{ reviewedCommit: d }] });
  });

  it('requires independent non-early Review of a changed delivery after clarification', async () => {
    await review(commit);
    const b = await revise('Required inputs.');
    await clarify(commit, b);
    const c = await revise('export const value = 2;', path.join(root, 'source.ts'));
    await deliver(b, c);
    await incremental(c, 'PASS', true);
    await rejectUnchanged(() => seal(c), 'POST_OPT_REVIEW_REQUIRED');
    await incremental(c);
    expect((await seal(c)).seal?.commit).toBe(c);
  });

  it('checks clarification ancestry and paths before an existing Opt disposition', async () => {
    await review(commit);
    await deliver(commit);
    await rejectUnchanged(() => clarify(commit, commit), 'CLARIFICATION_COMMIT_SEQUENCE_INVALID');
    const outside = await revise('Changed source.', path.join(root, 'source.ts'));
    await rejectUnchanged(() => clarify(commit, outside), 'CLARIFICATION_PATH_SCOPE_INVALID');
  });

  it.each(['no question', 'failed full-change', 'same commit', 'unrelated commit', 'outside code', 'sibling directory', 'not performed', 'delivered'] as const)(
    'rejects clarification without changing the record: %s', async scenario => {
      await review(commit, scenario === 'no question' ? [] : [question], scenario === 'failed full-change' ? 'FAIL' : 'PASS');
      let b: string;
      let base = commit;
      let code = 'CLARIFICATION_PATH_SCOPE_INVALID';
      if (scenario === 'same commit' || scenario === 'unrelated commit') {
        b = commit;
        if (scenario === 'unrelated commit') {
          base = await revise('Reviewed descendant.');
          await review(base);
        }
        code = 'CLARIFICATION_COMMIT_SEQUENCE_INVALID';
      } else {
        b = await revise('Clarified wording.', scenario === 'outside code' ? path.join(root, 'source.ts') :
          scenario === 'sibling directory' ? path.join(path.dirname(changeDir), 'c1-old', 'design.md') : undefined);
      }
      if (['no question', 'failed full-change'].includes(scenario)) code = 'CLARIFICATION_FULL_CHANGE_REQUIRED';
      if (scenario === 'not performed' || scenario === 'delivered') {
        if (scenario === 'delivered') await deliver(commit);
        else await skip();
        code = 'CLARIFICATION_OPT_ALREADY_RECORDED';
      }
      await rejectUnchanged(() => clarify(base, b), code, code === 'CLARIFICATION_OPT_ALREADY_RECORDED'
        ? 'Clarification cannot be recorded after an Opt disposition. Do not reset Opt history; return to the applicable Review path.'
        : undefined);
    },
  );

  function boundRecord(change: string | undefined, content: string) {
    return renderDesignRecord({
      metadata: { entity: 'confirmed-design-record', semanticModelFingerprint: 'f'.repeat(64), ...(change ? { change } : {}) },
      payload: { schemaVersion: 4, context: 'change', relatedIdentities: [], entries: [{ identity: 'ruling', nature: 'normative', decision: 'accepted', content }],
        structure: { elements: [], relationships: [], elementKinds: [], relationshipKinds: [] } },
      baseline: { modelState: 'present', objects: {} },
    });
  }

  it.each(['into', 'out of', 'within'] as const)('checks both paths when Git is configured to detect renames %s the Change', async direction => {
    await git('config', 'diff.renames', 'true');
    const inside = path.join(changeDir, 'design.md');
    const outside = path.join(root, direction === 'into' ? 'source.ts' : 'moved.md');
    const from = direction === 'into' ? outside : inside;
    const to = direction === 'into' ? inside : direction === 'out of' ? outside : path.join(changeDir, '新设计.md');
    const a = direction === 'into' ? commit : await revise('Same content to rename.', inside);
    await review(a);
    await fs.rename(from, to);
    const b = await commitPaths(from, to);
    if (direction === 'within') expect((await clarify(a, b)).reviews.at(-1)).toMatchObject({ commit: b });
    else await rejectUnchanged(() => clarify(a, b), 'CLARIFICATION_PATH_SCOPE_INVALID');
  });

  it('accepts nested project paths but does not let diff.relative hide changes at the Git root', async () => {
    await git('config', 'diff.relative', 'true');
    const nested = path.join(root, 'project');
    changeDir = path.join(nested, '.xirang', 'changes', 'c1');
    await fs.mkdir(changeDir, { recursive: true });
    await review(commit);
    const b = await revise('Clarified inside the nested project.');
    expect((await clarify(commit, b, nested)).reviews.at(-1)).toMatchObject({ commit: b });
    const lookalike = path.join(root, '.xirang', 'changes', 'c1', 'design.md');
    const c = await revise('Outside the nested project.', lookalike);
    await rejectUnchanged(() => clarify(commit, c, nested), 'CLARIFICATION_PATH_SCOPE_INVALID');
  });

  it('does not let Git config ignore an outside gitlink', async () => {
    await git('config', 'diff.ignoreSubmodules', 'all');
    await review(commit);
    await git('update-index', '--add', '--cacheinfo', `160000,${commit},external`);
    await git('commit', '-qm', 'add outside gitlink');
    const b = await git('rev-parse', 'HEAD');
    await rejectUnchanged(() => clarify(commit, b), 'CLARIFICATION_PATH_SCOPE_INVALID');
  });

  it('reads a committed diff larger than the default Git child-process buffer', async () => {
    await review(commit);
    const blob = await git('rev-parse', 'HEAD:source.ts');
    const update = execFileAsync('git', ['update-index', '--index-info'], { cwd: root });
    update.child.stdin!.end(Array.from({ length: 4500 }, (_, idx) =>
      `100644 ${blob}\t.xirang/changes/c1/fixture-${idx}-${'a'.repeat(150)}.md\n`).join(''));
    await update;
    await git('commit', '-qm', 'commit large allowed path list');
    const b = await git('rev-parse', 'HEAD');
    expect((await clarify(commit, b)).reviews.at(-1)).toMatchObject({ commit: b });
  });

  it.each(['base', 'new', 'added'])('identifies the damaged revision in a nested Record diff (%s)', async side => {
    const nested = path.join(root, 'nested project');
    changeDir = path.join(nested, '.xirang', 'changes', 'c1');
    await fs.mkdir(changeDir, { recursive: true });
    const name = 'nested project/.xirang/records/ruling.md';
    const recordPath = path.join(root, name);
    const valid = boundRecord('c1', 'Keep');
    const broken = valid.replace('decision: accepted', 'decision: invalid');
    const line = broken.split('decision: invalid')[0].split('\n').length;
    const a = side === 'added' ? commit : await revise(side === 'base' ? broken : valid, recordPath);
    await review(a);
    const b = await revise(side === 'base' ? valid : broken, recordPath);
    await fs.writeFile(recordPath, valid);
    const file = path.join(changeDir, QUALITY_FILE);
    const before = await fs.readFile(file);
    await expect(clarify(a, b, nested)).rejects.toMatchObject({
      message: expect.stringContaining((side === 'base' ? a : b) + ':' + name + ':' + line + ':'),
      repair: { field: ['entries', 0, 'decision'], agentPrompt: expect.stringContaining('xirang record repair') },
    });
    expect(await fs.readFile(file)).toEqual(before);
    expect(await fs.readFile(recordPath, 'utf8')).toBe(valid);
  });

  it('reads committed bound Records larger than the default Git child-process buffer', async () => {
    const recordPath = path.join(root, '.xirang', 'records', 'ruling.md');
    const a = await revise(boundRecord('c1', 'a'.repeat(1024 * 1024)), recordPath);
    await review(a);
    const b = await revise(boundRecord('c1', 'b'.repeat(1024 * 1024)), recordPath);
    expect((await clarify(a, b)).reviews.at(-1)).toMatchObject({ commit: b, basedOn: a });
  });

  it.each(['add', 'update', 'delete', 'other owner', 'unbound', 'rebind', 'invalid Record', 'invalid filename', 'nonregular addition', 'nonregular replacement'] as const)(
    'checks active Record ownership and validity from both committed trees: %s', async scenario => {
      const recordPath = path.join(root, '.xirang', 'records', scenario === 'invalid filename' ? 'ruling.txt' : 'ruling.md');
      let a = commit;
      if (['update', 'delete', 'rebind', 'nonregular replacement'].includes(scenario)) {
        a = await revise(boundRecord(scenario === 'rebind' ? 'other' : 'c1', 'Original.'), recordPath);
      }
      await review(a);
      const wording = path.join(changeDir, 'design.md');
      await fs.writeFile(wording, 'Reviewed reading only.');
      await fs.mkdir(path.dirname(recordPath), { recursive: true });
      if (scenario === 'delete') await fs.unlink(recordPath);
      else await fs.writeFile(recordPath, scenario === 'invalid Record' ? 'Not a Design Record' : boundRecord(
        scenario === 'other owner' ? 'other' : scenario === 'unbound' ? undefined : 'c1', 'Clarified.'));
      let b: string;
      if (scenario === 'nonregular addition' || scenario === 'nonregular replacement') {
        const blob = await git('hash-object', '-w', recordPath);
        await git('add', '--', wording);
        // Put the valid Record bytes in a non-regular Git entry without creating a platform symlink.
        await git('update-index', '--add', '--cacheinfo', `120000,${blob},.xirang/records/ruling.md`);
        await git('commit', '-qm', 'commit a nonregular Record');
        b = await git('rev-parse', 'HEAD');
      } else b = await commitPaths(wording, recordPath);
      if (scenario === 'add' || scenario === 'update') {
        await fs.unlink(recordPath); // A missing working file cannot invalidate committed ownership.
        expect((await clarify(a, b)).reviews.at(-1)).toMatchObject({ commit: b, basedOn: a });
      } else {
        await fs.writeFile(recordPath, boundRecord('c1', 'Correct only in working copy.'));
        await rejectUnchanged(() => clarify(a, b), scenario === 'invalid Record' ? 'MALFORMED_DOCUMENT' : 'CLARIFICATION_PATH_SCOPE_INVALID');
      }
    },
  );

  it('requires an explicit Opt disposition and a valid full commit object, not a tag or abbreviation', async () => {
    await expect(seal(commit)).rejects.toMatchObject({ code: 'FULL_CHANGE_REVIEW_REQUIRED' });
    await review(commit);
    await rejectUnchanged(() => seal(commit), 'OPT_DISPOSITION_REQUIRED');
    await skip();
    await git('tag', '-a', 'release', '-m', 'release');
    const tag = await git('rev-parse', 'release');
    for (const invalid of [commit.slice(0, 8), tag]) await rejectUnchanged(() => seal(invalid), 'INVALID_GIT_COMMIT');
    await rejectUnchanged(() => seal('f'.repeat(commit.length)), 'GIT_COMMIT_NOT_FOUND');
    expect((await seal(commit)).seal?.commit).toBe(commit);
  });

  it('binds Seal to a reviewed descendant and preserves the last changed delivery across no-change work', async () => {
    await review(commit);
    const b = await revise('change');
    await deliver(commit, b, 'change');
    await deliver(b);
    await incremental(commit);
    await incremental(b, 'FAIL');
    expect((await readQualityRecordStatus(changeDir, root)).status).toBe('needs_review');
    await rejectUnchanged(() => seal(b), 'POST_OPT_REVIEW_REQUIRED');
    const c = await revise('correction');
    await rejectUnchanged(() => deliver(c, c, 'unchecked'), 'OPT_COMMIT_SEQUENCE_INVALID');
    await incremental(c);
    await incremental(commit);
    await rejectUnchanged(() => seal(b), 'SEAL_REVIEW_COMMIT_MISMATCH');
    await seal(c);
    expect((await readQualityRecordStatus(changeDir, root)).status).toBe('all_done');
    await rejectUnchanged(skip, 'OPT_ALREADY_DELIVERED');
    expect((await deliver(c, c, 'after-correction')).seal).toBeNull();
    await seal(c);
    const d = await revise('further implementation');
    await deliver(c, d, 'implementation');
    await rejectUnchanged(() => seal(d), 'POST_OPT_REVIEW_REQUIRED');
  });

  it('accepts an applicable PASS even when recorded before its matching Opt delivery', async () => {
    await review(commit);
    const result = await revise('delivery');
    await incremental(result);
    await deliver(commit, result);
    expect((await seal(result)).seal?.commit).toBe(result);
  });

  it('checks every opinion in a batch and rejects unrelated post-Opt commits', async () => {
    await review(commit);
    const b = await revise('delivery');
    const batch = (...opinions: ReturnType<typeof opinion>[]) => recordQualityOpt({
      ...location(), disposition: 'delivered', reviewedCommit: commit, opinions,
    });
    await batch(opinion('change', commit, b), opinion('inspection', b));
    expect((await readQualityRecordStatus(changeDir, root)).gaps).toContain('POST_OPT_REVIEW_REQUIRED');
    await rejectUnchanged(() => batch(opinion('valid', b), opinion('invalid', commit)), 'OPT_COMMIT_SEQUENCE_INVALID');
    const appended = await batch(opinion('inspection', b), opinion('inspection', b));
    if (appended.opt?.disposition !== 'delivered') throw new Error('expected delivered Opt');
    expect(new Set(appended.opt.opinions.map(item => item.opinionId)).size).toBe(4);
    const unrelated = await git('commit-tree', `${b}^{tree}`, '-m', 'rewritten root');
    await incremental(unrelated);
    await rejectUnchanged(() => seal(unrelated), 'POST_OPT_REVIEW_REQUIRED');
    await rejectUnchanged(() => deliver(unrelated, unrelated, 'replacement'), 'OPT_COMMIT_SEQUENCE_INVALID');
  });

  it.each(['canRun', 'testsExpectedToPass'] as const)('rejects a stored Seal with %s=false', async field => {
    await review(commit);
    await skip();
    await seal(commit);
    const file = path.join(changeDir, QUALITY_FILE);
    const record = JSON.parse(await fs.readFile(file, 'utf8'));
    record.seal[field] = false;
    await fs.writeFile(file, JSON.stringify(record));

    await expect(readQualityRecordStatus(changeDir, root)).rejects.toMatchObject({ code: 'INVALID_QUALITY_RECORD' });
    await expect(readQualitySeal(changeDir, root)).rejects.toMatchObject({ code: 'INVALID_QUALITY_RECORD' });
  });

  it('rejects a symlinked .xirang/changes parent before creating Quality storage', async () => {
    const changesDir = path.join(root, '.xirang', 'changes');
    const outsideDir = path.join(root, 'outside');
    await fs.rm(changesDir, { recursive: true, force: true });
    await fs.mkdir(outsideDir);
    await fs.symlink(outsideDir, changesDir, 'junction');

    await expect(transactQualityRecord(changeDir, current => current))
      .rejects.toMatchObject({ code: 'UNSAFE_SYMLINK' });
    await expect(fs.access(path.join(outsideDir, 'c1'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it.each([3, 4, 5])('rejects v%s .quality.json explicitly without changing its bytes', async version => {
    const file = path.join(changeDir, QUALITY_FILE);
    const v3Bytes = Buffer.from(JSON.stringify({ schemaVersion: version, changeId: 'c1', revision: 0, reviews: [], opt: null, seal: null }, null, 2));
    await fs.writeFile(file, v3Bytes);
    await expect(readQualityRecordStatus(changeDir, root)).rejects.toMatchObject({ code: 'UNSUPPORTED_QUALITY_VERSION' });
    await expect(recordQualityReview(fixtureReview(root, changeDir, commit))).rejects.toMatchObject({ code: 'UNSUPPORTED_QUALITY_VERSION' });
    expect(await fs.readFile(file)).toEqual(v3Bytes);
  });

  it('does not read legacy files and fails closed for malformed or mismatched JSON', async () => {
    const legacyLog = Buffer.from('legacy log bytes\n');
    await fs.writeFile(path.join(changeDir, '.quality-log.jsonl'), legacyLog);
    expect((await readQualityRecordStatus(changeDir, root)).qualityStatus).toBe('missing');
    expect(await fs.readFile(path.join(changeDir, '.quality-log.jsonl'))).toEqual(legacyLog);
    await fs.writeFile(path.join(changeDir, QUALITY_FILE), '{broken');
    await expect(readQualityRecord(changeDir)).rejects.toMatchObject({ code: 'MALFORMED_QUALITY_RECORD' });
    await fs.writeFile(path.join(changeDir, QUALITY_FILE), JSON.stringify({ schemaVersion: 6, changeId: 'other', reviews: [], opt: null, seal: null }));
    await expect(readQualityRecord(changeDir)).rejects.toMatchObject({ code: 'QUALITY_CHANGE_MISMATCH' });
    await expect(readQualityRecord(path.join(root, 'outside'))).rejects.toBeInstanceOf(QualityEngineError);
  });
});

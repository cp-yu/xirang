import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFile, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { runCLI } from '../helpers/run-cli.js';
import { removeTempDir } from '../helpers/quality-fixture.js';

const execFileAsync = promisify(execFile);

describe('quality public CLI', () => {
  let root: string;
  let changeDir: string;
  let commit: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-quality-cli-'));
    changeDir = path.join(root, '.xirang', 'changes', 'c1');
    await fs.mkdir(changeDir, { recursive: true });
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'extensions: []\n');
    await fs.writeFile(path.join(changeDir, 'tasks.md'), '## Goals\n\n- [x] G1: Verify inputs\n  - Contract: `inputs` / Section "Business Logic"\n  - Verify: Inputs accepted.\n');
    await fs.writeFile(path.join(root, 'src.ts'), 'export const value = 1;\n');
    await execFileAsync('git', ['init', '-q'], { cwd: root });
    await execFileAsync('git', ['config', 'user.name', 'Quality Test'], { cwd: root });
    await execFileAsync('git', ['config', 'user.email', 'quality@example.com'], { cwd: root });
    await execFileAsync('git', ['add', '.'], { cwd: root });
    await execFileAsync('git', ['commit', '-qm', 'initial'], { cwd: root });
    commit = (await execFileAsync('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  });

  afterEach(async () => removeTempDir(root));

  async function cli(args: string[]) {
    return runCLI(['quality', ...args], { cwd: root });
  }
  async function payload(result: Awaited<ReturnType<typeof cli>>) {
    if (result.exitCode !== 0) expect(result.stdout).toBe('');
    return JSON.parse((result.exitCode === 0 ? result.stdout : result.stderr).trim());
  }
  async function record(command: string, input: unknown) {
    const result = await cli([command, 'c1', '--json', '--input', JSON.stringify(input)]);
    expect(result.exitCode, result.stderr).toBe(0);
    return result.stdout;
  }
  async function baseline() {
    const result = await cli(['baseline', 'c1', '--json']);
    expect(result.exitCode, result.stderr).toBe(0);
    expect(await payload(result)).toMatchObject({ baseCommit: commit });
  }
  const opinion = (at = commit) => ({
    reviewContext: { change: 'c1', projectRoot: root, baseCommit: commit, commit: at, reviewKind: 'full-change', earlyPartial: false },
    scope: { dimensions: ['correctness'] }, result: 'PASS', summary: 'Reviewed.', findings: [] as string[],
  });
  const notRun = () => ({ disposition: 'not_performed', reviewedCommit: commit, reason: 'No Opt.' });
  const seal = (at = commit) => ({ commit: at, canRun: true, testsExpectedToPass: true, testScope: 'Tests', assessment: 'Verified.' });
  const status = async (history = false) => payload(await cli(['status', 'c1', '--json', ...(history ? ['--history'] : [])]));
  const file = () => path.join(changeDir, '.quality.json');
  const git = async (...args: string[]) => (await execFileAsync('git', args, { cwd: root })).stdout.trim();

  it('preserves controlled Record repair guidance at baseline and committed clarification reads', async () => {
    const folder = path.join(root, '.xirang', 'records');
    await fs.mkdir(folder);
    const src = path.join(folder, 'bad.md');
    const broken = 'Not a Design Record';
    await fs.writeFile(src, broken);
    const first = await payload(await cli(['baseline', 'c1', '--json']));
    await fs.unlink(src);
    await baseline();
    await record('review', { ...opinion(), findings: ['QUESTION [D1] Which inputs?'] });
    await fs.writeFile(src, broken);
    await git('add', src);
    await git('commit', '-qm', 'invalid record');
    const at = await git('rev-parse', 'HEAD');
    const before = await fs.readFile(file());
    const second = await payload(await cli(['review', 'c1', '--json', '--input', JSON.stringify({
      reviewKind: 'clarification', commit: at, basedOn: commit, result: 'PASS', summary: 'Clarified.', findings: [],
    })]));
    expect(await fs.readFile(file())).toEqual(before);
    expect(second.message).toContain(at + ':.xirang/records/bad.md:');
    expect(first.message).not.toContain(at);
    for (const result of [first, second]) {
      expect(result.repair, result.message).toMatchObject({ agentPrompt: expect.stringContaining('xirang record repair'), templatePath: expect.stringContaining('record.md') });
    }
  });

  it('reports missing status read-only and does not inspect legacy protocol files', async () => {
    const legacy = Buffer.from('{ old snapshot bytes }');
    await fs.writeFile(path.join(changeDir, '.quality-state.json'), legacy);
    const before = await fs.readdir(changeDir);
    const result = await cli(['status', 'c1', '--json']);
    expect(result.exitCode, result.stdout).toBe(0);
    expect(await payload(result)).toMatchObject({
      status: 'needs_review', qualityStatus: 'missing', gaps: ['FULL_CHANGE_REVIEW_REQUIRED'],
    });
    expect(await fs.readFile(path.join(changeDir, '.quality-state.json'))).toEqual(legacy);
    expect(await fs.readdir(changeDir)).toEqual(before);
  });

  it('keeps individual scopes and results in status, with raw evidence only in history', async () => {
    await baseline();
    const pass = opinion();
    const failed = { ...pass, scope: { dimensions: ['completeness'] }, result: 'FAIL', findings: ['Missing behavior'] };
    expect(await record('review', pass)).toBe('');
    expect(await record('opt', notRun())).toBe('');
    expect(await record('seal', seal())).toBe('');
    expect(await status()).toMatchObject({ status: 'all_done', gaps: [] });
    expect(await record('review', failed)).toBe('');
    const current = await status();
    expect(current).toMatchObject({ status: 'needs_optimize', gaps: ['SEAL_REQUIRED'], seal: null });
    expect(current.reviews).toEqual([pass, failed].map(({ reviewContext, scope, result }) => ({ reviewContext, scope, result })));
    expect(current).not.toHaveProperty('record');
    expect(current).not.toHaveProperty('revision');
    const history = await status(true);
    expect(history.record.reviews).toEqual([pass, failed]);
    expect(history.record).not.toHaveProperty('revision');
    expect(history.record).toMatchObject({ schemaVersion: 6, baseline: { baseCommit: commit }, opt: notRun() });
  });

  it('rejects invalid opinion shapes with field diagnostics without writing', async () => {
    const review = opinion();
    const clarification = { reviewKind: 'clarification', commit, result: 'PASS', summary: 'Clarified.', findings: [] };
    for (const [invalid, field] of [
      [clarification, 'basedOn'],
      [{ ...clarification, basedOn: commit, result: 'FAIL' }, 'result'],
      [{ ...review, basedOn: commit }, 'basedOn'],
      [{ ...review, scope: { dimensions: [] } }, 'scope.dimensions'],
      [{ ...review, reviewContext: { ...review.reviewContext, reviewKind: 'incremental' } }, 'scope.subject'],
      [{ ...review, reviewContext: { ...review.reviewContext, reviewKind: 'supplemental' } }, 'reviewContext.reviewKind'],
      [{ ...review, reviewContext: { ...review.reviewContext, goals: ['G1'] } }, 'reviewContext.goals'],
      [{ ...review, reviewContext: { ...review.reviewContext, revision: 0 } }, 'reviewContext.revision'],
      [{ ...review, recordedRevision: 1 }, 'recordedRevision'],
      [{ ...review, commit }, 'commit'],
      [{ ...review, summary: ' ' }, 'summary'],
    ] as const) {
      const result = await cli(['review', 'c1', '--json', '--input', JSON.stringify(invalid)]);
      expect(result.exitCode).toBe(2);
      expect(await payload(result)).toMatchObject({ code: 'INVALID_INPUT', diagnostics: [
        { path: field, expected: expect.any(String), actual: expect.any(String), fix: expect.stringMatching(/\S/) },
      ] });
    }
    await expect(fs.stat(file())).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('rejects retired parameters, stored sequences and legacy review kinds', async () => {
    const oldArgs = await cli(['review', 'c1', '--version', '0', '--json', '--input', JSON.stringify(opinion())]);
    expect(oldArgs.exitCode).not.toBe(0);
    await baseline();
    await record('review', opinion());
    const { record: current } = await status(true);
    for (const invalid of [
      { ...current, revision: 1 },
      { ...current, reviews: [{ ...opinion(), recordedRevision: 1 }] },
      { ...current, reviews: [{ ...opinion(), reviewContext: { ...opinion().reviewContext, reviewKind: 'supplemental' } }] },
    ]) {
      const bytes = JSON.stringify(invalid);
      await fs.writeFile(file(), bytes);
      expect(await status(true)).toMatchObject({ code: 'INVALID_QUALITY_RECORD' });
      expect(await fs.readFile(file(), 'utf8')).toBe(bytes);
    }
  });

  it('checks the actual checkout again before appending, retaining bytes on mismatch', async () => {
    await baseline();
    const before = await fs.readFile(file());
    const mismatch = { ...opinion(), reviewContext: { ...opinion().reviewContext, change: 'wrong' } };
    const failed = await cli(['review', 'c1', '--json', '--input', JSON.stringify(mismatch)]);
    expect(await payload(failed)).toMatchObject({ code: 'REVIEW_CONTEXT_MISMATCH', diagnostics: [
      { path: 'reviewContext.change', expected: 'c1', actual: 'wrong', fix: expect.any(String) },
    ] });
    await git('commit', '--allow-empty', '-qm', 'advance');
    const result = await cli(['review', 'c1', '--json', '--input', JSON.stringify(opinion())]);
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe('');
    expect(await fs.readFile(file())).toEqual(before);
  });

  it('preserves the explicit clarification association and does not change tasks', async () => {
    await baseline();
    const tasks = await fs.readFile(path.join(changeDir, 'tasks.md'));
    const review = { ...opinion(), findings: ['QUESTION [design D1: Inputs] Which inputs?'] };
    await record('review', review);
    await fs.writeFile(path.join(changeDir, 'design.md'), 'Required inputs only.');
    await git('add', '--', path.join(changeDir, 'design.md'));
    await git('commit', '-qm', 'clarify wording');
    const b = await git('rev-parse', 'HEAD');
    const clarification = { reviewKind: 'clarification', commit: b, basedOn: commit, result: 'PASS', summary: 'Clarified.', findings: [] };
    expect(await record('review', clarification)).toBe('');
    const history = await status(true);
    expect(history.reviews).toEqual([
      { reviewContext: review.reviewContext, scope: review.scope, result: 'PASS' },
      { reviewKind: 'clarification', commit: b, basedOn: commit, result: 'PASS' },
    ]);
    expect(history.record.reviews).toEqual([review, clarification]);
    await record('opt', notRun());
    await fs.appendFile(path.join(root, '.xirang/config.yaml'), 'hooks: {apply.after: [reflect]}\n');
    expect(JSON.parse(await record('seal', seal(b)))).toEqual({ hooks: { 'apply.after': expect.stringContaining('reflect') } });
    expect(await fs.readFile(path.join(changeDir, 'tasks.md'))).toEqual(tasks);
    expect((await fs.readdir(changeDir)).sort()).toEqual(['.quality.json', 'design.md', 'tasks.md']);
  });

  it('returns post-Opt gaps on successful reads and checks the applicable Seal association', async () => {
    await baseline();
    await record('review', opinion());
    await git('commit', '--allow-empty', '-qm', 'Opt result');
    const resultCommit = await git('rev-parse', 'HEAD');
    await record('opt', { disposition: 'delivered', reviewedCommit: commit, opinions: [
      { baseCommit: commit, resultCommit: commit, summary: 'Inspected.', findings: [] },
      { baseCommit: commit, resultCommit, summary: 'Optimized.', findings: [] },
    ] });
    expect(await status()).toMatchObject({ status: 'needs_review', gaps: ['POST_OPT_REVIEW_REQUIRED', 'SEAL_REQUIRED'],
      opt: { disposition: 'delivered', reviewedCommit: commit, baseCommit: commit, resultCommit } });
    await record('review', opinion(resultCommit));
    expect(await status()).toMatchObject({ status: 'needs_optimize', gaps: ['SEAL_REQUIRED'] });
    await record('seal', seal(resultCommit));
    const stored = (await status(true)).record;
    expect(stored.opt.opinions).toHaveLength(2);
    for (const item of stored.opt.opinions) expect(item.opinionId).toMatch(/^[a-f0-9-]{36}$/);
    expect(stored.opt.opinions[0].opinionId).not.toBe(stored.opt.opinions[1].opinionId);
    stored.seal.commit = commit;
    await fs.writeFile(file(), JSON.stringify(stored));
    expect(await status()).toMatchObject({ status: 'needs_review', gaps: ['SEAL_REVIEW_COMMIT_MISMATCH'] });
    stored.seal.commit = resultCommit;
    stored.reviews[0].reviewContext.commit = '0'.repeat(commit.length);
    await fs.writeFile(file(), JSON.stringify(stored));
    expect(await status()).toMatchObject({ status: 'all_done', gaps: [] });
    stored.seal.commit = '0'.repeat(commit.length);
    await fs.writeFile(file(), JSON.stringify(stored));
    expect(await status()).toMatchObject({ code: 'GIT_COMMIT_NOT_FOUND' });
  });

  it('documents effective write gates and exit codes', async () => {
    const delivered = { disposition: 'delivered', reviewedCommit: commit, opinions: [
      { baseCommit: commit, resultCommit: commit, summary: 'No changes.', findings: [] },
    ] };
    const reject = async (command: string, input: unknown, code: string) => {
      const result = await cli([command, 'c1', '--json', '--input', JSON.stringify(input)]);
      expect(result.exitCode).not.toBe(0);
      expect((await payload(result)).code).toBe(code);
      expect((await cli([command, '--help'])).stdout).toContain(`${code} (exit ${result.exitCode})`);
    };
    for (const opt of [notRun(), delivered]) {
      await reject('opt', opt, 'FULL_CHANGE_REVIEW_REQUIRED');
      await reject('opt', { ...opt, reviewedCommit: undefined }, 'INVALID_INPUT');
      await reject('opt', { ...opt, revision: 1 }, 'INVALID_INPUT');
    }
    await baseline();
    await reject('review', { ...opinion(), reviewContext: { ...opinion().reviewContext, commit: 'f'.repeat(commit.length) } }, 'GIT_COMMIT_NOT_FOUND');
    await record('review', opinion());
    await record('opt', delivered);
    await reject('opt', notRun(), 'OPT_ALREADY_DELIVERED');
    await reject('opt', { ...delivered, opinions: [{ ...delivered.opinions[0], opinionId: 'custom' }] }, 'INVALID_INPUT');
    for (const key of ['canRun', 'testsExpectedToPass']) await reject('seal', { ...seal(), [key]: false }, 'SEAL_ASSERTION_REQUIRED');
  });

  it('accepts a piped payload without either input flag', async () => {
    await baseline();
    const executable = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const result = spawnSync(process.execPath, [executable, 'quality', 'review', 'c1', '--json'], {
      cwd: root, encoding: 'utf8', input: JSON.stringify(opinion()), timeout: 10_000,
    });
    expect(result.error).toBeUndefined();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toBe('');
    expect((await status(true)).record.reviews).toEqual([opinion()]);
  });

  it('requires an explicit JSON input source when stdin is a terminal', async () => {
    // Simulate only the terminal boundary; run the same registered CLI command as the pipe test.
    const stdin = process.stdin;
    const original = Object.getOwnPropertyDescriptor(stdin, 'isTTY');
    Object.defineProperty(stdin, 'isTTY', { value: true, configurable: true });
    try {
      const result = await cli(['review', 'c1', '--json']);
      expect(result.exitCode).toBe(2);
      expect(await payload(result)).toMatchObject({ code: 'INVALID_INPUT', message: 'A JSON payload is required.' });
    } finally {
      if (original) Object.defineProperty(stdin, 'isTTY', original);
      else Reflect.deleteProperty(stdin, 'isTTY');
    }
    expect((await status()).qualityStatus).toBe('missing');
  });

  it('rejects invalid UTF-8 before recording Quality input from files and stdin', async () => {
    await baseline();
    await record('review', opinion());
    const executable = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const source = path.join(root, '.git', 'input.json');
    const before = await fs.readFile(file());
    for (const [command, input] of [
      ['review', { ...opinion(), findings: ['bad-byte'] }],
      ['opt', { ...notRun(), reason: 'bad-byte' }],
      ['seal', { ...seal(), assessment: 'bad-byte' }],
    ] as const) {
      const bytes = Buffer.from(JSON.stringify(input));
      bytes[bytes.indexOf('bad-byte')] = 0xff;
      await fs.writeFile(source, bytes);
      for (const flags of [[], ['--from', source]]) {
        const result = spawnSync(process.execPath, [executable, 'quality', command, 'c1', '--json', ...flags], {
          cwd: root, encoding: 'utf8', input: flags.length ? Buffer.alloc(0) : bytes, timeout: 10_000,
        });
        expect(result.status, result.stderr).toBe(2);
        expect(JSON.parse(result.stderr)).toMatchObject({ code: 'INVALID_INPUT', message: expect.stringContaining('UTF-8') });
        expect(await fs.readFile(file())).toEqual(before);
      }
    }
    for (const flags of [[], ['--from', source]]) {
      const reason = flags.length ? '文件\uFFFD' : '管道\uFFFD';
      const input = JSON.stringify({ ...notRun(), reason });
      if (flags.length) await fs.writeFile(source, input);
      const result = spawnSync(process.execPath, [executable, 'quality', 'opt', 'c1', '--json', ...flags], {
        cwd: root, encoding: 'utf8', input: flags.length ? '' : input, timeout: 10_000,
      });
      expect(result.status, result.stderr).toBe(0);
      expect(await fs.readFile(file(), 'utf8')).toContain(reason);
    }
  });

  it('preserves empty-value behavior for inline, file and piped input', async () => {
    await baseline();
    await record('review', opinion());
    const source = path.join(root, 'opinion.json');
    const json = JSON.stringify(notRun());
    await fs.writeFile(source, json);
    const args = ['opt', 'c1', '--json'];
    const conflict = await cli([...args, '--input', json, '--from', source]);
    expect(conflict.exitCode).toBe(2);
    expect(await payload(conflict)).toMatchObject({ code: 'INVALID_INPUT_SOURCE', message: '--input and --from are mutually exclusive.' });
    const empty = await cli([...args, '--input=', '--from=']);
    expect(empty.exitCode).toBe(2);
    expect(await payload(empty)).toMatchObject({ code: 'INVALID_INPUT', message: 'A JSON payload is required.' });
    for (const flags of [['--input=', '--from', source], ['--input', json, '--from=']]) {
      const result = await cli([...args, ...flags]);
      expect(result.exitCode, result.stderr).toBe(0);
      expect(result.stdout).toBe('');
    }
    const executable = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const piped = spawnSync(process.execPath, [executable, 'quality', ...args, '--from='], {
      cwd: root, encoding: 'utf8', input: json, timeout: 10_000,
    });
    expect(piped.error).toBeUndefined();
    expect(piped.status, piped.stderr).toBe(0);
    expect(piped.stdout).toBe('');
  });

  it('does not fall back to piped stdin when inline input is explicitly empty', () => {
    const executable = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    const input = JSON.stringify(notRun());
    const args = [executable, 'quality', 'opt', 'c1', '--json'];
    const call = (flags: string[]) => spawnSync(process.execPath, [...args, ...flags], {
      cwd: root, encoding: 'utf8', input, timeout: 10_000,
    });
    const piped = call([]);
    expect(piped.error).toBeUndefined();
    expect(piped.status).toBe(1);
    expect(JSON.parse(piped.stderr)).toMatchObject({ code: 'FULL_CHANGE_REVIEW_REQUIRED' });
    const emptyInline = call(['--input=']);
    expect(emptyInline.error).toBeUndefined();
    expect(emptyInline.status).toBe(2);
    expect(JSON.parse(emptyInline.stderr)).toMatchObject({ code: 'INVALID_INPUT', message: 'A JSON payload is required.' });
  });

  it('reports invalid Changes and payloads with the documented diagnostic codes', async () => {
    const inputs = [
      [['review', 'missing'], 'INVALID_CHANGE'],
      [['review', 'c1', '--from', 'missing.json'], 'INVALID_INPUT_SOURCE'],
      [['review', 'c1', '--input', '{'], 'INVALID_INPUT'],
      [['review', 'c1', '--input', JSON.stringify({ reviewKind: 'full-change', commit, result: 'PASS', summary: ' ', findings: [] })], 'INVALID_INPUT'],
    ] as const;
    const help = await cli(['review', '--help']);
    for (const [args, code] of inputs) {
      const result = await cli([...args, '--json']);
      expect(result.exitCode).toBe(2);
      expect(await payload(result)).toMatchObject({ code });
      expect(help.stdout).toContain(`${code} (exit 2)`);
    }
    expect((await status()).qualityStatus).toBe('missing');
  });

  it('preserves explicit lookup of the archive directory through Quality', async () => {
    await fs.mkdir(path.join(root, '.xirang', 'changes', 'archive'));
    const rejected = await cli(['baseline', 'archive', '--json']);
    expect(rejected.exitCode).not.toBe(0);
    expect(await fs.readdir(path.join(root, '.xirang', 'changes', 'archive'))).toEqual([]);
    const result = await cli(['status', 'archive', '--json']);
    expect(result.exitCode, result.stderr).toBe(0);
    expect(await payload(result)).toMatchObject({ qualityStatus: 'missing' });
  });

  it('documents stable record diagnostics for readers and writers without changing stored bytes', async () => {
    const file = path.join(changeDir, '.quality.json');
    const requests = {
      status: null,
      review: opinion(),
      opt: notRun(),
      seal: { commit, canRun: true, testsExpectedToPass: true, testScope: 'Tests', assessment: 'Reviewed.' },
    };
    for (const [command, input] of Object.entries(requests)) {
      const help = await cli([command, '--help']);
      for (const [bytes, code, exit] of [
        ['{', 'MALFORMED_QUALITY_RECORD', 2],
        ['{"schemaVersion":4}', 'UNSUPPORTED_QUALITY_VERSION', 1],
        ['{"schemaVersion":5}', 'UNSUPPORTED_QUALITY_VERSION', 1],
        ['{"schemaVersion":6}', 'INVALID_QUALITY_RECORD', 2],
      ] as const) {
        await fs.writeFile(file, bytes);
        const flags = input ? ['--input', JSON.stringify(input)] : [];
        const result = await cli([command, 'c1', '--json', ...flags]);
        expect(result.exitCode, result.stderr).toBe(exit);
        expect(await payload(result)).toMatchObject({ code });
        expect(help.stdout).toContain(`${code} (exit ${exit})`);
        expect(await fs.readFile(file, 'utf8')).toBe(bytes);
      }
    }
  });

});

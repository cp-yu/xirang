import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { execFile } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { runCLI } from '../helpers/run-cli.js';
import { removeTempDir } from '../helpers/quality-fixture.js';

const exec = promisify(execFile);

describe('quality public CLI', () => {
  let root: string;
  let dir: string;
  const cli = (...args: string[]) => runCLI(['quality', ...args, '--json'], { cwd: root });
  const git = async (...args: string[]) => (await exec('git', args, { cwd: root })).stdout.trim();
  const file = () => path.join(dir, '.quality.json');

  beforeEach(async () => {
    root = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-quality-cli-')));
    dir = path.join(root, '.xirang', 'changes', 'c1');
    await fs.mkdir(dir, { recursive: true });
    await git('init', '-qb', 'main');
    await git('config', 'user.name', 'Quality Test');
    await git('config', 'user.email', 'quality@example.com');
    await git('commit', '--allow-empty', '-qm', 'initial');
  });
  afterEach(() => removeTempDir(root));

  it.each([
    ['RECORD_METADATA_INVALID', Buffer.from('---\nentity: confirmed-design-record\n---\n'), 2],
    ['RECORD_ENCODING_INVALID', Buffer.from('---\n# header\n# \xff\n---\n', 'latin1'), 3],
  ] as const)('preserves %s and its source when discovering bound Records', async (code, bytes, line) => {
    const folder = path.join(root, '.xirang', 'records');
    await fs.mkdir(folder);
    const source = path.join(folder, 'bad.md');
    await fs.writeFile(source, bytes);
    for (const command of [['status', 'c1'], ['quality', 'baseline', 'c1']]) {
      const result = await runCLI([...command, '--json'], { cwd: root });
      expect(result.exitCode).toBe(1);
      const [issue] = JSON.parse(result.stdout).diagnostics;
      expect(issue).toMatchObject({
        code, level: 'error', scope: { kind: 'record', ref: 'bad.md', file: path.posix.join('.xirang', 'records', 'bad.md'), line },
        repair: { templatePath: expect.stringContaining('record.md') },
      });
      if (code === 'RECORD_METADATA_INVALID') expect(issue.repair.field).toEqual(['entity']);
    }
    expect(await fs.readFile(source)).toEqual(bytes);
    await expect(fs.stat(file())).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('keeps missing history read-only and never consults legacy files', async () => {
    const legacy = path.join(dir, '.quality-log.jsonl');
    await fs.writeFile(legacy, 'not JSON');
    const result = await cli('status', 'c1', '--history');
    expect(result.exitCode, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: true, data: {
      record: 'absent', baseline: { status: 'missing', next: 'xirang quality baseline c1' },
      opt: { status: 'absent' }, assignments: [], outstanding: [], gaps: [],
    } });
    expect(JSON.parse(result.stdout)).not.toHaveProperty('diagnostics');
    const text = await runCLI(['quality', 'status', 'c1', '--history'], { cwd: root });
    expect(text.exitCode, text.stderr).toBe(0);
    expect(text.stderr).toBe('');
    expect(text.stdout).toContain('xirang quality baseline c1');
    expect(await fs.readdir(dir)).toEqual(['.quality-log.jsonl']);
    expect(await fs.readFile(legacy, 'utf8')).toBe('not JSON');
  });

  it('resolves the baseline before existing implementation commits, rejects a divergent or missing commit and never moves an existing baseline', async () => {
    const base = await git('rev-parse', 'HEAD');
    await git('switch', '-qc', 'other');
    await git('commit', '--allow-empty', '-qm', 'other');
    await git('switch', '-q', 'main');
    await git('commit', '--allow-empty', '-qm', 'start');
    for (const ref of ['missing', 'other']) {
      const failure = await cli('baseline', 'c1', '--base', ref);
      expect(failure.exitCode).toBe(1);
      await expect(fs.stat(file())).rejects.toMatchObject({ code: 'ENOENT' });
    }
    await fs.writeFile(path.join(root, 'dirty'), 'preserve');
    expect((await cli('baseline', 'c1', '--base', base)).stdout).toContain('BASELINE_CHECKOUT_DIRTY');
    const saved = await cli('baseline', 'c1', '--base', 'HEAD~1', '--include-dirty');
    expect(JSON.parse(saved.stdout).data).toEqual({ baseCommit: base, branchName: 'main', checkoutRoot: root });
    await git('commit', '--allow-empty', '-qm', 'later');
    expect((await cli('baseline', 'c1', '--base', 'HEAD')).stdout).toBe(saved.stdout);
    expect(await fs.readFile(path.join(root, 'dirty'), 'utf8')).toBe('preserve');
  });

  it('uses an explicit absolute Exchange project root before a worktree isolation record exists', async () => {
    const relative = await cli('baseline', 'c1', '--exchange-root', 'source');
    expect(relative.exitCode).toBe(1);
    expect(JSON.parse(relative.stdout).diagnostics[0].message).toContain('absolute path');
    await expect(fs.stat(path.join(dir, '.change-instance-id'))).rejects.toMatchObject({ code: 'ENOENT' });

    const foreign = path.join(root, 'foreign-checkout');
    await fs.mkdir(foreign);
    await exec('git', ['init', '-qb', 'foreign'], { cwd: foreign });
    const otherRepository = await cli('baseline', 'c1', '--exchange-root', foreign);
    expect(otherRepository.exitCode).toBe(1);
    expect(JSON.parse(otherRepository.stdout).diagnostics[0].message).toContain('another repository');
    await expect(fs.stat(path.join(dir, '.change-instance-id'))).rejects.toMatchObject({ code: 'ENOENT' });
    await fs.rm(foreign, { recursive: true, force: true });

    const saved = await cli('baseline', 'c1', '--exchange-root', root);
    expect(saved.exitCode, saved.stderr).toBe(0);
    const instanceId = (await fs.readFile(path.join(dir, '.change-instance-id'), 'utf8')).trim();
    await expect(fs.stat(path.join(root, '.xirang', 'exchange', 'c1', '.owner', instanceId))).resolves.toBeDefined();
  });

  it('rejects invalid Quality inputs without mutating the baseline', async () => {
    expect((await cli('baseline', 'c1')).exitCode).toBe(0);
    const before = await fs.readFile(file());
    const cases = [
      ['assign', 'c1', 'bogus', '--project-root', root], ['assign', 'c1', 'review'],
      ['open', 'c1', '--assignment', '1', '--project-root', '.'], ['open', 'c1', '--project-root', root],
      ['import', 'c1'], ['import', 'c1', '--assignment', '0'],
      ['skip-opt', 'c1', '--reason', ' '], ['skip-opt', 'c1'],
    ];
    for (const args of cases) {
      const result = await cli(...args);
      expect(result.exitCode, result.stdout).toBe(2);
      const body = JSON.parse(result.stdout);
      expect(body).toMatchObject({ success: false, diagnostics: [{ code: 'INPUT_INVALID' }] });
      expect(body).not.toHaveProperty('data');
      if (args.includes('bogus')) expect(body.diagnostics[0].message).toContain('`review`, `opt`');
    }
    expect(await fs.readFile(file())).toEqual(before);
  });

  it('rejects retired commands and options without mutating the baseline', async () => {
    expect((await cli('baseline', 'c1')).exitCode).toBe(0);
    const before = await fs.readFile(file());
    for (const args of [
      ['workspace', 'review-check', 'c1'],
      ['workspace', 'opt-check', 'c1'],
      ['workspace', 'changed-files', 'c1'],
      ['quality', 'review', 'c1', '--assignment', '1'],
      ['quality', 'opt', 'c1', '--assignment', '1'],
      ['quality', 'seal', 'c1'],
      ['quality', 'skip-opt', 'c1', '--not-performed', '--reason', 'No work'],
      ['quality', 'skip-opt', 'c1', '--assignment', '1'],
      ['quality', 'assign', 'c1', 'review', '--project-root', root, '--assign', '-'],
      ['quality', 'import', 'c1', '--assignment', '1', '--input', '{}'],
    ]) {
      const result = await runCLI([...args, '--json'], { cwd: root });
      expect(result.exitCode, result.stdout).toBe(1);
      expect(result.stderr).toBe('');
      const body = JSON.parse(result.stdout);
      expect(body).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
      expect(body.diagnostics[0].message).toMatch(/^Unknown (command|option) /);
      expect(body).not.toHaveProperty('data');
    }
    expect(await fs.readFile(file())).toEqual(before);
  });

  it('keeps Quality storage and a competing write lock intact while reporting safe recovery', async () => {
    expect((await cli('baseline', 'c1')).exitCode).toBe(0);
    const before = await fs.readFile(file());
    const lock = path.join(dir, '.quality.json.lock');
    await fs.writeFile(lock, 'competing write');
    const args = ['skip-opt', 'c1', '--reason', 'Small change'];
    const json = await cli(...args);
    const text = await runCLI(['quality', ...args], { cwd: root });
    expect(json.exitCode).not.toBe(0);
    expect(json.stderr).toBe('');
    expect(text.exitCode).toBe(json.exitCode);
    const result = JSON.parse(json.stdout);
    expect(result).toMatchObject({ success: false, diagnostics: [{ code: 'QUALITY_RECORD_WRITE_BUSY', scope: { file: lock },
      suggestion: expect.stringMatching(/only after verifying that no writer is active/i) }] });
    const [diagnostic] = result.diagnostics;
    expect(text.stderr).toContain(diagnostic.message);
    expect(text.stderr).toContain(diagnostic.suggestion);
    expect(await fs.readFile(file())).toEqual(before);
    expect(await fs.readFile(lock, 'utf8')).toBe('competing write');
  });

  it('persists the not-performed disposition and validates the stored spelling', async () => {
    expect((await cli('baseline', 'c1')).exitCode).toBe(0);
    expect(await cli('skip-opt', 'c1', '--reason', 'Small change')).toMatchObject({ exitCode: 0, stdout: JSON.stringify({ success: true }) + '\n', stderr: '' });
    const record = JSON.parse(await fs.readFile(file(), 'utf8'));
    expect(record.opt).toEqual({ disposition: 'not-performed', reason: 'Small change' });
    expect(JSON.parse((await cli('status', 'c1')).stdout).data.opt).toEqual({ status: 'not-performed', reason: 'Small change' });

    record.opt.disposition = 'not_performed';
    await fs.writeFile(file(), JSON.stringify(record));
    const result = await cli('status', 'c1');
    expect(result.exitCode).toBe(1);
    const diagnostic = JSON.parse(result.stdout).diagnostics[0];
    expect(diagnostic.code).toBe('QUALITY_RECORD_INVALID');
    expect(diagnostic.message).toBe('Invalid value `not_performed` for field `opt.disposition`; expected one of `not-performed`, `delivered`.');
  });

  it.each([['{bad', 'QUALITY_RECORD_MALFORMED'], ['{"schemaVersion":6}', 'QUALITY_RECORD_VERSION_UNSUPPORTED'],
    [JSON.stringify({ schemaVersion: 7, changeId: 'c1', baseline: { checkoutRoot: '/project', branchName: 'main', baseCommit: 'a'.repeat(40) }, reviews: [], opt: null }), 'QUALITY_RECORD_VERSION_UNSUPPORTED'],
    ['{"schemaVersion":8}', 'QUALITY_RECORD_INVALID']])('protects unsupported and malformed history (%s)', async (data, code) => {
    await fs.writeFile(file(), data);
    for (const args of [['baseline', 'c1'], ['status', 'c1'], ['import', 'c1', '--assignment', '1'], ['skip-opt', 'c1', '--reason', 'No work']]) {
      const result = await cli(...args);
      expect(result.exitCode).toBe(1);
      expect(JSON.parse(result.stdout).diagnostics[0].code).toBe(code);
      expect(await fs.readFile(file(), 'utf8')).toBe(data);
    }
  });
});

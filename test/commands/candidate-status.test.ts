import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { runCLI } from '../helpers/run-cli.js';
import path from 'node:path';
import {
  getCandidateStatus,
  initializeCandidate,
  toCanonicalProjectRelativePath,
} from '../../src/core/candidate/workspace.js';

describe('Candidate status', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-status-'));
    await fs.mkdir(path.join(root, '.xirang'), { recursive: true });
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('distinguishes workspace completeness from validation and expands files only on request', async () => {
    await initializeCandidate(root, { kind: 'clean' });
    const read = async (...flags: string[]) => JSON.parse((await runCLI(['candidate', 'status', '--json', ...flags], { cwd: root })).stdout).data;
    const status = await read();
    expect(status).toMatchObject({ active: true, completeness: { status: 'complete', missing: [] }, validation: 'not-run' });
    expect(status.counts).toEqual({ elements: 0, relationships: 0, metamodel: 0 });
    expect(status).not.toHaveProperty('inventory');
    await fs.rm(path.join(root, '.xirang', 'candidate', 'candidate.yaml'));
    expect((await read()).completeness).toEqual({ status: 'incomplete', missing: ['candidate.yaml'] });
    expect(await read('--inventory')).toMatchObject({ inventory: { partitions: { elements: [] } }, history: { count: 0 } });
    const retired = await runCLI(['candidate', 'status', '--details', '--json'], { cwd: root });
    expect(retired.exitCode).toBe(1);
    expect(JSON.parse(retired.stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
  });

  it('keeps metadata warnings inside the CLI result and locates malformed metadata', async () => {
    await initializeCandidate(root, { kind: 'clean' });
    const file = path.join(root, '.xirang', 'candidate', 'candidate.yaml');
    const relative = path.posix.join('.xirang', 'candidate', 'candidate.yaml');
    const cli = fileURLToPath(new URL('../../bin/xirang.js', import.meta.url));
    await fs.writeFile(file, 'baseline: !vendor {kind: clean, reference: null}\n');
    const result = spawnSync(process.execPath, [cli, 'candidate', 'status', '--json'], { cwd: root, encoding: 'utf8' });
    expect(result).toMatchObject({ status: 0, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: true, data: { baseline: { kind: 'clean', reference: null } },
      diagnostics: [{ code: 'TAG_RESOLVE_FAILED', level: 'warning', scope: { file: relative, line: 1 } }] });
    await fs.writeFile(file, 'baseline: ]\n');
    const malformed = await runCLI(['candidate', 'status', '--json'], { cwd: root });
    expect(malformed).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(malformed.stdout)).toMatchObject({ success: false,
      diagnostics: [{ code: 'CANDIDATE_METADATA_INVALID', scope: { file: relative, line: 1 } }] });
  });

  it('reports the missing Candidate once, without cascading file diagnostics', async () => {
    const result = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, data: { valid: false, counts: { candidate: 1, current: 0 } },
      diagnostics: [{ code: 'CANDIDATE_MISSING', suggestion: expect.stringContaining('candidate init') }] });
  });

  it('succeeds read-only when no Candidate exists', async () => {
    const before = await fs.readdir(path.join(root, '.xirang'));
    const status = await getCandidateStatus(root);

    expect(status.active).toBe(false);
    expect(status.inventory.partitions).toEqual({ metamodel: [], elements: [], relationships: [] });
    expect(status.guidance).toEqual({
      init: 'Run "xirang candidate init" with an explicit starting point.',
    });
    expect(await fs.readdir(path.join(root, '.xirang'))).toEqual(before);
  });

  it.each(['candidate', 'candidate/elements', 'candidate/records', 'history/builds/one/records'])(
    'rejects linked status directories before reading their contents (%s)', async relative => {
      const directory = path.join(root, '.xirang', relative);
      const outside = path.join(root, 'outside');
      await fs.mkdir(path.dirname(directory), { recursive: true });
      await fs.mkdir(outside);
      await fs.writeFile(path.join(outside, 'candidate.yaml'), 'invalid: [');
      await fs.symlink(outside, directory, process.platform === 'win32' ? 'junction' : 'dir');
      await expect(getCandidateStatus(root)).rejects.toMatchObject({ code: 'CANDIDATE_PATH_INVALID', path: directory });
      for (const flags of [[], ['--inventory', '--json']]) {
        const result = await runCLI(['candidate', 'status', ...flags], { cwd: root });
        expect(result.exitCode).toBe(1);
        expect(flags.includes('--json') ? result.stderr : result.stdout).toBe('');
        expect(result.stdout + result.stderr).toContain('Candidate');
        if (flags.includes('--json')) expect(JSON.parse(result.stdout).diagnostics[0].code).toBe('CANDIDATE_PATH_INVALID');
      }
    },
  );

  it.for(['candidate.yaml', 'records/Design.md'])(
    'does not read or count a linked Candidate file (%s)', async (relative, context) => {
      if (process.platform === 'win32') return context.skip();
      const file = path.join(root, '.xirang', 'candidate', relative);
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.symlink(path.join(root, '.xirang', 'config.yaml'), file);
      await expect(getCandidateStatus(root)).rejects.toMatchObject({ code: 'CANDIDATE_PATH_INVALID', path: file });
    },
  );

  it('reports baseline, deterministic inventory, readiness, and history usage', async () => {
    await initializeCandidate(root, { kind: 'clean' });
    await fs.writeFile(path.join(root, '.xirang', 'candidate', 'metamodel', 'z.md'), 'z\n');
    await fs.writeFile(path.join(root, '.xirang', 'candidate', 'metamodel', 'a.md'), 'a\n');
    const builds = path.join(root, '.xirang', 'history', 'builds');
    const snapshot = '设计\r\n';
    const previous = 'root\n';
    await fs.mkdir(path.join(builds, 'one', 'records'), { recursive: true });
    await fs.writeFile(path.join(builds, 'one', 'promotion.yaml'), 'x\n');
    await fs.writeFile(path.join(builds, 'one', 'records', 'Design.md'), snapshot);
    await fs.mkdir(path.join(builds, 'two', 'previous', 'elements'), { recursive: true });
    await fs.writeFile(path.join(builds, 'two', 'previous', 'elements', 'root.md'), previous);

    const status = await getCandidateStatus(root);

    expect(status.active).toBe(true);
    expect(status.baseline).toEqual({ kind: 'clean', reference: null });
    expect(status.inventory.partitions.metamodel).toEqual(['metamodel/a.md', 'metamodel/z.md']);
    expect(status.inventory.partitions.elements).toEqual([]);
    expect(status.readiness).toEqual({
      metadata: true,
      build: true,
      metamodel: true,
      elements: true,
      relationships: true,
    });
    expect(status.history).toEqual({ count: 2, bytes: Buffer.byteLength('x\n' + snapshot + previous) });
    expect(status.guidance).toEqual({
      resume: 'Continue editing the active .xirang/candidate workspace.',
      restart: 'Explicitly remove or archive .xirang/candidate, then run "xirang candidate init" again.',
    });
  });

  it('normalizes Windows Candidate references and rejects cross-drive paths', () => {
    expect(toCanonicalProjectRelativePath(
      'C:\\work\\project',
      'C:\\work\\project\\baseline',
      path.win32,
    )).toBe('baseline');
    expect(toCanonicalProjectRelativePath(
      'C:\\work\\project',
      'C:\\work\\shared\\baseline',
      path.win32,
    )).toBe('../shared/baseline');
    expect(() => toCanonicalProjectRelativePath(
      'C:\\work\\project',
      'D:\\baseline',
      path.win32,
    )).toThrow(/same filesystem root/);
  });
});

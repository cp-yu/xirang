import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { initializeCandidate } from '../../src/core/candidate/workspace.js';
import { PARTITIONS } from '../../src/core/model/types.js';
import { minimalModel, writeModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

async function exists(target: string): Promise<boolean> {
  return fs.stat(target).then(() => true, () => false);
}

describe('Candidate initialization', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-init-'));
    await fs.mkdir(path.join(root, '.xirang'), { recursive: true });
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), '{}\n');
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('creates a clean Candidate atomically', async () => {
    const result = await initializeCandidate(root, { kind: 'clean' });
    const candidate = path.join(root, '.xirang', 'candidate');

    expect(result.active).toBe(true);
    expect(await exists(path.join(candidate, 'candidate.yaml'))).toBe(true);
    expect(await exists(path.join(candidate, 'build.md'))).toBe(true);
    expect(await fs.readdir(candidate).then(files => files.sort())).toEqual(['build.md', 'candidate.yaml', 'elements', 'relationships']);
    for (const partition of PARTITIONS) await expect(fs.readdir(path.join(candidate, partition))).resolves.toEqual([]);
    expect(await exists(path.join(root, '.xirang', 'model'))).toBe(false);
  });

  it('exposes three exclusive initialization flags and treats every --from value as a path', async () => {
    const model = path.join(root, '.xirang', 'model');
    await writeModel(model, minimalModel());
    expect((await runCLI(['candidate', 'init', '--current', '--json'], { cwd: root })).exitCode).toBe(0);
    let metadata = await fs.readFile(path.join(root, '.xirang', 'candidate', 'candidate.yaml'), 'utf8');
    expect(metadata).toContain('kind: current');

    await fs.rm(path.join(root, '.xirang', 'candidate'), { recursive: true });
    expect((await runCLI(['candidate', 'init', '--clean', '--json'], { cwd: root })).exitCode).toBe(0);
    metadata = await fs.readFile(path.join(root, '.xirang', 'candidate', 'candidate.yaml'), 'utf8');
    expect(metadata).toContain('kind: clean');

    await fs.rm(path.join(root, '.xirang', 'candidate'), { recursive: true });
    await writeModel(path.join(root, 'clean'), minimalModel());
    expect((await runCLI(['candidate', 'init', '--from', 'clean', '--json'], { cwd: root })).exitCode).toBe(0);
    metadata = await fs.readFile(path.join(root, '.xirang', 'candidate', 'candidate.yaml'), 'utf8');
    expect(metadata).toContain('kind: path');
    expect(metadata).toContain('reference: clean');

    await fs.rm(path.join(root, '.xirang', 'candidate'), { recursive: true });
    for (const args of [
      ['candidate', 'init', '--json'],
      ['candidate', 'init', '--current', '--clean', '--json'],
      ['candidate', 'init', '--current', '--from', 'clean', '--json'],
      ['candidate', 'init', '--clean', '--from', 'clean', '--json'],
      ['candidate', 'init', '--from-path', 'clean', '--json'],
    ]) {
      expect((await runCLI(args, { cwd: root })).exitCode, args.join(' ')).toBe(1);
    }
    await expect(fs.access(path.join(root, '.xirang', 'candidate'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('copies the current Semantic Model partitions byte-for-byte', async () => {
    const modelRoot = path.join(root, '.xirang', 'model');
    await writeModel(modelRoot, minimalModel({
      elements: [{ identity: 'worker', parent: 'root' }],
      relationshipKinds: [{ identity: 'invokes' }],
      relationships: [{ source: 'root', kind: 'invokes', target: 'worker' }],
    }));
    const paths = ['elements/root.md', 'relationships/invokes.yaml'];
    const before = await Promise.all(paths.map(file => fs.readFile(path.join(modelRoot, file))));

    await initializeCandidate(root, { kind: 'current' });

    const candidate = path.join(root, '.xirang', 'candidate');
    expect(await Promise.all(paths.map(file => fs.readFile(path.join(candidate, file))))).toEqual(before);
  });

  it.each(['current', 'path'] as const)('rejects a symlinked %s source root before publishing a Candidate', async (kind) => {
    const source = path.join(root, 'outside-model');
    const linked = path.join(root, '.xirang', 'model');
    await writeModel(source, minimalModel());
    await fs.symlink(source, linked, process.platform === 'win32' ? 'junction' : 'dir');

    await expect(initializeCandidate(root, kind === 'current' ? { kind } : { kind, path: linked })).rejects.toThrow(kind === 'current' ? /MODEL_DIRECTORY_INVALID/ : /symbolic link/i);
    expect(await fs.readdir(path.join(root, '.xirang'))).toEqual(['config.yaml', 'model']);
  });

  it('copies only the two partitions of the explicitly selected draft source', async () => {
    const source = path.join(root, 'baseline');
    await fs.mkdir(path.join(source, 'elements'), { recursive: true });
    await fs.mkdir(path.join(source, 'metamodel'));
    const draft = '---\nidentity: root\nparent: null\ndefinition: A draft without its Contract yet.\n---\n';
    await fs.writeFile(path.join(source, 'elements', 'draft.md'), draft);
    await fs.writeFile(path.join(source, 'metamodel', '.gitkeep'), '');
    await fs.writeFile(path.join(source, 'build.md'), 'Not a Candidate source.\n');

    await initializeCandidate(root, { kind: 'path', path: source });

    const candidate = path.join(root, '.xirang', 'candidate');
    await expect(fs.readFile(path.join(candidate, 'elements', 'draft.md'), 'utf8')).resolves.toBe(draft);
    await expect(fs.readdir(path.join(candidate, 'relationships'))).resolves.toEqual([]);
    await expect(fs.lstat(path.join(candidate, 'metamodel'))).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.readFile(path.join(candidate, 'build.md'), 'utf8')).resolves.toBe('\n');
    const metadata = await fs.readFile(path.join(candidate, 'candidate.yaml'), 'utf8');
    expect(metadata).toContain('kind: path');
    expect(metadata).toContain('reference: baseline');
  });

  it('does not silently discard retired sources when initializing from an explicit path', async () => {
    const source = path.join(root, 'baseline');
    await fs.mkdir(path.join(source, 'metamodel', 'nested'), { recursive: true });
    const old = path.join(source, 'metamodel', 'nested', 'root.md');
    const bytes = '---\nentity: element-kind\nidentity: root\nroot: true\n---\n';
    await fs.writeFile(old, bytes);

    await expect(initializeCandidate(root, { kind: 'path', path: source })).rejects.toMatchObject({
      issues: expect.arrayContaining([expect.objectContaining({ code: 'MODEL_PARTITION_RETIRED', path: 'metamodel/nested/root.md' })]),
    });
    await expect(fs.readdir(path.join(root, '.xirang'))).resolves.toEqual(['config.yaml']);
    await expect(fs.readFile(old, 'utf8')).resolves.toBe(bytes);
  });

  it('refuses a source file whose name the Candidate directory cannot distinguish from another', async () => {
    const source = path.join(root, 'source');
    await writeModel(source, minimalModel());
    const [file] = await fs.readdir(path.join(source, 'elements'));
    const cp = fs.cp.bind(fs);
    // A second source file resolves to an entry already copied, as `a.md` does after `A.md` in a case-insensitive directory.
    const alias = vi.spyOn(fs, 'cp').mockImplementation(async (from, to, options) => {
      await cp(from, to, options);
      if (path.basename(String(to)) === 'elements') await cp(path.join(String(from), file), path.join(String(to), file), options);
    });
    try {
      await expect(initializeCandidate(root, { kind: 'path', path: source })).rejects.toMatchObject({
        code: 'CANDIDATE_PATH_INVALID', message: expect.stringContaining(`elements/${file}`),
      });
    } finally { alias.mockRestore(); }
    expect(await fs.readdir(path.join(root, '.xirang'))).toEqual(['config.yaml']);
  });

  it('refuses to overwrite an active Candidate', async () => {
    await initializeCandidate(root, { kind: 'clean' });
    await expect(initializeCandidate(root, { kind: 'clean' })).rejects.toThrow(/already exists/);
  });

  it('rejects symlinks in a specified source', async (context) => {
    const source = path.join(root, 'baseline');
    await writeModel(source, minimalModel());
    try {
      await fs.symlink(path.join(root, 'outside'), path.join(source, 'elements', 'linked.md'));
    } catch (error) {
      if (process.platform !== 'win32' || (error as NodeJS.ErrnoException).code !== 'EPERM') throw error;
      console.warn('Windows file symlink creation is unavailable (EPERM); rejection branch not exercised.');
      context.skip();
      return;
    }

    await expect(initializeCandidate(root, { kind: 'path', path: source })).rejects.toThrow(/symbolic link/i);
    expect(await exists(path.join(root, '.xirang', 'candidate'))).toBe(false);
  });

  it('rejects a linked ancestor of the explicitly selected source', async () => {
    const pathToSource = path.join(root, 'actual', 'model');
    await writeModel(pathToSource, minimalModel());
    const alias = path.join(root, 'alias');
    await fs.symlink(path.dirname(pathToSource), alias, process.platform === 'win32' ? 'junction' : 'dir');

    await expect(initializeCandidate(root, { kind: 'path', path: path.join(alias, 'model') })).rejects.toMatchObject({
      code: 'CANDIDATE_PATH_INVALID', path: alias,
    });
    await expect(fs.readdir(path.join(root, '.xirang'))).resolves.toEqual(['config.yaml']);
  });

  it('rejects a symlinked partition root', async () => {
    const source = path.join(root, 'baseline');
    await writeModel(source, minimalModel());
    const outside = path.join(root, 'outside-elements');
    await fs.mkdir(outside, { recursive: true });
    await fs.rm(path.join(source, 'elements'), { recursive: true, force: true });
    await fs.symlink(outside, path.join(source, 'elements'), process.platform === 'win32' ? 'junction' : 'dir');

    await expect(initializeCandidate(root, { kind: 'path', path: source })).rejects.toThrow(/symbolic link/i);
    expect(await exists(path.join(root, '.xirang', 'candidate'))).toBe(false);
  });
});

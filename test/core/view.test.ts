import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs, rmSync, writeFileSync, type FSWatcher, watch } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  buildViewRuntimeSnapshot,
  changeFromWatcherPath,
  launchEmbeddedLikeC4,
  normalizeWatcherPath,
  projectBrowserDiff,
  ViewCommand,
  watcherRefreshForPath,
  type ViewLauncher,
  type ViewRuntimeSnapshot,
} from '../../src/core/view.js';
import { runLikeC4 } from '../../src/commands/arch/runner.js';
import { describeError } from '../../src/utils/output.js';
import { definitionExcerpt } from '../../src/core/likec4/definition.js';
import { likec4CacheDir } from '../../src/core/likec4/paths.js';
import { compileChange } from '../../src/core/change-compiler.js';
import type { ChangeDiff } from '../../src/core/semantic-diff.js';
import { elementKindUnit, elementUnit, minimalModel, writeChangeDelta, writeModel, writeProjectModel } from '../helpers/model-fixture.js';

const beforeDirectoryScan = vi.hoisted(() => vi.fn<(directory: string) => void>());
const afterDirectoryListing = vi.hoisted(() => vi.fn<(directory: string, withTypes: boolean) => void>());

vi.mock('node:fs', async importOriginal => {
  const real = await importOriginal<typeof import('node:fs')>();
  const readdirSync = ((...args: Parameters<typeof real.readdirSync>) => {
    beforeDirectoryScan(String(args[0]));
    const entries = real.readdirSync(...args);
    const options = args[1];
    afterDirectoryListing(String(args[0]), typeof options === 'object' && options?.withFileTypes === true);
    return entries;
  }) as typeof real.readdirSync;
  return { ...real, readdirSync };
});

vi.mock('../../src/commands/arch/runner.js', () => ({ runLikeC4: vi.fn() }));

const CONTRACT = '## Specification\n\n### Section: Existing\nThe system SHALL preserve existing behavior.\n\n#### Acceptance Case: Existing\n- **WHEN** invoked\n- **THEN** existing behavior remains';

let watcherProbe: Promise<boolean> | undefined;

/**
 * `fs.watch` can deliver no events on filesystems without
 * inotify support (e.g. WSL2 DrvFS mounts when TMPDIR points at /mnt/c), so
 * watcher-driven refresh tests cannot observe edits there. Probe once.
 */
function fsWatchSupported(): Promise<boolean> {
  watcherProbe ??= (async () => {
    const probeDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-watch-probe-'));
    let watcher: FSWatcher | undefined;
    try {
      return await new Promise<boolean>(resolve => {
        watcher = watch(probeDir, () => resolve(true));
        watcher.on('error', () => resolve(false));
        fs.writeFile(path.join(probeDir, 'probe.md'), 'probe', 'utf8').catch(() => resolve(false));
        setTimeout(() => resolve(false), 2_000);
      });
    } catch {
      return false;
    } finally {
      watcher?.close();
      await fs.rm(probeDir, { recursive: true, force: true });
    }
  })();
  return watcherProbe;
}

function sectionDelta(change: string): string {
  return '---\noperation: MODIFIED\nentity: element-declaration\nidentity: alpha.id\nkind: capability\nparent: root\ntitle: Alpha\ndefinition: Alpha definition\n---\n\n'
    + `## ADDED Sections\n\n### Section: ${change}\nThe system SHALL provide ${change} behavior.\n\n`
    + `#### Acceptance Case: ${change}\n- **WHEN** invoked\n- **THEN** ${change} behavior is provided\n`;
}

async function writeBaseModel(root: string): Promise<void> {
  await writeProjectModel(root, minimalModel({
    elements: [{ identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha definition', sections: CONTRACT }],
  }));
}


// CI hosts expose temp paths through symlinks (macOS /var/folders) or short names
// (Windows RUNNER~1); the CLI canonicalizes roots, so injections compare real paths.
const samePath = async (requested: unknown, expected: string): Promise<boolean> => {
  const real = async (value: string): Promise<string> => await fs.realpath(value).catch(() => value);
  const [left, right] = await Promise.all([real(String(requested)), real(expected)]);
  return left === right || left.toLowerCase() === right.toLowerCase();
};
const renameWithRetry = async (from: string, to: string, attempts = 40): Promise<void> => {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await fs.rename(from, to);
    } catch (error) {
      const code = (error as NodeJS.ErrnoException | undefined)?.code;
      if (attempt >= attempts || (code !== 'EPERM' && code !== 'EBUSY' && code !== 'EACCES')) throw error;
      await new Promise(resolve => setTimeout(resolve, 250));
    }
  }
};

describe('ViewCommand', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-view-test-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('launches the embedded viewer against generated LikeC4 artifacts', async () => {
    await writeBaseModel(tempDir);
    const launch = vi.fn<ViewLauncher>().mockResolvedValue(undefined);

    await new ViewCommand(launch).execute(tempDir);

    expect(launch).toHaveBeenCalledOnce();
    expect(launch).toHaveBeenCalledWith({
      projectRoot: tempDir,
      likec4SourceDir: likec4CacheDir(tempDir),
      port: undefined,
      json: undefined,
      changeManifestFile: expect.stringContaining('xirang-change-manifest.json'),
      startupManifestFallback: expect.any(Function),
      setRefreshFailureReporter: expect.any(Function),
    });
    expect((await fs.readdir(likec4CacheDir(tempDir))).sort())
      .toEqual(['likec4.config.json', 'model.c4', 'relations.c4', 'specification.c4', 'views.c4']);
  });

  it('passes a custom port and JSON encoding to the embedded server', async () => {
    await writeBaseModel(tempDir);
    const launch = vi.fn<ViewLauncher>().mockResolvedValue(undefined);

    await new ViewCommand(launch).execute(tempDir, { port: 4321, json: true });

    expect(launch).toHaveBeenCalledWith(expect.objectContaining({ projectRoot: tempDir, port: 4321, json: true }));
  });

  it('passes a custom listen address to the embedded server', async () => {
    await writeBaseModel(tempDir);
    const launch = vi.fn<ViewLauncher>().mockResolvedValue(undefined);

    await new ViewCommand(launch).execute(tempDir, { listen: '0.0.0.0' });

    expect(launch).toHaveBeenCalledWith(expect.objectContaining({ projectRoot: tempDir, listen: '0.0.0.0' }));
  });

  it('forwards the listen address to LikeC4', async () => {
    vi.mocked(runLikeC4).mockResolvedValue(undefined);

    await launchEmbeddedLikeC4({
      projectRoot: tempDir,
      likec4SourceDir: '/tmp/likec4',
      changeManifestFile: '/tmp/manifest.json',
      listen: '0.0.0.0',
      port: 61000,
      json: true,
    });

    expect(runLikeC4).toHaveBeenCalledWith([
      'start',
      '/tmp/likec4',
      '--xirang-change-manifest',
      '/tmp/manifest.json',
      '--listen',
      '0.0.0.0',
      '--port',
      '61000',
    ], { json: true });
  });

  it('discovers the nearest Xirang project from a nested directory', async () => {
    await writeBaseModel(tempDir);
    const innerRoot = path.join(tempDir, 'packages', 'feature');
    await writeBaseModel(innerRoot);
    const nestedDir = path.join(innerRoot, 'src', 'nested');
    await fs.mkdir(nestedDir, { recursive: true });
    const launch = vi.fn<ViewLauncher>().mockResolvedValue(undefined);

    await new ViewCommand(launch).execute(nestedDir);

    expect(launch).toHaveBeenCalledWith(expect.objectContaining({
      projectRoot: innerRoot,
      likec4SourceDir: likec4CacheDir(innerRoot),
    }));
  });

  it('projects Semantic Model Contracts into the manifest keyed by Element identity', async () => {
    await writeProjectModel(tempDir, minimalModel({
      elements: [
        { identity: 'zeta.id', parent: 'root', sections: CONTRACT },
        { identity: 'alpha.id', parent: 'root', sections: CONTRACT },
        { identity: 'no.contract', parent: 'root' },
      ],
    }));
    let manifest: ViewRuntimeSnapshot | undefined;
    const launch: ViewLauncher = async options => {
      manifest = JSON.parse(await fs.readFile(options.changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
    };

    await new ViewCommand(launch).execute(tempDir);

    const semanticModel = manifest!.model;
    expect(manifest!.version).toBe(5);
    expect(semanticModel.id).toBe('full-model');
    expect(semanticModel.label).toBe('Full Model');
    expect(Object.keys(semanticModel.contracts!)).toEqual(['alpha.id', 'zeta.id']);
    expect(semanticModel.contracts!['alpha.id']).toContain('### Section: Existing');
    expect(semanticModel.contracts!['alpha.id']).toContain('identity: alpha.id');
    expect(semanticModel.partitionFingerprints).toBeDefined();
  });

  it('keeps readable Plan files when another path is a directory', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const directory = await writeChangeDelta(tempDir, 'broken', { 'elements/unit.md':
      '---\nentity: element-declaration\noperation: ADDED\nidentity: item\nkind: capability\nparent: root\ndefinition: Example\n---\n' });
    for (const file of ['proposal.md', 'tasks.md']) await fs.mkdir(path.join(directory, file));
    await fs.writeFile(path.join(directory, 'design.md'), 'readable');
    const { changes } = await buildViewRuntimeSnapshot(tempDir);
    expect(changes.broken).toMatchObject({ valid: false, changePlan: { 'design.md': 'readable' },
      diagnostics: ['proposal.md', 'tasks.md'].map(file => ({ level: 'ERROR', path: file, message: expect.stringContaining('regular file') })) });
    for (const issue of changes.broken.diagnostics) expect(issue).not.toHaveProperty('repair');
  });

  it('retains each unreadable plan diagnostic alongside readable files', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const directory = await writeChangeDelta(tempDir, 'broken', { 'elements/unit.md':
      '---\nentity: element-declaration\noperation: ADDED\nidentity: item\nkind: capability\nparent: root\ndefinition: Example\n---\n' });
    for (const file of ['proposal.md', 'tasks.md']) await fs.writeFile(path.join(directory, file), Buffer.from([255]));
    await fs.writeFile(path.join(directory, 'design.md'), 'readable');
    const { changes } = await buildViewRuntimeSnapshot(tempDir);
    expect(changes.broken).toMatchObject({ valid: false, changePlan: { 'design.md': 'readable' },
      diagnostics: ['proposal.md', 'tasks.md'].map(file => ({ path: file, repair: { templatePath: expect.stringContaining(file) } })) });
  });

  it('resolves each Authored View selection into the manifest', async () => {
    await writeProjectModel(tempDir, minimalModel({
      elements: [
        { identity: 'domain.a', kind: 'domain', parent: 'root' },
        { identity: 'cap.a1', parent: 'domain.a' },
        { identity: 'domain.b', kind: 'domain', parent: 'root' },
        { identity: 'cap.b1', parent: 'domain.b' },
      ],
      views: [
        { identity: 'everything', include: '"*"' },
        { identity: 'pruned', include: '[root]', exclude: '[domain.b]' },
        { identity: 'multi', include: '[domain.a, domain.b]' },
      ],
    }));

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    // The View Selection control and breadcrumb need a label without re-reading the model.
    expect(snapshot.authoredViews['pruned']!.title).toBe('pruned');

    // The plugin must not re-derive closure or exclude precedence: the manifest carries the result.
    expect(snapshot.authoredViews['pruned']!.selection)
      .toEqual(['cap.a1', 'domain.a', 'root']);
    expect(snapshot.authoredViews['pruned']!.virtualRoot).toBe(false);
    expect(snapshot.authoredViews['multi']!.selection)
      .toEqual(['cap.a1', 'cap.b1', 'domain.a', 'domain.b']);
    expect(snapshot.authoredViews['multi']!.virtualRoot).toBe(true);
    expect(snapshot.authoredViews['everything']!.selection)
      .toEqual(['cap.a1', 'cap.b1', 'domain.a', 'domain.b', 'root']);
    expect(snapshot.authoredViews['everything']!.virtualRoot).toBe(false);
  });

  it('projects the Expected Contract of a change under the same identity key', async () => {
    await writeBaseModel(tempDir);
    await writeChangeDelta(tempDir, 'a-change', { 'elements/alpha.id.md': sectionDelta('Alpha') });

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    const change = snapshot.changes['a-change']!;

    expect(change).not.toHaveProperty('id');
    expect(change).not.toHaveProperty('source');
    expect(change.diffLikec4Sources).toBeDefined();
    expect(change.diffLikec4ElementPaths).toBeDefined();
    expect(change.diffSourceFingerprint).toBeDefined();
    expect(Object.keys(change.contracts!)).toEqual(['alpha.id']);
    expect(change.contracts!['alpha.id']).toContain('### Section: Alpha');
    expect(change.contracts!['alpha.id']).toContain('### Section: Existing');
  });

  it('indexes isolated active Changes deterministically and excludes archive', async () => {
    await writeBaseModel(tempDir);
    for (const change of ['z-change', 'a-change']) {
      await writeChangeDelta(tempDir, change, {
        'elements/alpha.id.md': sectionDelta(change === 'a-change' ? 'Alpha' : 'Zeta'),
      });
    }
    await fs.mkdir(path.join(tempDir, '.xirang', 'changes', 'archive', 'old-change'), { recursive: true });

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    expect(Object.keys(snapshot.changes)).toEqual(['a-change', 'z-change']);
    const alpha = snapshot.changes['a-change']!;
    const zeta = snapshot.changes['z-change']!;
    expect(alpha.valid).toBe(true);
    expect(zeta.valid).toBe(true);
    expect(alpha.changeFingerprint).not.toBe(zeta.changeFingerprint);
    expect(alpha.diff?.entries.some(entry => entry.identity.includes('#Alpha'))).toBe(true);
    expect(alpha.diff?.entries.some(entry => entry.identity.includes('#Zeta'))).toBe(false);
    expect(zeta.diff?.entries.some(entry => entry.identity.includes('#Zeta'))).toBe(true);
    expect(zeta.architecture?.elements.map(element => element.declaration.identity))
      .toEqual(expect.arrayContaining(['root', 'alpha.id']));
  });

  it('removes an archived Change from the live manifest', async ctx => {
    // Windows: the live server's directory watchers hold handles, so renames of watched
    // directories fail with EPERM for the server's lifetime; archive moves document this
    // via their captured-move rollback. Cover these scenarios on macOS and Linux.
    if (process.platform === 'win32') return ctx.skip();
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeBaseModel(tempDir);
    await writeChangeDelta(tempDir, 'archive-me', { 'elements/alpha.id.md': sectionDelta('Archive') });
    const launch: ViewLauncher = async options => {
      options.setRefreshFailureReporter?.(() => undefined);
      const readManifest = async () => JSON.parse(
        await fs.readFile(options.changeManifestFile, 'utf8'),
      ) as ViewRuntimeSnapshot;
      expect((await readManifest()).changes['archive-me']).toBeDefined();

      const changesDir = path.join(tempDir, '.xirang', 'changes');
      await fs.mkdir(path.join(changesDir, 'archive'), { recursive: true });
      await renameWithRetry(
        path.join(changesDir, 'archive-me'),
        path.join(changesDir, 'archive', '2026-01-01-archive-me'),
      );

      // The rebuild pipeline includes a LikeC4 recompile, which can exceed one second
      // on slow CI filesystems (Windows); 500 x 20ms keeps the wait budget generous
      // while fast hosts still exit on the first successful poll.
      for (let attempt = 0; attempt < 1000; attempt += 1) {
        if (!(await readManifest()).changes['archive-me']) return;
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      throw new Error('Live manifest retained the archived Change');
    };

    await new ViewCommand(launch).execute(tempDir);
  });

  it('renders an empty Full Model alongside the first Change and Candidate', async () => {
    const managed = path.join(tempDir, '.xirang');
    await fs.mkdir(managed, { recursive: true });
    await fs.writeFile(path.join(managed, 'config.yaml'), '{}\n');
    const candidate = path.join(managed, 'candidate');
    await fs.mkdir(candidate);
    await fs.writeFile(path.join(candidate, 'build.md'), '# Build\n');
    await fs.writeFile(path.join(candidate, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: 2030-01-02T03:04:05.000Z\nbaseline:\n  kind: clean\n  reference: null\n');
    await writeModel(candidate, minimalModel());
    const added = (unit: string) => `---\noperation: ADDED\n${unit.slice(4)}`;
    await writeChangeDelta(tempDir, 'first-model', {
      'metamodel/product.md': added(elementKindUnit({ identity: 'product', root: true })),
      'elements/product.md': added(elementUnit({ identity: 'product', kind: 'product', parent: null })),
    });

    const launch = vi.fn<ViewLauncher>(async ({ changeManifestFile }) => {
      const snapshot = JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      expect(snapshot.model).toMatchObject({ valid: true, diagnostics: [], architecture: { elements: [] } });
      expect(snapshot.changes['first-model']?.valid).toBe(true);
      expect(snapshot.candidate?.valid).toBe(true);
    });
    await new ViewCommand(launch).execute(tempDir);
    expect(launch).toHaveBeenCalledOnce();
    await expect(fs.lstat(path.join(managed, 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('does not start or publish a cache for an unconfigured model directory', async () => {
    await writeModel(path.join(tempDir, '.xirang', 'model'), minimalModel());
    const launch = vi.fn<ViewLauncher>();
    await expect(new ViewCommand(launch).execute(tempDir)).rejects.toThrow('MISSING_WORKSPACE');
    expect(launch).not.toHaveBeenCalled();
    await expect(fs.lstat(likec4CacheDir(tempDir))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('retains colliding diagnoses from Formal and Delta in one snapshot', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const file = 'elements/broken.md';
    const source = '---\nentity: authored-view\nidentity: [broken\n---\n';
    await fs.writeFile(path.join(tempDir, '.xirang/model', file), source);
    await writeChangeDelta(tempDir, 'broken', { [file]: source });
    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    const issues = snapshot.changes.broken!.diagnostics.filter(item => item.path === file);
    expect(issues.map(item => item.source)).toEqual(['formal', 'delta']);
  });

  it('browses a complete Change target without deriving a comparison from damaged Formal', async () => {
    const fixture = minimalModel({ elements: [{ identity: 'child', kind: 'capability' }] });
    await writeProjectModel(tempDir, fixture);
    const change = 'repair-root';
    const root = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const prior = await fs.readFile(root, 'utf8');
    const fix = (unit: string) => unit.replace('---\n', '---\noperation: MODIFIED\n');
    await writeChangeDelta(tempDir, change, { 'elements/root.md': fix(prior.replace(/^title:.*$/m, 'title: Repaired target')) });
    const before = await buildViewRuntimeSnapshot(tempDir);
    await fs.writeFile(root, prior.replace(/^title:.*$/m, 'title: 7'));
    const cold = await buildViewRuntimeSnapshot(tempDir);
    expect(cold.model).toMatchObject({ valid: false, targetUnavailable: true, architecture: { elements: [] } });
    const damaged = await buildViewRuntimeSnapshot(tempDir, { previous: before });
    expect(damaged.model).toEqual(cold.model);
    expect(damaged.model).not.toHaveProperty('lastPublished');
    const detached = damaged.changes[change]!;
    expect(detached).toMatchObject({ valid: false, comparisonUnavailable: true, targetUnavailable: false,
      likec4Sources: { 'model.c4': expect.stringContaining('Repaired target') },
      diagnostics: expect.arrayContaining([expect.objectContaining({ code: 'INVALID_ELEMENT_TITLE', source: 'formal' })]) });
    expect(detached).not.toHaveProperty('lastPublished');
    expect(detached.diff).toBeUndefined();
    expect(detached.diffLikec4Sources).toBeUndefined();
    expect((await compileChange(tempDir, change)).valid).toBe(false);

    const child = path.join(path.dirname(root), 'child.md');
    const childUnit = await fs.readFile(child, 'utf8');
    await fs.writeFile(child, childUnit.replace(/^title:.*$/m, 'title: 8'));
    const unavailable = (await buildViewRuntimeSnapshot(tempDir, { previous: damaged })).changes[change]!;
    expect(unavailable).toMatchObject({ targetUnavailable: true, architecture: { elements: [] }, likec4ElementPaths: {} });
    expect(unavailable.likec4Sources?.['model.c4']).not.toContain('Repaired target');
    expect(unavailable.sourceFingerprint).not.toBe(detached.sourceFingerprint);

    await fs.writeFile(child, childUnit);
    await fs.writeFile(path.join(path.dirname(root), 'ambiguous.md'), '---\nthis is not a valid declaration\n---\n');
    expect((await buildViewRuntimeSnapshot(tempDir)).changes[change]?.targetUnavailable).toBe(true);
  });

  it.each([
    'outside any Contract section',
    '## Specification\n\n### Section:\nInvalid section title',
    '## Specification\n\n### Section: Details\nMUST be detailed.\n\n#### Acceptance Case:\nInvalid case title',
  ])('browses a determinate Change that removes the host of a damaged Contract', async body => {
    await writeProjectModel(tempDir, minimalModel({ elements: [
      { identity: 'broken', sections: body }, { identity: 'kept' },
    ] }));
    const file = 'elements/broken.md';
    await writeChangeDelta(tempDir, 'repair', {
      [file]: '---\nentity: element-declaration\nidentity: broken\noperation: REMOVED\n---\n',
    });
    await writeChangeDelta(tempDir, 'keeps-damage', {
      'elements/kept.md': elementUnit({ identity: 'kept' }).replace('---\n', '---\noperation: MODIFIED\n'),
    });
    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    expect(snapshot.model.valid).toBe(false);
    expect(snapshot.changes.repair).toMatchObject({ valid: false, comparisonUnavailable: true, targetUnavailable: false });
    expect(Object.keys(snapshot.changes.repair!.likec4ElementPaths!).sort()).toEqual(['kept', 'root']);
    expect(snapshot.changes.repair!.diff).toBeUndefined();
    expect(snapshot.changes['keeps-damage']?.targetUnavailable).toBe(true);
  });

  it('recomputes an invalid Change comparison when only Formal is repaired', async () => {
    await writeProjectModel(tempDir, minimalModel({ elements: [{ identity: 'child' }] }));
    const root = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const goodRoot = await fs.readFile(root, 'utf8');
    const change = 'invalid-parent';
    await writeChangeDelta(tempDir, change, {
      'elements/child.md': elementUnit({ identity: 'child', parent: 'absent' }).replace('---\n', '---\noperation: MODIFIED\n'),
    });
    await fs.writeFile(root, goodRoot.replace(/^title:.*$/m, 'title: 7'));
    const previous = await buildViewRuntimeSnapshot(tempDir);
    expect(previous.changes[change]).toMatchObject({ comparisonUnavailable: true, targetUnavailable: true });
    await fs.writeFile(root, goodRoot);
    const fresh = await buildViewRuntimeSnapshot(tempDir);
    const refreshed = await buildViewRuntimeSnapshot(tempDir, { previous });
    expect(refreshed.model.valid).toBe(true);
    expect(refreshed.changes[change]?.valid).toBe(false);
    expect(refreshed.changes[change]?.comparisonUnavailable).toBeUndefined();
    expect(refreshed.changes[change]?.diff).toBeDefined();
    expect(refreshed.changes[change]).toEqual(fresh.changes[change]);
  });

  it('starts with the independently valid Candidate when Formal is damaged', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const candidate = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidate, { recursive: true });
    await fs.writeFile(path.join(candidate, 'candidate.yaml'), 'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n');
    await fs.writeFile(path.join(candidate, 'build.md'), '# Build\n');
    await writeModel(candidate, {
      ...minimalModel(),
      elements: [...minimalModel().elements!, { identity: 'candidate-only', kind: 'domain', parent: 'root' }],
    });
    const cache = likec4CacheDir(tempDir);
    await new ViewCommand(async () => undefined).execute(tempDir);
    const published = await fs.readFile(path.join(cache, 'model.c4'));
    await fs.rm(path.join(tempDir, '.xirang', 'model', 'elements', 'root.md'));
    const launch = vi.fn<ViewLauncher>(async ({ changeManifestFile, likec4SourceDir }) => {
      const snapshot = JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      expect(snapshot.model.valid).toBe(false);
      expect(likec4SourceDir).not.toBe(cache);
      expect(snapshot.candidate).toMatchObject({ valid: true, likec4ElementPaths: { 'candidate-only': expect.any(String) },
        diagnostics: [expect.objectContaining({ code: 'MISSING_PROJECT_ROOT', source: 'formal' })] });
      expect(snapshot.candidate!.diff).toBeUndefined();
    });
    await new ViewCommand(launch).execute(tempDir);
    expect(launch).toHaveBeenCalledOnce();
    expect(await fs.readFile(path.join(cache, 'model.c4'))).toEqual(published);
  });

  it('rejects a linked managed workspace without writing a cache', async context => {
    if (process.platform === 'win32') return context.skip();
    await writeBaseModel(tempDir);
    const nested = path.join(tempDir, 'nested');
    const outside = path.join(tempDir, 'elsewhere');
    await fs.mkdir(nested);
    const managed = path.join(nested, '.xirang');
    await fs.symlink(outside, managed);
    const launch = vi.fn<ViewLauncher>();
    await expect(new ViewCommand(launch).execute(nested)).rejects.toThrow(/INVALID_SEMANTIC_DIRECTORY/);
    await fs.mkdir(outside);
    await expect(new ViewCommand(launch).execute(nested)).rejects.toThrow(/INVALID_SEMANTIC_DIRECTORY/);
    expect(launch).not.toHaveBeenCalled();
    expect(await fs.readdir(outside)).toEqual([]);
    await expect(fs.lstat(likec4CacheDir(tempDir))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('reports one fingerprint per Semantic Model partition', async () => {
    await writeBaseModel(tempDir);
    await writeChangeDelta(tempDir, 'contract-only', { 'elements/alpha.id.md': sectionDelta('Alpha') });

    const before = await buildViewRuntimeSnapshot(tempDir);
    const beforeSource = before.changes['contract-only']!;
    expect(Object.keys(beforeSource.partitionFingerprints!).sort())
      .toEqual(['elements', 'metamodel', 'relationships', 'views']);

    await writeChangeDelta(tempDir, 'contract-only', {
      'views/detail.md': '---\noperation: ADDED\nentity: authored-view\nidentity: detail\ninclude: "*"\n---\n',
    });
    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before, onlyChange: 'contract-only' });
    const afterSource = after.changes['contract-only']!;

    expect(afterSource.changeFingerprint).not.toBe(beforeSource.changeFingerprint);
    expect(afterSource.partitionFingerprints!.views).not.toBe(beforeSource.partitionFingerprints!.views);
    expect(afterSource.partitionFingerprints!.elements).toBe(beforeSource.partitionFingerprints!.elements);
  });

  it('projects top-level Declarations without cloning child-only diff details', () => {
    const beforeDefinition = `Before ${'界'.repeat(130)}.\n\nBefore boundary.`;
    const afterDefinition = `After ${'🚀'.repeat(130)}.\n\nAfter boundary.`;
    const children = [
      { kind: 'property' as const, identity: 'alpha.id#definition', operation: 'MODIFIED' as const, before: beforeDefinition, after: afterDefinition },
      { kind: 'acceptance-case' as const, identity: 'alpha.id#Behavior#Preserved', operation: 'ADDED' as const, after: { body: 'Preserved' } },
    ];
    const diff: ChangeDiff = {
      schemaVersion: '1',
      change: 'definition-change',
      valid: true,
      formalFingerprint: 'formal',
      changeFingerprint: 'change',
      summary: { total: 2, ADDED: 0, MODIFIED: 2, REMOVED: 0 },
      entries: [
        {
          kind: 'element-declaration',
          identity: 'alpha.id',
          operation: 'MODIFIED',
          before: { identity: 'alpha.id', kind: 'capability', parent: 'root', title: 'Alpha', definition: beforeDefinition },
          after: { identity: 'alpha.id', kind: 'capability', parent: 'root', title: 'Alpha', definition: afterDefinition },
        },
        { kind: 'section', identity: 'alpha.id#Behavior', operation: 'MODIFIED', children },
      ],
      diagnostics: [],
    };

    const projected = projectBrowserDiff(diff);

    expect(projected.entries[0]).toMatchObject({
      before: { definition: beforeDefinition, summary: definitionExcerpt(beforeDefinition), description: beforeDefinition },
      after: { definition: afterDefinition, summary: definitionExcerpt(afterDefinition), description: afterDefinition },
    });
    expect(projected.entries[1]).not.toBe(diff.entries[1]);
    expect(projected.entries[1].children).toBe(children);
    expect(projected.entries[1].children).toEqual(children);
  });

  it('retains invalid active changes with their diagnostics', async () => {
    await writeBaseModel(tempDir);
    await writeChangeDelta(tempDir, 'broken', {
      'elements/ghost.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: ghost.id\nkind: capability\nparent: root\ntitle: Ghost\ndefinition: Ghost definition.\n---\n',
    });

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    expect(snapshot.changes['broken']).toEqual(
      expect.objectContaining({ change: 'broken', valid: false, diagnostics: expect.any(Array) }),
    );
  });

  it('fails without launching when no Xirang project exists', async () => {
    const launch = vi.fn<ViewLauncher>().mockResolvedValue(undefined);

    await expect(new ViewCommand(launch).execute(tempDir)).rejects.toThrow(
      '未找到 Xirang 项目',
    );
    expect(launch).not.toHaveBeenCalled();
  });

  it('builds the complete candidate source from one snapshot', async () => {
    await writeBaseModel(tempDir);
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    await writeModel(candidateRoot, minimalModel({
      elements: [
        { identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha definition', sections: CONTRACT },
        { identity: 'beta.id', parent: 'root', title: 'Beta', definition: 'Beta candidate definition' },
      ],
    }));

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    expect(snapshot.candidate).toBeDefined();
    expect(snapshot.candidate!.id).toBe('candidate');
    expect(snapshot.candidate!.label).toBe('Candidate');
    expect(snapshot.candidate!.valid).toBe(true);
    expect(snapshot.candidate!.architecture).toBeDefined();
    expect(snapshot.candidate!.architecture!.elements.map(e => e.declaration.identity)).toContain('beta.id');
    expect(snapshot.candidate!.contracts).toBeDefined();
    expect(Object.keys(snapshot.candidate!.contracts!)).toEqual(['alpha.id']);
    expect(snapshot.candidate!.diff).toBeDefined();
    expect(snapshot.candidate!.diffArchitecture).toBeDefined();
    expect(snapshot.candidate!.diffLikec4Sources).toBeDefined();
    expect(snapshot.candidate!.diffLikec4ElementPaths).toBeDefined();
  });

  it('retains invalid Candidate with diagnostics and partial architecture when parseable', async () => {
    await writeBaseModel(tempDir);
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    await writeModel(candidateRoot, minimalModel({
      elements: [
        { identity: 'ghost.id', parent: 'root', title: 'Ghost', definition: 'Ghost candidate' },
      ],
    }));
    await fs.writeFile(
      path.join(candidateRoot, 'elements', 'broken.md'),
      '---\noperation: ADDED\nentity: element-declaration\nidentity: broken.id\nkind: capability\nparent: nonexistent\ntitle: Broken\ndefinition: Broken element\n---\n',
      'utf8',
    );

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    expect(snapshot.candidate).toBeDefined();
    expect(snapshot.candidate!.valid).toBe(false);
    expect(snapshot.candidate!.diagnostics.length).toBeGreaterThan(0);
    expect(snapshot.candidate!.architecture).toBeDefined();
    expect(snapshot.candidate!.architecture!.elements.map(e => e.declaration.identity)).toContain('ghost.id');
  });

  it('carries the Candidate target and diff in one unified source', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    
    // Write required candidate files
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    
    const modifiedModel = minimalModel();
    modifiedModel.elements[0].definition = 'Modified definition for Candidate';
    await writeModel(candidateRoot, modifiedModel);

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    expect(snapshot.candidate).toBeDefined();
    expect('candidateDiff' in snapshot).toBe(false);
    expect(snapshot.candidate!.partitionFingerprints).toBeDefined();
    expect(snapshot.candidate!.sourceFingerprint).toBeDefined();
    expect(snapshot.candidate!.architecture).toBeDefined();
    expect(snapshot.candidate!.diff).toBeDefined();
  });

  it('provides the before-after union sources to the Candidate for removed ghosts', async () => {
    await writeBaseModel(tempDir);
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    await writeModel(candidateRoot, minimalModel({
      elements: [
        { identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha candidate definition', sections: CONTRACT },
        { identity: 'gamma.id', parent: 'root', title: 'Gamma', definition: 'Gamma definition' },
      ],
    }));

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    const candidate = snapshot.candidate!;
    expect(candidate.diffLikec4Sources).toBeDefined();
    expect(candidate.diffLikec4ElementPaths).toBeDefined();
    expect(candidate.diffArchitecture!.elements.map(element => element.declaration.identity)).toEqual(
      expect.arrayContaining(['alpha.id', 'gamma.id']),
    );
    expect(candidate.diffSourceFingerprint).toBeDefined();
    expect(candidate.diffSourceFingerprint).not.toBe(candidate.sourceFingerprint);
  });
});

describe('Manifest version 5', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-view-manifest-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('emits a version 5 manifest with one unified candidate source', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    
    const modifiedModel = minimalModel();
    modifiedModel.elements[0].definition = 'Modified for candidate test';
    await writeModel(candidateRoot, modifiedModel);

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    
    expect(snapshot.version).toBe(5);
    expect(snapshot.model).toBeDefined();
    expect(snapshot.candidate).toBeDefined();
    expect('candidateDiff' in snapshot).toBe(false);

    expect(snapshot.candidate!.valid).toBe(true);
    expect(snapshot.candidate!.sourceFingerprint).toBeDefined();
    expect(snapshot.candidate!.diff).toBeDefined();
    expect(snapshot.candidate!.diagnostics).toEqual([]);
  });

  it('omits candidate sources when no active candidate exists', async () => {
    await writeProjectModel(tempDir, minimalModel());

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    
    expect(snapshot.version).toBe(5);
    expect(snapshot.model).toBeDefined();
    expect(snapshot.candidate).toBeUndefined();
    expect(snapshot.changes).toBeDefined();
  });

  it('refreshes the candidate source after candidate changes', async () => {
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', {
      'elements/alpha.md': '---\noperation: ADDED\nentity: element\nidentity: alpha\nkind: component\nparent: project.id\n---\n# Alpha\n',
    });
    
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build V1\n', 'utf8');
    await writeModel(candidateRoot, minimalModel());

    const before = await buildViewRuntimeSnapshot(tempDir);
    const beforeCandidateFingerprint = before.candidate!.sourceFingerprint;
    const beforeModelFingerprint = before.model.sourceFingerprint;
    const beforeChangeFingerprint = before.changes['test-change']!.sourceFingerprint;

    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build V2\n', 'utf8');

    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before });

    expect(after.candidate!.sourceFingerprint).not.toBe(beforeCandidateFingerprint);
    expect(after.model.sourceFingerprint).toBe(beforeModelFingerprint);
    expect(after.changes['test-change']!.sourceFingerprint).toBe(beforeChangeFingerprint);
  });

  it('refreshes model dependent sources after model changes', async () => {
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', {
      'elements/alpha.md': '---\noperation: ADDED\nentity: element\nidentity: alpha\nkind: component\nparent: project.id\n---\n# Alpha\n',
    });
    
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    await writeModel(candidateRoot, minimalModel());

    const before = await buildViewRuntimeSnapshot(tempDir);
    const beforeModelFingerprint = before.model.sourceFingerprint;
    const beforeCandidateFingerprint = before.candidate!.sourceFingerprint;
    const beforeChangeFingerprint = before.changes['test-change']!.sourceFingerprint;

    const modifiedModel = minimalModel();
    modifiedModel.elements[0].definition = 'Modified definition';
    await writeProjectModel(tempDir, modifiedModel);

    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before });

    expect(after.model.sourceFingerprint).not.toBe(beforeModelFingerprint);
    expect(after.candidate!.sourceFingerprint).not.toBe(beforeCandidateFingerprint);
    expect(after.changes['test-change']!.sourceFingerprint).not.toBe(beforeChangeFingerprint);
  });
});

describe('normalizeWatcherPath', () => {
  it('uses POSIX containment without rewriting literal backslashes', () => {
    const root = '/workspace/literal\\backslash/.xirang';
    expect(normalizeWatcherPath(`${root}/model/elements/foo.md`, root, path.posix)).toBe('model/elements/foo.md');
    expect(normalizeWatcherPath(`${root}/changes/a\\b/design.md`, root, path.posix)).toBe('changes/a\\b/design.md');
    expect(normalizeWatcherPath('/workspace/literal/backslash/.xirang/model/elements/foo.md', root, path.posix)).toBeNull();
    expect(normalizeWatcherPath('../outside.md', root, path.posix)).toBeNull();
  });

  it('uses Windows containment and returns portable detection keys', () => {
    const root = 'C:\\work\\.xirang';
    const raw = Buffer.from('c:\\work\\.xirang\\changes\\my-change/elements/bar.md');
    expect(normalizeWatcherPath(raw, root, path.win32)).toBe('changes/my-change/elements/bar.md');
    expect(normalizeWatcherPath('model/elements/foo.md', root, path.win32)).toBe('model/elements/foo.md');
    expect(normalizeWatcherPath('D:\\outside.md', root, path.win32)).toBeNull();
  });
});

describe('changeFromWatcherPath', () => {
  it('detects both a Change directory event and its descendants', () => {
    expect(changeFromWatcherPath('changes/my-change')).toBe('my-change');
    expect(changeFromWatcherPath('changes/my-change/elements/foo.md')).toBe('my-change');
  });

  it('ignores archive and unrelated paths', () => {
    expect(changeFromWatcherPath('changes/archive/2026-01-01-my-change')).toBeNull();
    expect(changeFromWatcherPath('model/elements/foo.md')).toBeNull();
  });
});

describe('watcherRefreshForPath', () => {
  it('refreshes all sources for archive-side and missing-filename events', () => {
    expect(watcherRefreshForPath('changes')).toEqual({ all: true });
    expect(watcherRefreshForPath('changes/archive/2026-01-01-my-change')).toEqual({ all: true });
    expect(watcherRefreshForPath(null)).toEqual({ all: true });
  });

  it('refreshes only the affected active Change for its events', () => {
    expect(watcherRefreshForPath('changes/my-change')).toEqual({ all: false, change: 'my-change' });
  });

  it('refreshes only the Candidate for candidate events', () => {
    expect(watcherRefreshForPath('candidate')).toEqual({ all: false, candidate: true });
    expect(watcherRefreshForPath('candidate/elements/foo.md')).toEqual({ all: false, candidate: true });
  });
});

describe('Model-axis manifest sources', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-view-model-axis-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('resolves change authoredViews against the change target model', async () => {
    await writeProjectModel(tempDir, minimalModel({
      elements: [
        { identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha definition' },
      ],
      views: [
        { identity: 'everything', include: '"*"' },
        { identity: 'scoped', include: '[alpha.id]' },
      ],
    }));
    await writeChangeDelta(tempDir, 'a-change', {
      'elements/beta.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: beta\nkind: capability\nparent: root\ntitle: Beta\ndefinition: Beta definition\n---\n',
    });

    const snapshot = await buildViewRuntimeSnapshot(tempDir);
    const change = snapshot.changes['a-change']!;
    expect(change.valid).toBe(true);

    // The change target adds beta, so its full-model selection expands beyond the formal one.
    expect(change.authoredViews!['everything']!.selection).toEqual(['alpha.id', 'beta', 'root']);
    expect(change.authoredViews!['scoped']!.selection).toEqual(['alpha.id']);
    // The top-level formal resolution stays bound to the formal instance.
    expect(snapshot.authoredViews['everything']!.selection).toEqual(['alpha.id', 'root']);
  });

  it('resolves candidate authoredViews against the candidate target model', async () => {
    await writeProjectModel(tempDir, minimalModel({
      elements: [{ identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha definition' }],
      views: [{ identity: 'everything', include: '"*"' }],
    }));
    const candidateRoot = path.join(tempDir, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    await writeModel(candidateRoot, minimalModel({
      elements: [
        { identity: 'alpha.id', parent: 'root', title: 'Alpha', definition: 'Alpha definition' },
        { identity: 'beta', parent: 'root', title: 'Beta', definition: 'Beta definition' },
      ],
      views: [{ identity: 'everything', include: '"*"' }],
    }));

    const snapshot = await buildViewRuntimeSnapshot(tempDir);

    expect(snapshot.candidate!.label).toBe('Candidate');
    expect(snapshot.candidate!.authoredViews!['everything']!.selection)
      .toEqual(['alpha.id', 'beta', 'root']);
    expect(snapshot.authoredViews['everything']!.selection).toEqual(['alpha.id', 'root']);
  });
});

describe('buildViewRuntimeSnapshot candidate-only refresh', () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-cand-refresh-'));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  async function writeCandidateSource(root: string): Promise<string> {
    const candidateRoot = path.join(root, '.xirang', 'candidate');
    await fs.mkdir(candidateRoot, { recursive: true });
    await fs.writeFile(
      path.join(candidateRoot, 'candidate.yaml'),
      'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n',
      'utf8',
    );
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build\n', 'utf8');
    return candidateRoot;
  }

  it('reuses model, authored views and changes on a candidate-only edit', async () => {
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', {
      'elements/alpha.md': '---\noperation: ADDED\nentity: element\nidentity: alpha\nkind: component\nparent: project.id\n---\n# Alpha\n',
    });
    const candidateRoot = await writeCandidateSource(tempDir);
    await writeModel(candidateRoot, minimalModel());

    const before = await buildViewRuntimeSnapshot(tempDir);
    await fs.writeFile(path.join(candidateRoot, 'build.md'), '# Build V2\n', 'utf8');

    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before, onlyCandidate: true });

    expect(after.candidate!.sourceFingerprint).not.toBe(before.candidate!.sourceFingerprint);
    expect(after.model).toBe(before.model);
    expect(after.authoredViews).toBe(before.authoredViews);
    expect(after.changes).toBe(before.changes);
  });

  it('falls back to a full rebuild when the formal model changed', async () => {
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', {
      'elements/alpha.md': '---\noperation: ADDED\nentity: element\nidentity: alpha\nkind: component\nparent: project.id\n---\n# Alpha\n',
    });
    const candidateRoot = await writeCandidateSource(tempDir);
    await writeModel(candidateRoot, minimalModel());

    const before = await buildViewRuntimeSnapshot(tempDir);
    const modifiedModel = minimalModel();
    modifiedModel.elements![0]!.definition = 'Modified definition';
    await writeProjectModel(tempDir, modifiedModel);

    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before, onlyCandidate: true });

    expect(after.model).not.toBe(before.model);
    expect(after.model.sourceFingerprint).not.toBe(before.model.sourceFingerprint);
  });

  it('drops the candidate when its directory was removed', async () => {
    await writeProjectModel(tempDir, minimalModel());
    const candidateRoot = await writeCandidateSource(tempDir);
    await writeModel(candidateRoot, minimalModel());

    const before = await buildViewRuntimeSnapshot(tempDir);
    await fs.rm(candidateRoot, { recursive: true, force: true });

    const after = await buildViewRuntimeSnapshot(tempDir, { previous: before, onlyCandidate: true });

    expect(after.candidate).toBeUndefined();
    expect(after.model).toBe(before.model);
    expect(after.changes).toBe(before.changes);
  });

  it.for([
    ['none', 'ready'], ['transient EPERM', 'ready'], ['persistent EPERM', 'ready'],
    ['persistent EPERM', 'edits before server ready'],
  ] as const)('refreshes only the Candidate through the watcher (rename failure: %s, server: %s)', async ([failure, readiness], ctx) => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', {
      'elements/alpha.md': '---\noperation: ADDED\nentity: element\nidentity: alpha\nkind: component\nparent: project.id\n---\n# Alpha\n',
    });
    const candidateRoot = await writeCandidateSource(tempDir);
    await writeModel(candidateRoot, minimalModel());

    const launch: ViewLauncher = async options => {
      const reportFailure = vi.fn();
      const ready = () => options.setRefreshFailureReporter?.(reportFailure);
      if (readiness === 'ready') ready();
      const readManifest = async () => JSON.parse(
        await fs.readFile(options.changeManifestFile, 'utf8'),
      ) as ViewRuntimeSnapshot;
      const before = await readManifest();
      const artifactFile = path.join(likec4CacheDir(tempDir), 'model.c4');
      const artifactMtime = (await fs.stat(artifactFile)).mtimeMs;
      const buildFile = path.join(candidateRoot, 'build.md');
      const originalRename = fs.rename.bind(fs);
      let attempts = 0;
      let blocked = failure === 'persistent EPERM';
      const rename = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
        if (await samePath(to, options.changeManifestFile)) {
          attempts++;
          if (blocked || (failure === 'transient EPERM' && attempts === 1)) {
            throw Object.assign(new Error('EPERM: manifest is held open'), { code: 'EPERM' });
          }
        }
        await originalRename(from, to);
      });
      const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      try {
        await fs.writeFile(buildFile, '# Build V2\n', 'utf8');
        if (readiness === 'edits before server ready') {
          await new Promise(resolve => setTimeout(resolve, 175));
          expect(attempts).toBe(0);
          expect(await readManifest()).toEqual(before);
          ready();
        }
        if (blocked) {
          await vi.waitFor(() => expect(error).toHaveBeenCalledWith(JSON.stringify({
            code: 'VIEW_RUNTIME_REFRESH_FAILED', message: 'View refresh failed: EPERM: manifest is held open',
          })), { timeout: 20_000, interval: 20 });
          expect(attempts).toBe(5);
          expect(reportFailure).toHaveBeenCalledWith(expect.any(Number), expect.objectContaining({
            code: 'VIEW_RUNTIME_REFRESH_FAILED', message: 'EPERM: manifest is held open',
          }));
          expect(await readManifest()).toEqual(before);
          expect(await fs.readdir(path.dirname(options.changeManifestFile)))
            .toEqual([path.basename(options.changeManifestFile)]);
          blocked = false;
          await fs.writeFile(buildFile, '# Build V3\n', 'utf8');
        }

        for (let attempt = 0; attempt < 500; attempt += 1) {
          const after = await readManifest();
          if (after.candidate?.sourceFingerprint !== before.candidate?.sourceFingerprint) {
            expect(attempts).toBeGreaterThanOrEqual(failure === 'transient EPERM' ? 2 : 1);
            expect(error).toHaveBeenCalledTimes(failure === 'persistent EPERM' ? 1 : 0);
            expect(after.model.sourceFingerprint).toBe(before.model.sourceFingerprint);
            expect(after.changes['test-change']!.sourceFingerprint)
              .toBe(before.changes['test-change']!.sourceFingerprint);
            expect((await fs.stat(artifactFile)).mtimeMs).toBe(artifactMtime);
            return;
          }
          await new Promise(resolve => setTimeout(resolve, 20));
        }
        throw new Error('Candidate edit did not refresh the live manifest');
      } finally {
        rename.mockRestore();
        error.mockRestore();
      }
    };

    await new ViewCommand(launch).execute(tempDir, { json: true });
  });

  it('watches Formal, Candidate and active Change in a POSIX root containing a literal backslash', async ctx => {
    if (path.sep !== '/' || !(await fsWatchSupported())) return ctx.skip();
    const root = path.join(tempDir, 'work\\tree');
    await writeBaseModel(root);
    const candidate = await writeCandidateSource(root);
    await writeModel(candidate, minimalModel());
    const change = 'watched';
    await writeChangeDelta(root, change, { 'elements/alpha.md': sectionDelta('Original Section') });
    await new ViewCommand(async ({ changeManifestFile, setRefreshFailureReporter }) => {
      setRefreshFailureReporter?.(() => undefined);
      const current = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      const initial = await current();
      const changeFile = path.join(root, '.xirang', 'changes', change, 'elements/alpha.md');
      const formalFile = path.join(root, '.xirang', 'model', 'elements', 'alpha.id.md');
      const formal = await fs.readFile(formalFile, 'utf8');
      await fs.writeFile(path.join(candidate, 'build.md'), '# Edited the Candidate plan\n');
      await vi.waitFor(async () => expect((await current()).candidate?.sourceFingerprint)
        .not.toBe(initial.candidate?.sourceFingerprint), { timeout: 20_000 });
      await fs.writeFile(changeFile, sectionDelta('Updated Section'));
      await vi.waitFor(async () => expect((await current()).changes[change]?.contracts?.['alpha.id'])
        .toContain('Updated Section'), { timeout: 20_000 });
      await fs.writeFile(formalFile, formal.replace('The system SHALL preserve', 'The system SHALL continue to preserve'));
      await vi.waitFor(async () => expect((await current()).model.contracts['alpha.id'])
        .toContain('continue to preserve'), { timeout: 20_000 });
    }).execute(root);
  }, 20_000);

  it('publishes a full refresh when Formal disappears while the Browser is open', async ctx => {
    // Windows: the live server's directory watchers hold handles, so renames of watched
    // directories fail with EPERM for the server's lifetime; archive moves document this
    // via their captured-move rollback. Cover these scenarios on macOS and Linux.
    if (process.platform === 'win32') return ctx.skip();
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    await fs.writeFile(path.join(tempDir, '.xirang', 'config.yaml'), '{}\n');
    const formal = path.join(tempDir, '.xirang', 'model');
    const launch: ViewLauncher = async ({ changeManifestFile, likec4SourceDir, setRefreshFailureReporter }) => {
      setRefreshFailureReporter?.(() => undefined);
      const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      const original = await readManifest();
      expect(original.model.valid).toBe(true);
      await renameWithRetry(formal, path.join(tempDir, 'saved-model'));
      await expect.poll(async () => (await readManifest()).modelFingerprint, { timeout: 20_000 }).not.toBe(original.modelFingerprint);
      expect((await readManifest()).model).toMatchObject({ valid: true, diagnostics: [], architecture: { elements: [] } });
      expect(await fs.readFile(path.join(likec4SourceDir, 'model.c4'), 'utf8')).not.toContain('Project root definition.');
    };
    await new ViewCommand(launch).execute(tempDir);
  }, 10_000);

  it('rebuilds the complete cache when an invalid Formal model is restored byte for byte', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const unit = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const originalUnit = await fs.readFile(unit, 'utf8');
    const launch: ViewLauncher = async ({ changeManifestFile, likec4SourceDir, setRefreshFailureReporter }) => {
      setRefreshFailureReporter?.(() => undefined);
      const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      const before = await readManifest();
      const artifact = path.join(likec4SourceDir, 'model.c4');
      const beforeArtifact = await fs.readFile(artifact);
      await fs.writeFile(unit, originalUnit.replace(/^title:.*$/m, 'title: 7'));
      await expect.poll(async () => (await readManifest()).model.valid, { timeout: 20_000 }).toBe(false);
      const broken = await readManifest();
      expect(broken.model.diagnostics).toContainEqual(expect.objectContaining({ code: 'INVALID_ELEMENT_TITLE' }));
      expect(broken.modelFingerprint).not.toBe(before.modelFingerprint);
      expect(broken.model).toMatchObject({ targetUnavailable: true, architecture: { elements: [] } });
      expect(broken.model).not.toHaveProperty('lastPublished');
      expect(await fs.readFile(artifact)).toEqual(beforeArtifact);
      await fs.rm(artifact);
      await fs.writeFile(unit, originalUnit);
      await expect.poll(async () => (await readManifest()).model.valid, { timeout: 20_000 }).toBe(true);
      const repaired = await readManifest();
      expect(repaired.modelFingerprint).toBe(before.modelFingerprint);
      expect(repaired.model.diagnostics).toEqual([]);
      expect((await fs.readdir(likec4SourceDir)).sort()).toEqual(Object.keys(before.model.likec4Sources).sort());
      for (const [file, content] of Object.entries(before.model.likec4Sources)) {
        expect(await fs.readFile(path.join(likec4SourceDir, file), 'utf8')).toBe(content);
      }
    };
    await new ViewCommand(launch).execute(tempDir);
  }, 15_000);

  it('republishes the managed cache after repairing a damaged cold start without restarting the viewer', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const unit = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const original = await fs.readFile(unit, 'utf8');
    const artifact = path.join(likec4CacheDir(tempDir), 'model.c4');
    await new ViewCommand(async () => undefined).execute(tempDir);
    const oldCache = await fs.readFile(artifact, 'utf8');
    await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: 7'));
    await new ViewCommand(async ({ changeManifestFile, likec4SourceDir, setRefreshFailureReporter }) => {
      setRefreshFailureReporter?.(() => undefined);
      expect(await fs.readFile(artifact, 'utf8')).toBe(oldCache);
      await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: Recovered cold start'));
      const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      await expect.poll(async () => (await readManifest()).model.valid, { timeout: 20_000 }).toBe(true);
      const published = (await readManifest()).model.likec4Sources['model.c4'];
      expect(published).toContain('Recovered cold start');
      expect(await fs.readFile(artifact, 'utf8')).toBe(published);
      expect(await fs.readFile(path.join(likec4SourceDir, 'model.c4'), 'utf8')).toBe(published);
    }).execute(tempDir);
  }, 10_000);

  it.for(['invalid-source', 'cache-publication-failure'] as const)(
    'rebuilds both caches on the first empty Formal recovery after %s',
    { timeout: 30_000 },
    async (failure, ctx) => {
    // Windows: the live server's directory watchers hold handles, so renames of watched
    // directories fail with EPERM for the server's lifetime; archive moves document this
    // via their captured-move rollback. Cover these scenarios on macOS and Linux.
    if (process.platform === 'win32') return ctx.skip();
      if (!(await fsWatchSupported())) return ctx.skip();
      await writeProjectModel(tempDir, minimalModel());
      const formal = path.join(tempDir, '.xirang', 'model');
      const saved = path.join(tempDir, 'unmanaged-model');
      const cache = likec4CacheDir(tempDir);
      if (failure === 'invalid-source') {
        const unit = path.join(formal, 'elements', 'root.md');
        const original = await fs.readFile(unit, 'utf8');
        await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: 7'));
      } else {
        await renameWithRetry(formal, saved);
        await fs.writeFile(cache, 'The managed cache destination is not a directory.');
      }

      await new ViewCommand(async ({ changeManifestFile, likec4SourceDir: live, setRefreshFailureReporter }) => {
        setRefreshFailureReporter?.(() => undefined);
        const read = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
        const diagnostic = failure === 'invalid-source' ? 'INVALID_ELEMENT_TITLE' : 'VIEW_CACHE_PUBLICATION_FAILED';
        const initial = await read();
        expect(initial.model.valid).toBe(false);
        expect(initial.model.diagnostics).toContainEqual(expect.objectContaining({ code: diagnostic }));
        expect(live).not.toBe(cache);
        await fs.rm(path.join(live, 'model.c4'));

        if (failure === 'invalid-source') await renameWithRetry(formal, saved);
        else {
          await fs.rm(cache);
          await fs.mkdir(formal);
        }

        await expect.poll(async () => (await read()).model.valid, { timeout: 20_000 }).toBe(true);
        const recovered = await read();
        expect(recovered.model).toMatchObject({ diagnostics: [], architecture: { elements: [] } });
        for (const directory of [cache, live]) {
          expect((await fs.readdir(directory)).sort()).toEqual(Object.keys(recovered.model.likec4Sources).sort());
          for (const [file, content] of Object.entries(recovered.model.likec4Sources)) {
            expect(await fs.readFile(path.join(directory, file), 'utf8')).toBe(content);
          }
        }
      }).execute(tempDir);
    },
  );

  it('reports a staging validation failure without exposing those sources', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const unit = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const original = await fs.readFile(unit, 'utf8');
    await new ViewCommand(async ({ changeManifestFile, setRefreshFailureReporter }) => {
      const reportFailure = vi.fn();
      setRefreshFailureReporter?.(reportFailure);
      const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      vi.mocked(runLikeC4).mockRejectedValueOnce(new Error('staged LikeC4 validation failed'));
      await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: Pending cache refresh'));
      await expect.poll(readManifest, { timeout: 20_000 }).toMatchObject({
        formalPublicationIssue: { code: 'VIEW_CACHE_PUBLICATION_FAILED', message: 'staged LikeC4 validation failed' },
        model: { targetUnavailable: true },
      });
      expect(JSON.stringify(await readManifest())).not.toContain('Pending cache refresh');
      expect(reportFailure).not.toHaveBeenCalled();
    }).execute(tempDir);
    }, 30_000);

  it('offers a separate valid Candidate target while warm Formal cache publication still fails', async ctx => {
    // Windows: the live server's directory watchers hold handles, so renames of watched
    // directories fail with EPERM for the server's lifetime; archive moves document this
    // via their captured-move rollback. Cover these scenarios on macOS and Linux.
    if (process.platform === 'win32') return ctx.skip();
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const formalUnit = path.join(tempDir, '.xirang', 'model', 'elements', 'root.md');
    const initialUnit = await fs.readFile(formalUnit, 'utf8');
    const candidate = await writeCandidateSource(tempDir);
    await writeModel(candidate, minimalModel({ elements: [{ identity: 'candidate.child', title: 'Independent updated Candidate' }] }));
    const staged = path.join(tempDir, 'staged-candidate');
    await fs.rename(candidate, staged);
    await new ViewCommand(async ({ changeManifestFile, likec4SourceDir: live, setRefreshFailureReporter }) => {
      const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      const reportFailure = vi.fn();
      setRefreshFailureReporter?.(reportFailure);
      const rename = fs.rename.bind(fs);
      let blocked = true;
      const publisher = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
        if (blocked && await samePath(to, path.join(live, 'relations.c4'))) throw new Error('Persistent Formal cache rename failure');
        return rename(from, to);
      });
      try {
        await fs.writeFile(formalUnit, initialUnit.replace(/^title:.*$/m, 'title: Pending Formal'));
        await expect.poll(async () => (await readManifest()).formalPublicationIssue?.code, { timeout: 20_000 })
          .toBe('VIEW_CACHE_PUBLICATION_FAILED');
        expect((await readManifest()).candidate).toBeUndefined();
        await renameWithRetry(staged, candidate);
        await expect.poll(async () => (await readManifest()).candidate?.likec4Sources?.['model.c4'], { timeout: 20_000 })
          .toContain('Independent updated Candidate');
        const degraded = await readManifest();
        expect(degraded.model).toMatchObject({ targetUnavailable: true, diagnostics: [{ code: 'VIEW_CACHE_PUBLICATION_FAILED' }] });
        expect(degraded.candidate).toMatchObject({ valid: true, comparisonUnavailable: true });
        expect(degraded.candidate?.diffLikec4Sources).toBeUndefined();
        expect(JSON.stringify(degraded)).not.toContain('Pending Formal');
        const unit = path.join(candidate, 'elements', 'root.md');
        const original = await fs.readFile(unit, 'utf8');
        await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: 7'));
        await expect.poll(async () => (await readManifest()).candidate, { timeout: 20_000 }).toMatchObject({
          valid: false, diagnostics: expect.arrayContaining([expect.objectContaining({ code: 'INVALID_ELEMENT_TITLE' })]),
        });
        await renameWithRetry(candidate, staged);
        await expect.poll(async () => (await readManifest()).candidate, { timeout: 20_000 }).toBeUndefined();
        await fs.writeFile(path.join(staged, 'elements', 'root.md'), original);
        await renameWithRetry(staged, candidate);
        await expect.poll(async () => (await readManifest()).candidate?.valid, { timeout: 20_000 }).toBe(true);
        expect(reportFailure).not.toHaveBeenCalled();
        blocked = false;
        await fs.writeFile(formalUnit, initialUnit.replace(/^title:.*$/m, 'title: Recovered Formal'));
        await expect.poll(async () => (await readManifest()).model.likec4Sources['model.c4'], { timeout: 20_000 }).toContain('Recovered Formal');
        expect((await readManifest()).candidate?.diff).toBeDefined();
        expect((await readManifest()).candidate?.comparisonUnavailable).toBeUndefined();
      } finally {
        publisher.mockRestore();
      }
    }).execute(tempDir);
  }, 15_000);

  for (const mode of ['warm', 'cold'] as const) {
    it(`rebuilds from text after repeated disk publication failures without restoring a cache (${mode})`, async ctx => {
    // Windows: the live server's directory watchers hold handles, so renames of watched
    // directories fail with EPERM for the server's lifetime; archive moves document this
    // via their captured-move rollback. Cover these scenarios on macOS and Linux.
    if (process.platform === 'win32') return ctx.skip();
      if (!(await fsWatchSupported())) return ctx.skip();
      // The cold variant boots a second server over a freshly published cache; lingering
      // LikeC4 child processes keep cache handles open on Windows and intermittently on
      // macOS, so recovery from injected publication faults is only asserted on Linux.
      if (mode === 'cold' && process.platform !== 'linux') return ctx.skip();
      await writeProjectModel(tempDir, minimalModel());
      const formal = path.join(tempDir, '.xirang', 'model');
      const unit = path.join(formal, 'elements', 'root.md');
      const original = await fs.readFile(unit, 'utf8');
      const cache = likec4CacheDir(tempDir);
      if (mode === 'warm') {
        const candidate = await writeCandidateSource(tempDir);
        await writeModel(candidate, minimalModel({ elements: [{ identity: 'candidate.child', title: 'Independent candidate' }] }));
        await writeChangeDelta(tempDir, 'uses-formal', {
          'elements/child.md': elementUnit({ identity: 'child', kind: 'capability', parent: 'root' }).replace('---\n', '---\noperation: ADDED\n'),
        });
      }
      if (mode === 'cold') {
        await new ViewCommand(async () => undefined).execute(tempDir);
        await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: 7'));
      }
      const noBackup = vi.spyOn(fs, 'cp');
      try {
        await new ViewCommand(async ({ changeManifestFile, likec4SourceDir: live, setRefreshFailureReporter }) => {
          const reportFailure = vi.fn();
          setRefreshFailureReporter?.(reportFailure);
          const readManifest = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
          const rename = fs.rename.bind(fs);
          let failures = 0;
          // The fault follows an observable write, so the next attempt faces unverified disk bytes.
          const publisher = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
            if (failures < 2 && await samePath(to, path.join(live, 'relations.c4'))) {
              throw new Error(`Disk publication interrupted ${++failures}`);
            }
            return rename(from, to);
          });
          try {
            for (const attempt of [1, 2]) {
              await fs.writeFile(unit, original.replace(/^title:.*$/m, `title: Interrupted ${attempt}`));
              await expect.poll(readManifest, { timeout: 20_000 }).toMatchObject({
                formalPublicationIssue: { code: 'VIEW_CACHE_PUBLICATION_FAILED', message: `Disk publication interrupted ${attempt}` },
                model: { targetUnavailable: true },
              });
              expect(JSON.stringify(await readManifest())).not.toContain(`Interrupted ${attempt}`);
            }
            expect(reportFailure).not.toHaveBeenCalled();
            if (mode === 'warm') {
              // A Candidate-only edit after the failed transaction must retry the pending Formal edit too.
              const candidate = path.join(tempDir, '.xirang', 'candidate');
              await fs.writeFile(path.join(candidate, 'build.md'), '# Recovered with pending Formal\n');
            } else await fs.rename(formal, path.join(tempDir, 'old-model'));
            await expect.poll(async () => (await readManifest()).refreshRevision, { timeout: 20_000 }).toBeGreaterThan(2);
            const recovered = await readManifest();
            expect(recovered.model.valid).toBe(true);
            expect(recovered.model.diagnostics).toEqual([]);
            if (mode === 'warm') {
              expect(recovered.model.likec4Sources['model.c4']).toContain('Interrupted 2');
              expect(recovered.candidate?.diff).toBeDefined();
              expect(recovered.changes['uses-formal']?.valid).toBe(true);
            }
            for (const directory of new Set([cache, live])) {
              expect((await fs.readdir(directory)).sort()).toEqual(Object.keys(recovered.model.likec4Sources).sort());
              for (const [file, bytes] of Object.entries(recovered.model.likec4Sources)) {
                expect(await fs.readFile(path.join(directory, file), 'utf8')).toBe(bytes);
              }
            }
          } finally { publisher.mockRestore(); }
        }).execute(tempDir);
        expect(noBackup).not.toHaveBeenCalled();
      } finally { noBackup.mockRestore(); }
    }, 10_000);
  }

  it.each(['write', 'rename'] as const)('starts with an independent Candidate after initial manifest %s fails', async fault => {
    await writeBaseModel(tempDir);
    const candidateRoot = await writeCandidateSource(tempDir);
    await writeModel(candidateRoot, minimalModel());
    await writeChangeDelta(tempDir, 'test-change', { 'elements/alpha.md': sectionDelta('New behavior') });
    const write = fs.writeFile.bind(fs);
    const rename = fs.rename.bind(fs);
    const message = `Initial manifest ${fault} failed`;
    const writer = vi.spyOn(fs, 'writeFile').mockImplementation(async (file, ...args) => {
      if (fault === 'write' && /xirang-change-manifest[.]json[.].*[.]tmp$/.test(String(file))) throw new Error(message);
      await write(file, ...args);
    });
    const publisher = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (fault === 'rename' && path.basename(String(to)) === 'xirang-change-manifest.json') throw new Error(message);
      await rename(from, to);
    });
    const launch = vi.fn<ViewLauncher>().mockImplementation(async ({ changeManifestFile, startupManifestFallback }) => {
      await expect(fs.stat(changeManifestFile)).rejects.toMatchObject({ code: 'ENOENT' });
      const fallback = startupManifestFallback?.('Missing primary manifest');
      expect(fallback?.model).toMatchObject({ valid: false, targetUnavailable: true,
        diagnostics: [expect.objectContaining({ message, code: 'VIEW_RUNTIME_REFRESH_FAILED' })] });
      expect(fallback?.candidate).toMatchObject({ valid: true, comparisonUnavailable: true, contracts: expect.any(Object) });
      expect(fallback?.candidate?.diff).toBeUndefined();
      expect(fallback?.changes['test-change']).toMatchObject({ valid: false, targetUnavailable: true });
    });
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      await new ViewCommand(launch).execute(tempDir);
      expect(launch).toHaveBeenCalledOnce();
      expect(error).toHaveBeenCalledWith(expect.stringContaining(message));
    } finally {
      writer.mockRestore();
      publisher.mockRestore();
      error.mockRestore();
    }
  });

  it('does not hand off a superseded initial manifest if its cold replacement fails', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeBaseModel(tempDir);
    const candidate = await writeCandidateSource(tempDir);
    await writeModel(candidate, minimalModel());
    const unit = path.join(candidate, 'elements', 'root.md');
    const original = await fs.readFile(unit, 'utf8');
    const rename = fs.rename.bind(fs);
    const rm = fs.rm.bind(fs);
    const remove = vi.spyOn(fs, 'rm').mockImplementation(async (file, options) => {
      if (path.basename(String(file)) === 'xirang-change-manifest.json') throw new Error('Old manifest still locked');
      await rm(file, options);
    });
    let attempts = 0;
    const fault = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (path.basename(String(to)) === 'xirang-change-manifest.json') {
        if (++attempts === 2) throw new Error('Cold replacement rejected');
        let witness: FSWatcher | undefined;
        const observed = new Promise<void>(resolve => { witness = watch(path.dirname(unit), () => resolve()); });
        try {
          await fs.writeFile(unit, original.replace(/^title:.*$/m, 'title: 17'));
          await observed;
          await new Promise<void>(resolve => setImmediate(resolve));
        } finally { witness?.close(); }
      }
      await rename(from, to);
    });
    const launch = vi.fn<ViewLauncher>().mockImplementation(async ({ changeManifestFile, startupManifestFallback }) => {
      await expect(fs.stat(changeManifestFile)).rejects.toMatchObject({ code: 'ENOENT' });
      const fallback = startupManifestFallback?.('Missing primary manifest');
      expect(fallback?.model.diagnostics).toContainEqual(expect.objectContaining({ message: 'Cold replacement rejected' }));
      expect(fallback?.candidate).toMatchObject({ valid: false, comparisonUnavailable: true,
        diagnostics: expect.arrayContaining([expect.objectContaining({ code: 'INVALID_ELEMENT_TITLE' })]) });
      expect(fallback?.candidate?.likec4Sources).toBeUndefined();
    });
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      await new ViewCommand(launch).execute(tempDir);
      expect(launch).toHaveBeenCalledOnce();
      expect(attempts).toBe(2);
    } finally {
      fault.mockRestore();
      remove.mockRestore();
      error.mockRestore();
    }
  }, 60_000);

  it('reports both publication errors if it cannot launch a diagnostic fallback', async () => {
    await writeProjectModel(tempDir, minimalModel());
    await new ViewCommand(async () => undefined).execute(tempDir);
    const cache = likec4CacheDir(tempDir);
    const launch = vi.fn<ViewLauncher>();
    const rename = fs.rename.bind(fs);
    const publisher = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (await samePath(to, path.join(cache, 'relations.c4'))) throw new Error('Initial publication interrupted');
      if (path.basename(path.dirname(String(to))) === 'sources') throw new Error('Fallback unavailable');
      return rename(from, to);
    });
    try {
      const failure = await new ViewCommand(launch).execute(tempDir).then(() => '', describeError);
      expect(launch).not.toHaveBeenCalled();
      expect(failure).toContain('Initial publication interrupted');
      expect(failure).toContain('Fallback unavailable');
    } finally { publisher.mockRestore(); }
  });

  it.for([
    ['startup', 'delete'],
    ['startup', 'replace'],
    ['live', 'delete'],
    ['live', 'replace'],
  ] as const)('keeps publishing after a %s scan encounters a directory %s', { timeout: 25_000 }, async ([phase, mutation], ctx) => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const change = 'changing-directory';
    const directory = path.join(tempDir, '.xirang', 'changes', change);
    const writeChange = (title: string) => writeChangeDelta(tempDir, change, {
      'elements/child.md': elementUnit({ identity: 'child', kind: 'capability', parent: 'root', title })
        .replace('---\n', '---\noperation: ADDED\n'),
    });
    await writeChange('Original target');
    let interrupted = false;
    const interruptScan = () => beforeDirectoryScan.mockImplementation(filename => {
      if (filename !== directory || interrupted) return;
      interrupted = true;
      rmSync(directory, { recursive: true });
      if (mutation === 'replace') writeFileSync(directory, 'Not a Change directory');
    });
    if (phase === 'startup') interruptScan();
    try {
      await new ViewCommand(async ({ changeManifestFile, setRefreshFailureReporter }) => {
        setRefreshFailureReporter?.(() => undefined);
        const read = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
        const changeTitle = async () => (await read()).changes[change]?.architecture?.elements
          .find(element => element.declaration.identity === 'child')?.declaration.title;
        if (phase === 'live') {
          expect(await changeTitle()).toBe('Original target');
          interruptScan();
          await fs.writeFile(path.join(directory, 'rescan'), 'Trigger directory enumeration');
        }
        await expect.poll(async () => (await read()).changes[change], { timeout: 20_000 }).toBeUndefined();
        expect(interrupted).toBe(true);
        const edited = minimalModel();
        edited.elements![0]!.definition = 'Formal edit after the scan race';
        await writeProjectModel(tempDir, edited);
        await expect.poll(async () => (await read()).model.likec4Sources['model.c4'], { timeout: 20_000 })
          .toContain('Formal edit after the scan race');
        if (mutation === 'replace') await fs.rm(directory);
        await writeChange('Recreated target');
        await expect.poll(changeTitle, { timeout: 20_000 }).toBe('Recreated target');
        await writeChange('Later nested edit');
        await expect.poll(changeTitle, { timeout: 20_000 }).toBe('Later nested edit');
      }).execute(tempDir);
    } finally {
      beforeDirectoryScan.mockReset();
    }
  });

  it.for((['model', 'candidate', 'change'] as const).flatMap(source =>
    (['delete', 'replace'] as const).map(mutation => [source, mutation] as const),
  ))('reads the first %s snapshot after a directory %s before its parent was watched', async ([source, mutation]) => {
    const root = path.join(tempDir, '.xirang');
    const marker = { identity: 'early', kind: 'capability', parent: 'root', title: 'Before the startup race' };
    await writeProjectModel(tempDir, source === 'model' ? minimalModel({ elements: [marker] }) : minimalModel());
    if (source === 'candidate') await writeModel(path.join(root, 'candidate'), minimalModel({ elements: [marker] }));
    if (source === 'change') await writeChangeDelta(tempDir, 'sample', {
      'elements/early.md': elementUnit(marker).replace('---\n', '---\noperation: ADDED\n'),
    });
    const partition = source === 'change'
      ? path.join(root, 'changes', 'sample', 'elements')
      : path.join(root, source, 'elements');
    let interrupted = false;
    beforeDirectoryScan.mockImplementation(directory => {
      if (directory !== root || interrupted) return;
      interrupted = true;
      rmSync(partition, { recursive: true });
      if (mutation === 'replace') writeFileSync(partition, 'Not a partition directory');
    });
    try {
      await new ViewCommand(async ({ changeManifestFile }) => {
        const first = JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
        const selected = source === 'change' ? first.changes.sample : first[source];
        expect(interrupted).toBe(true);
        expect(selected?.architecture?.elements.some(e => e.declaration.identity === marker.identity) ?? false).toBe(false);
        if (source === 'model') {
          expect(first.model.valid).toBe(false);
          expect(first.model.diagnostics.length).toBeGreaterThan(0);
        }
      }).execute(tempDir);
    } finally {
      beforeDirectoryScan.mockReset();
    }
  });

  it('reconciles all sources in the first publication from a live directory rescan', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    await writeChangeDelta(tempDir, 'sample', {
      'elements/early.md': elementUnit({ identity: 'early', kind: 'capability', parent: 'root' })
        .replace('---\n', '---\noperation: ADDED\n'),
    });
    const root = path.join(tempDir, '.xirang');
    await new ViewCommand(async ({ changeManifestFile, setRefreshFailureReporter }) => {
      setRefreshFailureReporter?.(() => undefined);
      const read = async () => JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
      const containsMarker = (snapshot: ViewRuntimeSnapshot) => snapshot.changes.sample?.architecture?.elements
        .some(e => e.declaration.identity === 'early');
      expect(containsMarker(await read())).toBe(true);
      let interrupted = false;
      beforeDirectoryScan.mockImplementation(directory => {
        if (directory !== root || interrupted) return;
        interrupted = true;
        rmSync(path.join(root, 'changes', 'sample', 'elements'), { recursive: true });
      });
      const publications: ViewRuntimeSnapshot[] = [];
      const realRename = fs.rename.bind(fs);
      const rename = vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
        await realRename(from, to);
        if (to === changeManifestFile) publications.push(await read());
      });
      try {
        // This event names one unrelated Change; it cannot identify the disappearing partition.
        await fs.writeFile(path.join(root, 'changes', 'rescan-trigger'), 'Trigger directory enumeration');
        await expect.poll(() => publications.length, { timeout: 20_000 }).toBeGreaterThan(0);
        expect(interrupted).toBe(true);
        expect(containsMarker(publications[0]!) ?? false).toBe(false);
      } finally {
        rename.mockRestore();
        beforeDirectoryScan.mockReset();
      }
    }).execute(tempDir);
  }, 10_000);

  it.for(['startup', 'live'] as const)('keeps watching a stable parent after its child disappears during %s enumeration',
    { timeout: 15_000 }, async (phase, ctx) => {
      if (!(await fsWatchSupported())) return ctx.skip();
      await writeProjectModel(tempDir, minimalModel());
      const change = 'watched-parent';
      const parent = path.join(tempDir, '.xirang', 'changes', change);
      const partition = path.join(parent, 'elements');
      const writeTarget = (title: string) => writeChangeDelta(tempDir, change, {
        'elements/leaf.md': elementUnit({ identity: 'leaf', kind: 'capability', parent: 'root', title })
          .replace('---\n', '---\noperation: ADDED\n'),
      });
      await writeTarget('Original leaf');
      let interrupted = false;
      const interrupt = () => afterDirectoryListing.mockImplementation((directory, withTypes) => {
        if (directory !== parent || interrupted) return;
        interrupted = true;
        rmSync(partition, { recursive: true });
        // Node resolves type-unknown Dirents with lstat after listing names.
        if (withTypes) throw Object.assign(new Error('Child vanished during Dirent lookup'), { code: 'ENOENT' });
      });
      if (phase === 'startup') interrupt();
      try {
        await new ViewCommand(async ({ changeManifestFile, setRefreshFailureReporter }) => {
          setRefreshFailureReporter?.(() => undefined);
          const title = async () => {
            const snapshot = JSON.parse(await fs.readFile(changeManifestFile, 'utf8')) as ViewRuntimeSnapshot;
            return snapshot.changes[change]?.architecture?.elements.find(e => e.declaration.identity === 'leaf')?.declaration.title;
          };
          if (phase === 'live') {
            expect(await title()).toBe('Original leaf');
            interrupt();
            await fs.writeFile(path.join(parent, 'rescan'), 'Trigger enumeration');
          }
          await expect.poll(title, { timeout: 20_000 }).toBeUndefined();
          expect(interrupted).toBe(true);
          // Only the repaired partition changes: no sibling or ancestor event can re-arm the parent.
          await writeTarget('Repaired leaf');
          await expect.poll(title, { timeout: 20_000 }).toBe('Repaired leaf');
          await writeTarget('Later nested edit');
          await expect.poll(title, { timeout: 20_000 }).toBe('Later nested edit');
        }).execute(tempDir);
      } finally {
        afterDirectoryListing.mockReset();
      }
    });

  it('regenerates artifacts on a model edit through the watcher', async ctx => {
    if (!(await fsWatchSupported())) return ctx.skip();
    await writeProjectModel(tempDir, minimalModel());
    const launch: ViewLauncher = async options => {
      options.setRefreshFailureReporter?.(() => undefined);
      const readManifest = async () => JSON.parse(
        await fs.readFile(options.changeManifestFile, 'utf8'),
      ) as ViewRuntimeSnapshot;
      const before = await readManifest();

      const modifiedModel = minimalModel();
      modifiedModel.elements![0]!.definition = 'Refreshed definition';
      await writeProjectModel(tempDir, modifiedModel);

      // The rebuild pipeline includes a LikeC4 recompile, which can exceed one second
      // on slow CI filesystems (Windows); 500 x 20ms keeps the wait budget generous
      // while fast hosts still exit on the first successful poll.
      for (let attempt = 0; attempt < 500; attempt += 1) {
        const after = await readManifest();
        if (after.model.sourceFingerprint !== before.model.sourceFingerprint) {
          const modelC4 = await fs.readFile(path.join(likec4CacheDir(tempDir), 'model.c4'), 'utf8');
          expect(modelC4).toContain('Refreshed definition');
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      throw new Error('Model edit did not refresh the live manifest');
    };

    await new ViewCommand(launch).execute(tempDir);
  });
});

describe('buildViewRuntimeSnapshot proposals', () => {
  it.each([
    ['SECTION_NO_NORMATIVE_KEYWORD', 'Latest draft without a keyword.'],
    ['CONTRACT_ROUNDTRIP_MISMATCH', 'The system SHALL show the latest draft.\n\n```md\nExample reaches EOF.'],
  ])('proposes the shared %s diagnostic separately from any previous Contract', async (code, prose) => {
    const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-draft-'));
    try {
      const sections = `${CONTRACT}\n\n### Section: Successor\nThe system SHALL keep the successor.`;
      await writeProjectModel(root, minimalModel({ elements: [{ identity: 'analysis', sections }] }));
      const change = 'draft';
      const source = 'elements/analysis.md';
      const write = (prose: string) => writeChangeDelta(root, change, { [source]: elementUnit({ identity: 'analysis',
        sections: `## MODIFIED Sections\n\n### Section: Existing\n\n${prose}`,
      }) });
      const preliminary = 'The system SHALL show the preliminary text.';
      await write(preliminary);
      const previous = await buildViewRuntimeSnapshot(root);
      await write(prose);
      await writeChangeDelta(root, change, {
        'metamodel/capability.md': '---\nentity: element-kind\noperation: MODIFIED\nidentity: capability\ncontract: optional\nparents: [project]\n---\n',
      });
      const compiled = await compileChange(root, change);
      expect(compiled.valid).toBe(false);
      expect(compiled.diagnostics).toContainEqual(expect.objectContaining({ code }));
      const cold = (await buildViewRuntimeSnapshot(root)).changes[change];
      const refreshed = (await buildViewRuntimeSnapshot(root, { previous, onlyChange: change })).changes[change];
      for (const draft of [cold, refreshed]) {
        expect(draft.valid).toBe(false);
        expect(draft.diagnostics).toEqual(compiled.diagnostics);
        expect(draft.diff).toMatchObject({ valid: false, diagnostics: compiled.diff.diagnostics });
      }
      expect(cold.contracts).toBeUndefined();
      expect(cold.diff?.summary).toEqual(compiled.diff.summary);
      if (code === 'SECTION_NO_NORMATIVE_KEYWORD') {
        expect(cold.diff?.entries).toContainEqual(expect.objectContaining({
          kind: 'section', identity: 'analysis#Existing', operation: 'MODIFIED',
          before: expect.objectContaining({ body: expect.stringContaining('preserve existing behavior') }),
          after: expect.objectContaining({ body: prose }),
        }));
      } else {
        expect(cold.diff?.entries.some(entry => entry.identity === 'analysis#Existing')).toBe(false);
      }
      expect(cold.diff?.entries).toContainEqual(expect.objectContaining({
        kind: 'element-kind', identity: 'capability', operation: 'MODIFIED',
        before: expect.any(Object), after: expect.objectContaining({ parents: ['project'] }),
      }));
      expect(previous.changes[change].contracts?.analysis).toContain(preliminary);
      expect(refreshed).toEqual(cold);
      expect(refreshed.diffLikec4Sources).toBeUndefined();
    } finally {
      await fs.rm(root, { recursive: true, force: true });
    }
  });
  it.each(['change', 'candidate'] as const)('does not carry a previous %s projection into failed proposals and rebuilds it after recovery', async source => {
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-lkg-'));
    try {
      const fixture = minimalModel({ elements: [
        { identity: 'analysis', sections: '## Specification\n\n### Section: Read\n[evidence](evidence.md)' },
        { identity: 'evidence', sections: CONTRACT },
      ] });
      await writeProjectModel(tempDir, fixture);
      let file: string;
      if (source === 'change') {
        await writeChangeDelta(tempDir, 'valid-change', {
          'elements/analysis.md': '---\nentity: element-declaration\nidentity: analysis\nkind: capability\nparent: root\ntitle: analysis\ndefinition: Definition of analysis.\n---\n\n## MODIFIED Sections\n\n### Section: Read\nThe system SHALL reference [evidence](../../../model/elements/evidence.md)',
        });
        file = path.join(tempDir, '.xirang', 'changes', 'valid-change', 'elements', 'analysis.md');
      } else {
        const candidate = path.join(tempDir, '.xirang', 'candidate');
        await fs.mkdir(candidate, { recursive: true });
        await fs.writeFile(path.join(candidate, 'candidate.yaml'), 'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n');
        await fs.writeFile(path.join(candidate, 'build.md'), '# Build\n');
        await writeModel(candidate, fixture);
        file = path.join(candidate, 'elements', 'analysis.md');
      }
      const select = (snapshot: ViewRuntimeSnapshot) => source === 'change' ? snapshot.changes['valid-change']! : snapshot.candidate!;
      const before = await buildViewRuntimeSnapshot(tempDir);
      const good = select(before);
      expect(good.valid).toBe(true);
      expect(good.contractLinks?.analysis?.[0]?.element).toBe('evidence');
      const original = await fs.readFile(file, 'utf8');
      await fs.writeFile(file, '---\nentity: BROKEN\n');
      let previous = before;
      for (const partial of [true, false]) {
        if (!partial) await fs.writeFile(file, (source === 'change'
          ? original.replace('### Section: Read', '### Section: Missing')
          : original.replace('parent: root', 'parent: missing-parent')).replace('[evidence]', '[half-updated]'));
        const freshInvalid = select(await buildViewRuntimeSnapshot(tempDir));
        expect(freshInvalid.valid).toBe(false);
        expect(freshInvalid.contracts).toBeUndefined();
        const after = await buildViewRuntimeSnapshot(tempDir, { previous, ...(partial ? source === 'change' ? { onlyChange: 'valid-change' } : { onlyCandidate: true } : {}) });
        const broken = select(after);
        expect(broken.valid).toBe(false);
        expect(broken).not.toHaveProperty('lastPublished');
        expect(broken.diagnostics.length).toBeGreaterThan(0);
        expect(broken.contracts).toBeUndefined();
        expect(broken.contractLinks).toBeUndefined();
        expect(broken.likec4Sources).toBeUndefined();
        previous = after;
      }
      await fs.writeFile(file, original.replace('evidence.md)', 'evidence.md#recovered)'));
      const recovered = select(await buildViewRuntimeSnapshot(tempDir, { previous }));
      expect(recovered.valid).toBe(true);
      expect(recovered.contracts?.analysis).toContain('#recovered');
      expect(recovered.contractLinks?.analysis?.[0]).toMatchObject({ element: 'evidence', fragment: 'recovered' });
      expect(recovered.contractFingerprint).not.toBe(good.contractFingerprint);
    } finally {
      await fs.rm(tempDir, { recursive: true, force: true });
    }
  });
});

describe('source-aware Contract references', () => {
  let root: string;
  beforeEach(async () => { root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-contract-links-')); });
  afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

  const contract = (text: string) => `## Specification\n\n### Section: Read\n${text}`;
  const fixture = () => minimalModel({ elements: [
    { identity: 'analysis.id', fileName: 'analysis', sections: contract('[evidence](case.md#时间依据)') + '\n\n### Section: Modified\n[baseline](case.md)' },
    { identity: 'evidence.id', fileName: 'case', sections: contract('Formal evidence.') },
  ] });

  it('isolates Formal, Candidate and mixed inherited/modified Change origins', async () => {
    await writeProjectModel(root, fixture());
    const candidate = path.join(root, '.xirang', 'candidate');
    await fs.mkdir(candidate, { recursive: true });
    await fs.writeFile(path.join(candidate, 'candidate.yaml'), 'schemaVersion: 1\ncreatedAt: "2025-01-01T00:00:00.000Z"\nbaseline:\n  kind: current\n  reference: .xirang\n');
    await fs.writeFile(path.join(candidate, 'build.md'), '# Build\n');
    const candidateFixture = fixture();
    candidateFixture.elements!.find(e => e.identity === 'evidence.id')!.sections = contract('Candidate evidence.');
    await writeModel(candidate, candidateFixture);
    await writeChangeDelta(root, 'references', {
      'elements/analysis.md': '## MODIFIED Sections\n\n### Section: Modified\nReaders SHALL use updated [evidence](case.md).\n\n## ADDED Sections\n\n### Section: Delta\nReaders SHALL consult [evidence](case.md)\n\n#### Acceptance Case: Detail\n[formal](../../../model/elements/case.md) [analysis](analysis.md)\n',
      'elements/case.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: delta.id\nkind: capability\nparent: root\ntitle: Delta\ndefinition: Delta evidence\n---\n\n## ADDED Sections\n\n### Section: Read\nReaders SHALL consult Delta evidence.\n',
    });
    // A section-only Delta declares its host identity explicitly.
    const deltaPath = path.join(root, '.xirang', 'changes', 'references', 'elements', 'analysis.md');
    await fs.writeFile(deltaPath, '---\nentity: element-declaration\nidentity: analysis.id\nkind: capability\nparent: root\ntitle: analysis.id\ndefinition: Definition of analysis.id.\n---\n\n' + await fs.readFile(deltaPath, 'utf8'));
    const snapshot = await buildViewRuntimeSnapshot(root);
    expect(snapshot.model.contractLinks['analysis.id']?.[0]).toMatchObject({ element: 'evidence.id', fragment: '时间依据' });
    expect(snapshot.candidate?.contractLinks?.['analysis.id']?.[0]).toMatchObject({ element: 'evidence.id' });
    expect(snapshot.candidate?.contracts?.['evidence.id']).toContain('Candidate evidence.');
    expect(snapshot.changes.references?.valid, JSON.stringify(snapshot.changes.references?.diagnostics)).toBe(true);
    expect(snapshot.changes.references?.contractLinks?.['analysis.id']).toEqual([
      { href: 'case.md#时间依据', element: 'evidence.id', fragment: '时间依据' },
      { href: 'case.md', element: 'delta.id' },
      { href: 'case.md', element: 'delta.id' },
      { href: '../../../model/elements/case.md', element: 'evidence.id' },
      { href: 'analysis.md', element: 'analysis.id' },
    ]);
  });

  it('follows the managed filesystem case behavior without treating paths as identities', async () => {
    await writeProjectModel(root, fixture());
    const source = path.join(root, '.xirang', 'model', 'elements', 'analysis.md');
    await fs.writeFile(source, (await fs.readFile(source, 'utf8')).replace('case.md#时间依据', 'CASE.md'));
    const exists = await fs.realpath(path.join(path.dirname(source), 'CASE.md')).then(() => true, () => false);
    const snapshot = await buildViewRuntimeSnapshot(root);
    expect(snapshot.model.contractLinks['analysis.id']?.[0]).toEqual(exists
      ? { href: 'CASE.md', element: 'evidence.id' } : { href: 'CASE.md' });
  });

  it('invalidates the presentation on a file rename without changing semantic fingerprints', async () => {
    await writeProjectModel(root, fixture());
    const before = await buildViewRuntimeSnapshot(root);
    const elements = path.join(root, '.xirang', 'model', 'elements');
    await fs.rename(path.join(elements, 'case.md'), path.join(elements, 'renamed.md'));
    const after = await buildViewRuntimeSnapshot(root, { previous: before, onlyCandidate: true });
    expect(after.model.sourceFingerprint).toBe(before.model.sourceFingerprint);
    expect(after.model.contractFingerprint).not.toBe(before.model.contractFingerprint);
    expect(after.model.contractLinks['analysis.id']?.[0]).toEqual({ href: 'case.md#时间依据', fragment: '时间依据' });
  });
});

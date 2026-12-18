import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { formatArchitectureImpactText, impactArchitecture } from '../../src/commands/arch/impact.js';
import { writeProjectModel } from '../helpers/model-fixture.js';
import { runCLI } from '../helpers/run-cli.js';

const execFileAsync = promisify(execFile);
const projectRoot = fileURLToPath(new URL('../..', import.meta.url));
const localeFixture = path.join(projectRoot, 'test', 'fixtures', 'arch-impact-locale-process.fixture.ts');
const localeVitestConfig = path.join(projectRoot, 'test', 'fixtures', 'vitest.arch-impact-locale.config.ts');
const vitestEntry = path.join(projectRoot, 'node_modules', 'vitest', 'vitest.mjs');

const CONTRACT = '## Specification\n\n### Section: Stable behavior\nThe system SHALL behave.\n\n#### Acceptance Case: Existing\n- **WHEN** invoked\n- **THEN** behavior is preserved';
const FOCUS_DEFINITION = 'Focus definition preserves the complete concept boundary.\n\nSecond paragraph remains part of the Definition.';

describe('architecture impact', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-impact-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', contract: 'required', root: true, children: ['capability'] },
        { identity: 'capability', parents: ['project', 'capability'], children: ['capability'] },
      ],
      relationshipKinds: [{ identity: 'invokes' }, { identity: 'observes' }],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Project', definition: 'Project intent', sections: CONTRACT },
        { identity: 'cap.domain', parent: 'project.root', title: 'Domain', definition: 'Domain context' },
        { identity: 'cap.focus', parent: 'cap.domain', title: 'Focus', definition: FOCUS_DEFINITION, sections: CONTRACT },
        { identity: 'cap.child', parent: 'cap.focus', title: 'Child', definition: 'Direct refinement' },
        { identity: 'cap.grandchild', parent: 'cap.child', title: 'Grandchild', definition: 'Deep refinement' },
        { identity: 'cap.incoming', parent: 'project.root', title: 'Incoming', definition: 'Incoming relation' },
        { identity: 'cap.alpha', parent: 'project.root', title: 'Alpha', definition: 'Canonical branch' },
        { identity: 'cap.beta', parent: 'project.root', title: 'Beta', definition: 'Alternate branch' },
        { identity: 'cap.target', parent: 'project.root', title: 'Target', definition: 'Depth two target' },
        { identity: 'cap.isolated-focus', parent: 'project.root', title: 'Isolated focus', definition: 'Separate focus component' },
        { identity: 'cap.isolated-neighbor', parent: 'project.root', title: 'Isolated neighbor', definition: 'Separate relationship component' },
      ],
      relationships: [
        { source: 'cap.incoming', kind: 'observes', target: 'cap.focus' },
        { source: 'cap.focus', kind: 'invokes', target: 'cap.alpha' },
        { source: 'cap.focus', kind: 'invokes', target: 'cap.beta' },
        { source: 'cap.alpha', kind: 'invokes', target: 'cap.target' },
        { source: 'cap.beta', kind: 'invokes', target: 'cap.target' },
        { source: 'cap.target', kind: 'observes', target: 'cap.alpha' },
        { source: 'cap.isolated-focus', kind: 'invokes', target: 'cap.isolated-neighbor' },
        { source: 'cap.isolated-focus', kind: 'observes', target: 'cap.isolated-focus' },
        { source: 'cap.child', kind: 'observes', target: 'cap.domain' },
      ],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('groups only direct references by focus, source and owning location independently of graph traversal', async () => {
    const link = '[shared rule](element:cap.focus)';
    await writeProjectModel(root, { elements: [
      { identity: 'A', parent: 'project.root', fileName: 'last',
        definition: `${link} and [second](element:cap.isolated-focus)`,
        sections: `## Specification\n\n### Section: Business Logic\n\nA SHALL apply ${link} and ${link}.` },
      { identity: 'B', parent: 'project.root', sections: [
        '## Specification', '### Section: Key Acceptance Cases', 'B MUST support both cases.',
        '#### Acceptance Case: One', link, '#### Acceptance Case: Two', link,
      ].join('\n\n') },
      { identity: 'C', parent: 'project.root', sections: `## Specification\n\n### Section: Exception Handling\n\nC MUST apply ${link}.` },
      { identity: 'E', parent: 'project.root', definition: '[indirect](element:B)' },
    ] });
    const args = ['arch', 'impact', 'cap.isolated-focus', 'cap.focus', 'cap.focus'];
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect(json.exitCode).toBe(0);
    const references = [
      { target: 'cap.focus', source: 'A', at: { in: 'definition' } },
      { target: 'cap.focus', source: 'A', at: { in: 'section', title: 'Business Logic' } },
      { target: 'cap.focus', source: 'B', at: { in: 'section', title: 'Key Acceptance Cases' } },
      { target: 'cap.focus', source: 'C', at: { in: 'section', title: 'Exception Handling' } },
      { target: 'cap.isolated-focus', source: 'A', at: { in: 'definition' } },
    ];
    expect(JSON.parse(json.stdout).data.referencedBy).toEqual(references);
    const text = await runCLI(args, { cwd: root });
    expect(text.exitCode).toBe(0);
    expect(text.stdout).toMatch(/cap\.focus .* A: Definition/);
    expect(text.stdout).toMatch(/cap\.focus .* A: Section: Business Logic/);
    expect(text.stdout.match(/Section: Key Acceptance Cases/g)).toHaveLength(1);
    expect(text.stdout).not.toContain('shared rule');

    const elements = path.join(root, '.xirang', 'model', 'elements');
    await fs.rename(path.join(elements, 'cap.focus.md'), path.join(elements, 'moved.md'));
    const expanded = await impactArchitecture(root, ['cap.focus', 'cap.isolated-focus'], { depth: 0, paths: true });
    expect(expanded.referencedBy).toEqual(references);
    expect(expanded.relationships.paths).toEqual([]);
    expect(expanded.relationships.related).toEqual([]);
    const paths = await impactArchitecture(root, ['cap.focus'], { paths: true });
    expect(paths.relationships.paths?.map(item => item.related)).not.toContain('B');
    expect(paths.relationships.counts.kinds).toEqual([{ kind: 'invokes', count: 4 }, { kind: 'observes', count: 2 }]);
  });

  it('counts the induced subgraph independently of --paths without pulling in containment-only neighbors', async () => {
    const summary = await impactArchitecture(root, ['cap.focus'], { depth: 2 });
    expect(summary.relationships).not.toHaveProperty('edges');
    expect(summary.relationships).not.toHaveProperty('paths');
    expect(summary.relationships.counts).toEqual({
      basis: 'both-endpoints-in-focus-or-related',
      edges: 6,
      kinds: [{ kind: 'invokes', count: 4 }, { kind: 'observes', count: 2 }],
    });

    const expanded = await impactArchitecture(root, ['cap.focus'], { depth: 2, paths: true });
    expect(expanded.relationships.edges).toContainEqual({ source: 'cap.alpha', kind: 'invokes', target: 'cap.target' });
    expect(expanded.relationships.edges).not.toContainEqual({ source: 'cap.child', kind: 'observes', target: 'cap.domain' });
    expect(expanded.relationships.paths?.some(item => item.related === 'cap.target')).toBe(true);
    expect(expanded.relationships.counts).toEqual(summary.relationships.counts);
    expect(expanded.relationships.counts.edges).toBe(expanded.relationships.edges!.length);
  });

  it('keeps three kinds of adjacency in separate blocks with their own scope', async () => {
    const result = await impactArchitecture(root, ['cap.focus'], { depth: 1 });

    expect(result.scope).toEqual({ relationHops: 1, descendantLevels: 1, ancestors: 'all' });
    expect(result.containment).toEqual([{
      focus: 'cap.focus',
      ancestors: ['cap.domain', 'project.root'],
      descendants: [{ identity: 'cap.child', level: 1 }],
    }]);
    expect(result.relationships.related).toEqual([
      { identity: 'cap.alpha', hops: 1 },
      { identity: 'cap.beta', hops: 1 },
      { identity: 'cap.incoming', hops: 1 },
    ]);
    const related = result.relationships.related.map(item => item.identity);
    expect(related).not.toContain('cap.domain');
    expect(related).not.toContain('cap.child');
    expect(result.referencedBy).toEqual([]);
    expect(result).not.toHaveProperty('elements');
    expect(result).not.toHaveProperty('focusElements');
    const text = formatArchitectureImpactText(result);
    expect(text.split('\n')[1]).toMatch(/adjacency only/);
    for (const heading of ['containment', 'relationships', 'referenced by']) expect(text).toContain(heading);
  });

  it('merges focus identities and expands all Relationship kinds bidirectionally to depth two', async () => {
    const focusElementIds = ['cap.focus', 'cap.incoming', 'cap.isolated-focus', 'cap.focus'];
    const options = { depth: 2 };
    const result = await impactArchitecture(root, focusElementIds, { ...options, paths: true });
    const summary = await impactArchitecture(root, focusElementIds, options);
    const { edges: _edges, paths: _paths, ...sharedRelationships } = result.relationships;

    expect(summary).toEqual({ ...result, relationships: sharedRelationships });
    expect(summary.relationships).not.toHaveProperty('edges');
    expect(result.focus).toEqual(['cap.focus', 'cap.incoming', 'cap.isolated-focus']);
    const related = result.relationships.related.map(item => item.identity);
    expect(related).toEqual([...related].sort());
    expect(related).toEqual(expect.arrayContaining(['cap.alpha', 'cap.beta', 'cap.target', 'cap.isolated-neighbor']));
    expect(related).not.toContain('cap.focus');
    expect(result.relationships.edges!).toEqual(expect.arrayContaining([
      { source: 'cap.incoming', kind: 'observes', target: 'cap.focus' },
      { source: 'cap.focus', kind: 'invokes', target: 'cap.alpha' },
      { source: 'cap.target', kind: 'observes', target: 'cap.alpha' },
      { source: 'cap.isolated-focus', kind: 'invokes', target: 'cap.isolated-neighbor' },
      { source: 'cap.isolated-focus', kind: 'observes', target: 'cap.isolated-focus' },
    ]));
    expect(result.relationships.counts.edges).toBe(result.relationships.edges!.length);
  });

  it.each([0, 1, 2])('preserves the summary projection for disconnected focuses at depth %i', async depth => {
    const focusElementIds = ['cap.focus', 'cap.isolated-focus', 'cap.focus'];
    const expanded = await impactArchitecture(root, focusElementIds, { depth, paths: true });
    const summary = await impactArchitecture(root, focusElementIds, { depth });
    const { edges: _edges, paths: _paths, ...sharedRelationships } = expanded.relationships;

    expect(summary).toEqual({ ...expanded, relationships: sharedRelationships });
    expect(expanded.focus).toEqual(['cap.focus', 'cap.isolated-focus']);
    expect(expanded.relationships.edges).toContainEqual({
      source: 'cap.isolated-focus',
      kind: 'observes',
      target: 'cap.isolated-focus',
    });
    const related = expanded.relationships.related.map(item => item.identity);
    if (depth === 0) expect(related).not.toContain('cap.isolated-neighbor');
    else expect(related).toContain('cap.isolated-neighbor');
  });

  it('selects one canonical shortest path while preserving non-selected edges and terminating cycles', async () => {
    const result = await impactArchitecture(root, ['cap.focus'], { paths: true });
    const targetPath = result.relationships.paths!.find(item => item.focus === 'cap.focus' && item.related === 'cap.target');

    expect(targetPath?.steps).toEqual([
      { source: 'cap.focus', kind: 'invokes', target: 'cap.alpha', traversal: 'outgoing' },
      { source: 'cap.alpha', kind: 'invokes', target: 'cap.target', traversal: 'outgoing' },
    ]);
    expect(result.relationships.edges!).toEqual(expect.arrayContaining([
      { source: 'cap.beta', kind: 'invokes', target: 'cap.target' },
      { source: 'cap.target', kind: 'observes', target: 'cap.alpha' },
    ]));
    expect(result.relationships.paths!.every(item => item.steps.length <= 2)).toBe(true);
  });

  it('writes every edge and path in the real Relationship direction', async () => {
    const result = await impactArchitecture(root, ['cap.focus'], { paths: true });
    const lines = formatArchitectureImpactText(result).split('\n').map(line => line.trim());

    // cap.incoming --observes--> cap.focus is walked against its direction from the focus.
    expect(lines).toContain('cap.focus => cap.incoming: cap.focus <--observes-- cap.incoming');
    expect(lines).toContain('cap.incoming --observes--> cap.focus');
    expect(lines).toContain('cap.focus => cap.target: cap.focus --invokes--> cap.alpha --invokes--> cap.target');
    expect(lines.join('\n')).not.toContain('cap.focus --observes--> cap.incoming');
    expect(lines.join('\n')).not.toMatch(/\[(incoming|outgoing)\]/);
  });

  it('selects the same canonical path from an unsorted frontier across input permutations', async () => {
    const relationships = [
      { source: 'a.branch', kind: 'observes', target: 'm.focus' },
      { source: 'm.focus', kind: 'invokes', target: '0.branch' },
      { source: 'a.branch', kind: 'invokes', target: 'z.target' },
      { source: '0.branch', kind: 'invokes', target: 'z.target' },
    ];
    const roots = await Promise.all([0, 1].map(async permutation => {
      const fixtureRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-impact-frontier-'));
      await writeProjectModel(fixtureRoot, {
        elementKinds: [
          { identity: 'project', contract: 'required', root: true, children: ['capability'] },
          { identity: 'capability', parents: ['project'], children: [] },
        ],
        relationshipKinds: [{ identity: 'invokes' }, { identity: 'observes' }],
        elements: [
          { identity: 'project.root', kind: 'project', parent: null, title: 'Project', definition: 'Project intent', sections: CONTRACT },
          { identity: 'm.focus', parent: 'project.root', title: 'Focus', definition: 'Focus' },
          { identity: 'a.branch', parent: 'project.root', title: 'A', definition: 'A' },
          { identity: '0.branch', parent: 'project.root', title: 'Zero', definition: 'Zero' },
          { identity: 'z.target', parent: 'project.root', title: 'Target', definition: 'Target' },
        ],
        relationships: permutation === 0 ? relationships : [...relationships].reverse(),
      });
      return fixtureRoot;
    }));

    try {
      const results = await Promise.all(roots.map(fixtureRoot => impactArchitecture(fixtureRoot, ['m.focus'], { depth: 2, paths: true })));
      const targetPath = results[0].relationships.paths!.find(item => item.related === 'z.target');

      expect(results[1]).toEqual(results[0]);
      expect(targetPath?.steps).toEqual([
        { source: 'a.branch', kind: 'observes', target: 'm.focus', traversal: 'incoming' },
        { source: 'a.branch', kind: 'invokes', target: 'z.target', traversal: 'outgoing' },
      ]);
    } finally {
      await Promise.all(roots.map(fixtureRoot => fs.rm(fixtureRoot, { recursive: true, force: true })));
    }
  });

  it('terminates a leaf impact at a huge valid depth', async () => {
    const fixture = path.join(process.cwd(), 'test', 'fixtures', 'arch-impact-leaf.fixture.mjs');

    await expect(execFileAsync(process.execPath, [
      fixture,
    ], { cwd: process.cwd(), timeout: 1000 })).resolves.toMatchObject({ stderr: '' });
  });

  it('preserves high-degree ordering and inserts a self-loop into adjacency once', async () => {
    const highDegreeRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-impact-high-degree-'));
    const targets = Array.from({ length: 32 }, (_, index) => `cap.target-${String(index).padStart(2, '0')}`);
    try {
      await writeProjectModel(highDegreeRoot, {
        elementKinds: [
          { identity: 'project', contract: 'required', root: true, children: ['capability'] },
          { identity: 'capability', parents: ['project'], children: [] },
        ],
        relationshipKinds: [{ identity: 'invokes' }, { identity: 'observes' }],
        elements: [
          { identity: 'project.root', kind: 'project', parent: null, title: 'Project', definition: 'Project intent', sections: CONTRACT },
          { identity: 'cap.focus', parent: 'project.root', title: 'Focus', definition: 'Focus' },
          ...targets.map(identity => ({ identity, parent: 'project.root', title: identity, definition: identity })),
        ],
        relationships: [
          ...[...targets].reverse().map(target => ({ source: 'cap.focus', kind: 'invokes', target })),
          { source: 'cap.focus', kind: 'observes', target: 'cap.focus' },
        ],
      });

      const result = await impactArchitecture(highDegreeRoot, ['cap.focus'], { depth: 1, paths: true });

      expect(result.relationships.edges!.filter(relation => relation.source === 'cap.focus')).toEqual([
        ...targets.map(target => ({ source: 'cap.focus', kind: 'invokes', target })),
        { source: 'cap.focus', kind: 'observes', target: 'cap.focus' },
      ]);
      expect(result.relationships.paths!).toHaveLength(targets.length);
      expect(result.relationships.paths!.some(item => item.related === 'cap.focus')).toBe(false);
    } finally {
      await fs.rm(highDegreeRoot, { recursive: true, force: true });
    }
  });

  it('projects identity-only payloads without Definitions or Contracts', async () => {
    const result = await impactArchitecture(root, ['cap.focus'], { depth: 0 });
    const text = formatArchitectureImpactText(result);
    const serialized = JSON.stringify(result);

    expect(result.containment).toEqual([{
      focus: 'cap.focus', ancestors: ['cap.domain', 'project.root'], descendants: [],
    }]);
    expect(result.relationships.related).toEqual([]);
    expect(result.relationships.counts.edges).toBe(0);
    expect(result.relationships).not.toHaveProperty('edges');
    expect(serialized).not.toContain(FOCUS_DEFINITION);
    expect(serialized).not.toMatch(/contract|sections|acceptanceCases|title|definition|children/i);
    expect(text).not.toContain(FOCUS_DEFINITION);
  });

  it('separates the complete ancestor chain from depth-bounded descendants', async () => {
    const result = await impactArchitecture(root, ['cap.focus'], { depth: 1, paths: true });

    expect(result.containment[0].ancestors).toEqual(['cap.domain', 'project.root']);
    expect(result.containment[0].descendants).toEqual([{ identity: 'cap.child', level: 1 }]);
    expect(result.relationships.paths!.some(item => item.related === 'cap.child')).toBe(false);
    expect(result.relationships.related.some(item => item.identity === 'cap.child')).toBe(false);

    const deeper = await impactArchitecture(root, ['cap.focus'], { depth: 2 });
    expect(deeper.containment[0].descendants).toEqual([
      { identity: 'cap.child', level: 1 },
      { identity: 'cap.grandchild', level: 2 },
    ]);
  });

  it('accepts optional elements without Contracts and rejects unknown identities with ELEMENT_NOT_FOUND', async () => {
    await expect(impactArchitecture(root, ['ghost.id']))
      .rejects.toMatchObject({ code: 'ELEMENT_NOT_FOUND', message: expect.stringContaining('ghost.id') });
    await expect(impactArchitecture(root, ['root.domain.focus']))
      .rejects.toMatchObject({ code: 'ELEMENT_NOT_FOUND', message: expect.stringContaining('stable identity') });
    await expect(impactArchitecture(root, ['cap.child'], { depth: 0 })).resolves.toMatchObject({
      focus: ['cap.child'],
    });
    await expect(impactArchitecture(root, ['cap.child'], { depth: -1 })).rejects.toMatchObject({ code: 'INVALID_ARGUMENT' });

    const cli = await runCLI(['arch', 'impact', 'cap.child', 'ghost.id', '--json'], { cwd: root });
    const output = JSON.parse(cli.stdout);
    expect(cli.exitCode).toBe(1);
    expect(output).toMatchObject({ success: false, diagnostics: [{ code: 'ELEMENT_NOT_FOUND', scope: { ref: 'ghost.id' } }] });
    expect(output.data).toBeUndefined();
  });

  it('ignores active Changes and implementation code and remains read-only', async () => {
    const baseline = await impactArchitecture(root, ['cap.focus'], { depth: 1 });
    const changeDir = path.join(root, '.xirang', 'changes', 'active', 'elements');
    await fs.mkdir(changeDir, { recursive: true });
    await fs.writeFile(path.join(changeDir, 'cap.focus.md'), 'not a valid unit');
    const sourceDir = path.join(root, 'src');
    await fs.mkdir(sourceDir, { recursive: true });
    await fs.writeFile(path.join(sourceDir, 'focus.ts'), 'export const hiddenImplementation = true;\n');
    const before = await fs.readdir(root, { recursive: true });

    expect(await impactArchitecture(root, ['cap.focus'], { depth: 1 })).toEqual(baseline);
    expect(await fs.readdir(root, { recursive: true })).toEqual(before);
    expect(JSON.stringify(baseline)).not.toMatch(/files|symbols|imports|calls|mustChange|mustVerify|architectureDrift|seed/i);
  });

  it('returns identical canonical projections across process locales', async () => {
    const locales = ['en_US.UTF-8', 'tr_TR.UTF-8', 'sv_SE.UTF-8'];
    const outputPaths = locales.map(locale => path.join(root, `${locale}.json`));

    await Promise.all(locales.map((locale, index) => execFileAsync(
      process.execPath,
      [vitestEntry, 'run', localeFixture, '--config', localeVitestConfig],
      {
        cwd: projectRoot,
        env: { ...process.env, LANG: locale, XIRANG_LOCALE_OUTPUT: outputPaths[index] },
      },
    )));

    const outputs = await Promise.all(outputPaths.map(output => fs.readFile(output, 'utf8')));
    expect(outputs[1]).toBe(outputs[0]);
    expect(outputs[2]).toBe(outputs[0]);
  });
});

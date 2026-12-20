import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  formatArchitectureOutlineMarkdown,
  formatArchitectureOutlineText,
  outlineArchitecture,
} from '../../src/commands/arch/outline.js';
import { runCLI } from '../helpers/run-cli.js';
import { writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Contract\n\n### Section: Hidden behavior\nThe system SHALL behave.\n\n#### Hidden acceptanceCase\n- **WHEN** invoked\n- **THEN** it works';

describe('architecture outline', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-outline-'));
    await writeProjectModel(root, {
      elementKinds: [
        {
          identity: 'project',
          contract: 'required',
          root: true,
          children: ['area'],
          body: 'Project kind definition.',
        },
        {
          identity: 'area',
          parents: ['project'],
          children: ['capability'],
          body: 'Area kind definition.',
        },
        {
          identity: 'capability',
          parents: ['area'],
          children: ['operation'],
          body: 'Capability kind definition.',
        },
        {
          identity: 'operation',
          parents: ['capability'],
          body: 'Operation kind definition.',
        },
      ],
      relationshipKinds: [
        {
          identity: 'invokes',
          sourceKinds: ['operation'],
          targetKinds: ['operation'],
          body: 'Invokes kind definition.',
        },
      ],
      elements: [
        {
          identity: 'project.root',
          kind: 'project',
          parent: null,
          title: 'Project',
          definition: 'Project definition.',
          sections: CONTRACT,
        },
        {
          identity: 'payments',
          kind: 'area',
          parent: 'project.root',
          title: 'Payments',
          definition: 'Payments definition.',
        },
        {
          identity: 'payment-processing',
          kind: 'capability',
          parent: 'payments',
          title: 'Payment Processing',
          definition: 'Processing definition.',
        },
        {
          identity: 'authorize-payment',
          kind: 'operation',
          parent: 'payment-processing',
          title: 'Authorize Payment',
          definition: 'Authorization definition.',
          sections: CONTRACT,
        },
        {
          identity: 'audit-payment',
          kind: 'operation',
          parent: 'payment-processing',
          title: 'Audit Payment',
          definition: 'Audit definition.',
        },
      ],
      relationships: [
        { source: 'authorize-payment', kind: 'invokes', target: 'audit-payment' },
      ],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('defaults to hierarchy navigation and expands semantic partitions only when selected', async () => {
    const navigation = await outlineArchitecture(root);
    expect(navigation.elements[0]).toMatchObject({ identity: expect.any(String), kind: expect.any(String), title: expect.any(String), depth: expect.any(Number) });
    expect(navigation.elements.every(element => !('definition' in element))).toBe(true);
    expect(navigation.selection).toEqual({ definitions: { selected: false }, relationships: false, metamodel: false });
    expect(navigation).not.toHaveProperty('relationships');
    expect(navigation).not.toHaveProperty('metamodel');

    const expanded = await outlineArchitecture(root, { definitions: true, relationships: true, metamodel: true });
    expect(expanded.selection).toEqual({
      definitions: { selected: true, depth: 2, loaded: 3 },
      relationships: true,
      metamodel: true,
    });
    expect(expanded.relationships).toEqual([{ source: 'authorize-payment', kind: 'invokes', target: 'audit-payment' }]);
    expect(expanded.metamodel!.elementKinds).toHaveLength(4);
    expect(expanded.elements.filter(element => element.depth <= 2).every(element => element.definition?.state === 'loaded')).toBe(true);
    for (const element of expanded.elements.filter(element => element.depth > 2)) {
      expect(element.definition).toEqual({ state: 'not-loaded' });
    }
  });

  it('CLI defaults to navigation and supports explicit projection flags', async () => {
    const navigation = await runCLI(['arch', 'outline', '--json'], { cwd: root });
    const expanded = await runCLI([
      'arch', 'outline', '--definitions', '--relationships', '--metamodel', '--json',
    ], { cwd: root });
    expect(navigation.exitCode).toBe(0);
    expect(JSON.parse(navigation.stdout).data).not.toHaveProperty('relationships');
    expect(JSON.parse(navigation.stdout).data).not.toHaveProperty('metamodel');
    expect(JSON.parse(navigation.stdout).data.elements.every((element: object) => !('definition' in element))).toBe(true);
    expect(expanded.exitCode).toBe(0);
    expect(JSON.parse(expanded.stdout).data.relationships).toHaveLength(1);
    expect(JSON.parse(expanded.stdout).data.metamodel.elementKinds).toHaveLength(4);
  });

  it('fully expands all Definitions, Relationships and Metamodel without including Contracts', async () => {
    const expected = await outlineArchitecture(root, { definitionDepth: 3, relationships: true, metamodel: true });
    const cli = await runCLI([
      'arch', 'outline', '--definitions', '--definition-depth', '3', '--relationships', '--metamodel', '--json',
    ], { cwd: root });

    expect(cli.exitCode).toBe(0);
    expect(JSON.parse(cli.stdout).data).toEqual(expected);
    expect(expected.selection).toEqual({ definitions: { selected: true, depth: 3, loaded: 5 }, relationships: true, metamodel: true });
    expect(expected.elements.every(element => element.definition?.state === 'loaded')).toBe(true);
    expect(expected.relationships).toEqual([{ source: 'authorize-payment', kind: 'invokes', target: 'audit-payment' }]);
    expect(expected.metamodel?.elementKinds).toHaveLength(4);
    expect(expected.metamodel?.relationshipKinds).toHaveLength(1);
    expect(JSON.stringify(expected)).not.toContain('Hidden behavior');
    expect(JSON.stringify(expected)).not.toContain('Hidden acceptanceCase');
  });

  it('outputs JSON only with --json and rejects retired outline format values and snapshot', async () => {
    const json = await runCLI(['arch', 'outline', '--json'], { cwd: root });
    expect(json.exitCode).toBe(0);
    expect(JSON.parse(json.stdout).data.elements).toHaveLength(5);

    for (const args of [
      ['--format', 'json'],
      ['--format=json'],
      ['--format', 'json', '--json'],
      ['--format=json', '--json'],
    ]) {
      const invalid = await runCLI(['arch', 'outline', ...args], { cwd: root });
      expect(invalid.exitCode).toBe(1);
      expect(invalid.stdout + invalid.stderr).toContain('--format');
      if (args.includes('--json')) {
        expect(JSON.parse(invalid.stdout).diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID' }]);
      }
    }

    const snapshot = await runCLI(['arch', 'snapshot', '--json'], { cwd: root });
    expect(snapshot.exitCode).toBe(1);
    expect(JSON.parse(snapshot.stdout).diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID' }]);
  });

  it('projects the complete hierarchy in pre-order without children or Contracts', async () => {
    const result = await outlineArchitecture(root, { definitions: true, relationships: true, metamodel: true });

    expect(result.elements.map(element => element.identity)).toEqual([
      'project.root',
      'payments',
      'payment-processing',
      'audit-payment',
      'authorize-payment',
    ]);
    expect(result.elements.map(element => element.depth)).toEqual([0, 1, 2, 3, 3]);
    expect(result.elements.find(element => element.identity === 'project.root')).toMatchObject({
      title: 'Project',
      parent: null,
    });
    expect(result.elements.find(element => element.identity === 'authorize-payment')).toMatchObject({
      parent: 'payment-processing',
      depth: 3,
    });
    expect(result.elements.some(element => 'children' in element || 'definitionState' in element)).toBe(false);
    expect(result).not.toHaveProperty('statistics');
    expect(result.counts).toEqual({ elements: 5, relationships: 1, elementKinds: 4, relationshipKinds: 1 });
    expect(result.metamodel!.elementKinds).toContainEqual(expect.objectContaining({
      identity: 'project',
      contract: 'required',
      root: true,
      children: ['area'],
      body: 'Project kind definition.',
    }));
    expect(result.metamodel!.relationshipKinds).toContainEqual(expect.objectContaining({
      identity: 'invokes',
      sourceKinds: ['operation'],
      targetKinds: ['operation'],
      body: 'Invokes kind definition.',
    }));
    expect(JSON.stringify(result)).not.toMatch(/payments-view|Hidden behavior|Hidden acceptanceCase|sections/);
  });

  it('loads complete Definitions through configured depth when selected', async () => {
    const result = await outlineArchitecture(root, { definitions: true });

    for (const element of result.elements.filter(element => element.depth <= 2)) {
      expect(element.definition?.state).toBe('loaded');
      expect(element.definition).toHaveProperty('text', expect.any(String));
    }
    for (const element of result.elements.filter(element => element.depth > 2)) {
      expect(element.definition).toEqual({ state: 'not-loaded' });
    }
  });

  it('uses project config and supports a stateless one-shot depth override', async () => {
    const configDir = path.join(root, '.xirang');
    const configPath = path.join(configDir, 'config.yaml');
    await fs.writeFile(configPath, `schema: semantic-model
architecture:
  outline:
    definitionDepth: 4
`);
    const loaded = (result: Awaited<ReturnType<typeof outlineArchitecture>>) =>
      result.elements.filter(element => element.definition?.state === 'loaded').map(element => element.identity);

    const configured = await outlineArchitecture(root, { definitions: true });
    const overridden = await outlineArchitecture(root, { definitionDepth: 0 });
    const repeated = await outlineArchitecture(root, { definitions: true });

    expect(configured.selection.definitions).toEqual({ selected: true, depth: 4, loaded: 5 });
    expect(loaded(configured)).toEqual(['project.root', 'payments', 'payment-processing', 'audit-payment', 'authorize-payment']);
    expect(overridden.selection.definitions).toEqual({ selected: true, depth: 0, loaded: 1 });
    expect(loaded(overridden)).toEqual(['project.root']);
    expect(repeated).toEqual(configured);
    expect(await fs.readFile(configPath, 'utf8')).toContain('definitionDepth: 4');
  });

  it('falls back to the default Definition depth when the configured value is invalid', async () => {
    const configPath = path.join(root, '.xirang', 'config.yaml');
    await fs.writeFile(configPath, 'schema: semantic-model\narchitecture:\n  outline:\n    definitionDepth: -1\n');
    const result = await runCLI(['arch', 'outline', '--definitions', '--json'], { cwd: root });
    expect(result.exitCode).toBe(0);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data.selection.definitions).toEqual({ selected: true, depth: 2, loaded: 3 });
    expect(diagnostics).toMatchObject([{ level: 'warning', scope: { file: expect.stringContaining(path.join('.xirang', 'config.yaml')) } }]);
  });

  it('renders text and markdown from the canonical result without truncating Definitions', async () => {
    const result = await outlineArchitecture(root, { definitions: true, relationships: true, metamodel: true });
    const text = formatArchitectureOutlineText(result);
    const markdown = formatArchitectureOutlineMarkdown(result);

    for (const output of [text, markdown]) {
      expect(output).toContain('- project.root [project] "Project"');
      expect(output).toContain('  - payments [area] "Payments"');
      expect(output).toContain('Project definition.');
      expect(output).toContain('Processing definition.');
      expect(output).toContain('authorize-payment --invokes--> audit-payment');
      expect(output).toContain('Project kind definition.');
      expect(output).not.toMatch(/\{"/);
      expect(output).toMatch(/not loaded/);
      expect(output.split('\n')[0]).toMatch(/5 elements/);
    }
  });

  it('keeps a multi-paragraph Definition inside its node', async () => {
    await writeProjectModel(root, { elements: [
      { identity: 'change', kind: 'capability', parent: 'payments', title: 'Change', definition: 'First paragraph.\n\nSecond paragraph.' },
    ] });
    const result = await outlineArchitecture(root, { definitions: true });
    for (const output of [formatArchitectureOutlineText(result), formatArchitectureOutlineMarkdown(result)]) {
      const lines = output.split('\n');
      const node = lines.findIndex(line => line.includes('- change [capability]'));
      const indentation = lines[node].indexOf('-') + 2;
      expect(lines[node + 1]).toBe(`${' '.repeat(indentation)}First paragraph.`);
      expect(lines[node + 2]).toBe('');
      expect(lines[node + 3]).toBe(`${' '.repeat(indentation)}Second paragraph.`);
    }
  });

  it('preserves each level of a 20-level refinement chain in outline', async () => {
    const project = path.join(root, 'chain');
    const ids = Array.from({ length: 20 }, (_, i) => `element-${String(i).padStart(2, '0')}`);
    const chain = ids.map((identity, depth) => ({
      identity, kind: depth === 0 ? 'project' : 'capability', parent: ids[depth - 1] ?? null,
    }));
    await writeProjectModel(project, {
      elementKinds: [
        { identity: 'project', root: true, children: ['capability'] },
        { identity: 'capability', parents: ['project', 'capability'], children: ['capability'] },
      ],
      elements: [...chain].reverse(),
    });
    const outline = await outlineArchitecture(project);
    const expanded = await outlineArchitecture(project, { definitionDepth: 19, relationships: true, metamodel: true });
    expect(outline.elements).toMatchObject(chain.map((node, depth) => ({ ...node, depth })));
    expect(expanded.elements.map(element => element.identity)).toEqual(ids);
    const rows = (output: string) => output.split('\n').filter(line => line.trimStart().startsWith('- '));
    expect(rows(formatArchitectureOutlineText(expanded))).toEqual(chain.map((node, depth) => `${'  '.repeat(depth)}- ${node.identity} [${node.kind}] "${node.identity}"`));
    expect(rows(formatArchitectureOutlineMarkdown(expanded))).toEqual(rows(formatArchitectureOutlineText(expanded)));
  });

  it('rejects invalid definition depths as ARGUMENT_INVALID', async () => {
    for (const definitionDepth of [-1, 1.5, Number.NaN]) {
      await expect(outlineArchitecture(root, { definitionDepth })).rejects.toMatchObject({ code: 'ARGUMENT_INVALID' });
    }
    for (const argument of ['-1', '1.5', 'all']) {
      const cli = await runCLI(['arch', 'outline', '--definition-depth', argument, '--json'], { cwd: root });
      expect(cli.exitCode).toBe(1);
      expect(JSON.parse(cli.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
    }
  });

  it('returns an empty hierarchy with info MODEL_EMPTY for an initialized empty model', async () => {
    const empty = path.join(root, 'empty');
    await fs.mkdir(path.join(empty, '.xirang', 'model'), { recursive: true });
    await fs.writeFile(path.join(empty, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
    for (const command of ['outline']) {
      const cli = await runCLI(['arch', command, '--json'], { cwd: empty });
      const output = JSON.parse(cli.stdout);
      expect(cli.exitCode).toBe(0);
      expect(output.data.elements).toEqual([]);
      expect(output.data.counts).toEqual({ elements: 0, relationships: 0, elementKinds: 0, relationshipKinds: 0 });
      expect(output.diagnostics).toEqual([expect.objectContaining({ code: 'MODEL_EMPTY', level: 'info' })]);
    }
  });

  it('is deterministic and does not create project state', async () => {
    const before = (await fs.readdir(root, { recursive: true })).sort();
    const first = await outlineArchitecture(root);
    const second = await outlineArchitecture(root);
    const after = (await fs.readdir(root, { recursive: true })).sort();

    expect(second).toEqual(first);
    expect(after).toEqual(before);
  });
});

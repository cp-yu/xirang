import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  formatArchitectureOutlineMarkdown,
  formatArchitectureOutlineText,
  outlineArchitecture,
} from '../../src/commands/arch/outline.js';
import { modelRoot } from '../../src/core/model/paths.js';
import { runCLI } from '../helpers/run-cli.js';
import { deltaElementUnit, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Contract\n\n### Section: Hidden behavior\nThe system SHALL behave.';
const ROOT_SECTIONS = [
  { title: 'Policy', body: 'Global policy.\n\n- First\n- Second' },
  { title: 'Examples', body: '#### Boundary\n\nKeep **all** of it.' },
];
const ROOT_CONTRACT = '## Contract\n\n' + ROOT_SECTIONS.map(({ title, body }) => `### Section: ${title}\n\n${body}`).join('\n\n');
const RELATIONSHIP = { source: 'authorize-payment', kind: 'invokes', target: 'audit-payment' };
const COUNTS = { elements: 5, relationships: 1, elementKinds: 4, relationshipKinds: 1 };

const OUTLINE_FORMATTERS = [formatArchitectureOutlineText, formatArchitectureOutlineMarkdown];

function nodeRows(output: string): string[] {
  return output.split(/\n\n(?:\[|## )/)[0].split('\n').filter(line => line.trimStart().startsWith('- '));
}

describe('architecture outline', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-outline-')));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', contract: 'required', root: true, children: ['area'], body: 'Project kind definition.' },
        { identity: 'area', parents: ['project'], children: ['capability'], body: 'Area kind definition.' },
        { identity: 'capability', parents: ['area'], children: ['operation'], body: 'Capability kind definition.' },
        { identity: 'operation', parents: ['capability'], body: 'Operation kind definition.' },
      ],
      relationshipKinds: [
        { identity: 'invokes', sourceKinds: ['operation'], targetKinds: ['operation'], body: 'Invokes kind definition.' },
      ],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Legacy Project Title', definition: 'Project definition.', sections: ROOT_CONTRACT },
        { identity: 'payments', kind: 'area', parent: 'project.root', definition: 'Payments definition.' },
        { identity: 'payment-processing', kind: 'capability', parent: 'payments', definition: 'Processing definition.' },
        { identity: 'authorize-payment', kind: 'operation', parent: 'payment-processing', definition: 'Authorization definition.', sections: CONTRACT },
        // Source order deliberately differs from the siblings' identity order.
        { identity: 'audit-payment', fileName: 'z-audit', kind: 'operation', parent: 'payment-processing', definition: 'Audit definition.' },
      ],
      relationships: [RELATIONSHIP],
    });
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('shows only the first three levels by default and counts the hidden descendants', async () => {
    const cli = await runCLI(['arch', 'outline', '--json'], { cwd: root });
    expect(cli).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(cli.stdout)).toEqual({
      success: true,
      data: {
        source: { model: 'current' },
        rootContract: { sections: ROOT_SECTIONS },
        selection: { root: 'project.root', depth: 2, shown: 3, total: 5, relationships: false, metamodel: false },
        elements: [
          { identity: 'project.root', parent: null, depth: 0, definition: 'Project definition.', hiddenDescendants: 0 },
          { identity: 'payments', parent: 'project.root', depth: 1, definition: 'Payments definition.', hiddenDescendants: 0 },
          { identity: 'payment-processing', parent: 'payments', depth: 2, definition: 'Processing definition.', hiddenDescendants: 2 },
        ],
        counts: COUNTS,
      },
    });
  });

  it('reads the entire expected model, including unchanged Sections and global data outside the branch', async () => {
    await writeChangeDelta(root, 'revise', {
      'elements/root.md': deltaElementUnit({ identity: 'project.root', sections: '## MODIFIED Sections\n\n### Section: Policy\n\nNew policy.' }),
      'metamodel/add.md': '---\noperation: ADDED\nentity: relationship-kind\nidentity: observes\n---\nObservation.\n',
      'relationships/add.yaml': 'relationships:\n  - operation: ADDED\n    source: payments\n    kind: observes\n    target: audit-payment\n',
    });
    const args = ['arch', 'outline', '--change', 'revise', '--depth', '0'];
    const cli = await runCLI([...args, 'project.root', '--json'], { cwd: root });
    expect(cli.exitCode, cli.stdout).toBe(0);
    expect(JSON.parse(cli.stdout).data).toMatchObject({
      source: { model: 'expected', change: 'revise' },
      elements: [{ identity: 'project.root', hiddenDescendants: 4 }],
      rootContract: { sections: [{ title: 'Policy', body: 'New policy.' }, ROOT_SECTIONS[1]] },
    });
    for (const format of ['text', 'markdown']) {
      const { stdout } = await runCLI([...args, '--format', format], { cwd: root });
      expect(stdout.split('\n')[0]).toMatch(/expected.*revise/i);
      expect(stdout).toContain('### Section: Policy\n\nNew policy.\n\n### Section: Examples\n\n' + ROOT_SECTIONS[1].body);
      expect(stdout).not.toContain('Global policy.');
    }
    const branch = await runCLI([...args, 'authorize-payment', '--relationships', '--metamodel', '--json'], { cwd: root });
    expect(JSON.parse(branch.stdout).data).toMatchObject({
      counts: { ...COUNTS, relationships: 2, relationshipKinds: 2 },
      elements: [{ identity: 'authorize-payment', kind: 'operation' }],
      relationships: [RELATIONSHIP, { source: 'payments', kind: 'observes', target: 'audit-payment' }],
      metamodel: { relationshipKinds: [{ identity: 'invokes' }, { identity: 'observes', body: 'Observation.' }] },
    });
    expect(branch.stdout).not.toMatch(/rootContract|Hidden behavior/);
  });

  it('resolves implicit and explicit starts only in the selected model, rejecting an invalid preview', async () => {
    await writeChangeDelta(root, 'move', {
      'elements/new.md': deltaElementUnit({ identity: 'system', kind: 'project', parent: null,
        sections: '## ADDED Sections\n\n### Section: Purpose\n\nNew mission.' }, 'ADDED'),
    });
    const run = (...args: string[]) => runCLI(['arch', 'outline', '--change', 'move', ...args, '--json'], { cwd: root });
    const invalid = await run();
    expect(invalid.exitCode).toBe(1);
    expect(JSON.parse(invalid.stdout)).not.toHaveProperty('data');
    expect(invalid.stdout).toContain('PROJECT_ROOT_DUPLICATE');
    await writeChangeDelta(root, 'move', {
      'elements/old.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: project.root\n---\n',
      'elements/payments.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: payments\nparent: system\n---\n',
    });
    const result = await run('--all');
    expect(result.exitCode, result.stdout).toBe(0);
    const { data } = JSON.parse(result.stdout);
    expect(data.selection).toMatchObject({ root: 'system', shown: 5 });
    expect(data.rootContract.sections).toEqual([{ title: 'Purpose', body: 'New mission.' }]);
    expect(JSON.parse((await run('system', '--all')).stdout).data).toEqual(data);
    expect(JSON.parse((await run('project.root')).stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ELEMENT_UNKNOWN' }] });
    const current = await outlineArchitecture(root, { identity: 'project.root', depth: 0 });
    expect(current.rootContract?.sections).toEqual(ROOT_SECTIONS);
    await expect(outlineArchitecture(root, { identity: 'system' })).rejects.toMatchObject({ code: 'ELEMENT_UNKNOWN' });
  });

  it('does not substitute current content for unknown or archived Changes', async () => {
    await fs.mkdir(path.join(root, '.xirang', 'changes', 'archive', 'old'), { recursive: true });
    for (const change of ['old', 'missing']) {
      const cli = await runCLI(['arch', 'outline', '--change', change, '--json'], { cwd: root });
      expect(cli.exitCode).toBe(1);
      expect(JSON.parse(cli.stdout)).not.toHaveProperty('data');
      expect(JSON.parse(cli.stdout).diagnostics).toMatchObject([{ code: 'CHANGE_UNKNOWN' }]);
    }
  });

  it('does not depend on a legacy Element title being present', async () => {
    const withTitle = await outlineArchitecture(root, { metamodel: true });
    const unit = path.join(modelRoot(root), 'elements', 'project.root.md');
    await fs.writeFile(unit, (await fs.readFile(unit, 'utf8')).replace(/^title:.*\n/m, ''));
    expect(await outlineArchitecture(root, { metamodel: true })).toEqual(withTitle);
    expect(withTitle.elements[0]).not.toHaveProperty('title');
    for (const format of OUTLINE_FORMATTERS) expect(format(withTitle)).not.toContain('Legacy Project Title');
  });

  it('expands only the requested branch and measures depth from its start', async () => {
    const cli = await runCLI(['arch', 'outline', 'payment-processing', '--json'], { cwd: root });
    expect(cli.exitCode).toBe(0);
    const { data } = JSON.parse(cli.stdout);
    expect(data.selection).toEqual({ root: 'payment-processing', depth: 1, shown: 3, total: 3, relationships: false, metamodel: false });
    expect(data).not.toHaveProperty('rootContract');
    expect(data.counts).toEqual(COUNTS);
    expect(data.elements).toEqual([
      { identity: 'payment-processing', parent: 'payments', depth: 0, definition: 'Processing definition.', hiddenDescendants: 0 },
      { identity: 'audit-payment', parent: 'payment-processing', depth: 1, definition: 'Audit definition.', hiddenDescendants: 0 },
      { identity: 'authorize-payment', parent: 'payment-processing', depth: 1, definition: 'Authorization definition.', hiddenDescendants: 0 },
    ]);
    for (const format of OUTLINE_FORMATTERS) {
      const header = format(data).split('\n')[0];
      expect(header).toContain('`payment-processing`');
      expect(header).toContain('parent: `payments`');
      expect(header).toContain('3/3 shown');
    }
  });

  it('includes all Relationships independently of Element range and Metamodel selection', async () => {
    const cli = await runCLI(['arch', 'outline', 'audit-payment', '--relationships', '--json'], { cwd: root });
    expect(cli.exitCode).toBe(0);
    const { data } = JSON.parse(cli.stdout);
    expect(data.selection).toEqual({ root: 'audit-payment', depth: 0, shown: 1, total: 1, relationships: true, metamodel: false });
    expect(data.elements[0]).not.toHaveProperty('kind');
    expect(data.relationships).toEqual([RELATIONSHIP]);
    expect(data).not.toHaveProperty('metamodel');
    expect(data.counts).toEqual(COUNTS);
  });

  it('includes the complete Metamodel and displayed Kinds without selecting Relationships', async () => {
    const result = await outlineArchitecture(root, { identity: 'payments', depth: 0, metamodel: true });
    expect(result.selection).toEqual({ root: 'payments', depth: 0, shown: 1, total: 4, relationships: false, metamodel: true });
    expect(result.elements).toEqual([
      { identity: 'payments', parent: 'project.root', depth: 0, definition: 'Payments definition.', hiddenDescendants: 3, kind: 'area' },
    ]);
    expect(result).not.toHaveProperty('relationships');
    expect(result.metamodel?.elementKinds.map(kind => kind.identity)).toEqual(['area', 'capability', 'operation', 'project']);
    expect(result.metamodel?.elementKinds.at(-1)).toEqual({
      identity: 'project', contract: 'required', root: true, children: ['area'], body: 'Project kind definition.',
    });
    expect(result.metamodel?.relationshipKinds).toEqual([
      { identity: 'invokes', sourceKinds: ['operation'], targetKinds: ['operation'], body: 'Invokes kind definition.' },
    ]);
  });

  it('returns every Element in preorder with --all and only the root Contract', async () => {
    const cli = await runCLI(['arch', 'outline', '--all', '--relationships', '--metamodel', '--json'], { cwd: root });
    expect(cli.exitCode).toBe(0);
    const { data } = JSON.parse(cli.stdout);
    expect(data.selection).toEqual({ root: 'project.root', depth: 3, shown: 5, total: 5, relationships: true, metamodel: true });
    expect(data.elements.map(({ identity, depth, hiddenDescendants }: { identity: string; depth: number; hiddenDescendants: number }) =>
      [identity, depth, hiddenDescendants])).toEqual([
      ['project.root', 0, 0], ['payments', 1, 0], ['payment-processing', 2, 0], ['audit-payment', 3, 0], ['authorize-payment', 3, 0],
    ]);
    expect(data.elements.at(-1)).toEqual({
      identity: 'authorize-payment', parent: 'payment-processing', depth: 3, definition: 'Authorization definition.', hiddenDescendants: 0, kind: 'operation',
    });
    expect(data.rootContract.sections).toEqual(ROOT_SECTIONS);
    expect(cli.stdout).not.toContain('Hidden behavior');
    expect(data.relationships).toEqual([RELATIONSHIP]);
    expect(data.counts).toEqual(COUNTS);
  });

  it('uses the configured depth unless overridden and reads changed configuration on the next invocation', async () => {
    const config = path.join(root, '.xirang', 'config.yaml');
    const configured = (depth: number) => `schema: semantic-model\narchitecture:\n  outline:\n    definitionDepth: ${depth}\n`;
    await fs.writeFile(config, configured(4));
    const first = await outlineArchitecture(root);
    expect(first.selection).toMatchObject({ depth: 3, shown: 5, total: 5 });
    const overridden = await runCLI(['arch', 'outline', '--depth', '0', '--json'], { cwd: root });
    expect(overridden.exitCode).toBe(0);
    expect(JSON.parse(overridden.stdout).data).toMatchObject({
      selection: { depth: 0, shown: 1, total: 5 }, elements: [{ identity: 'project.root', hiddenDescendants: 4 }],
    });
    expect(await outlineArchitecture(root)).toEqual(first);
    await expect(fs.readFile(config, 'utf8')).resolves.toBe(configured(4));
    await fs.writeFile(config, configured(1));
    expect((await outlineArchitecture(root)).selection).toMatchObject({ depth: 1, shown: 2, total: 5 });
    expect((await outlineArchitecture(root, { all: true })).selection).toMatchObject({ depth: 3, shown: 5, total: 5 });
  });

  it('warns and falls back when the configured depth is invalid', async () => {
    const configPath = path.join(root, '.xirang', 'config.yaml');
    await fs.writeFile(configPath, 'schema: semantic-model\narchitecture:\n  outline:\n    definitionDepth: -1\n');
    const result = await runCLI(['arch', 'outline', '--json'], { cwd: root });
    expect(result.exitCode).toBe(0);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data.selection).toMatchObject({ depth: 2, shown: 3, total: 5 });
    expect(diagnostics).toMatchObject([{
      code: 'CONFIG_VALUE_INVALID', level: 'warning', scope: { file: expect.stringContaining(path.join('.xirang', 'config.yaml')) },
    }]);
  });

  it('renders complete multiline Definitions and explicit selections in text and markdown', async () => {
    const secondParagraph = 'Complete Definition. '.repeat(100).trimEnd();
    await writeProjectModel(root, { elements: [
      { identity: 'change', kind: 'capability', parent: 'payments', definition: `First paragraph.\n\n${secondParagraph}` },
    ] });
    const result = await outlineArchitecture(root, { relationships: true, metamodel: true });
    const rows = ['- project.root [project]', '  - payments [area]', '    - change [capability]', '    - payment-processing (+2) [capability]'];
    for (const format of OUTLINE_FORMATTERS) {
      const output = format(result);
      expect(nodeRows(output)).toEqual(rows);
      expect(output).toContain(`    - change [capability]\n      First paragraph.\n\n      ${secondParagraph}\n`);
      expect(output).toContain('authorize-payment --invokes--> audit-payment');
      expect(output).toContain('element-kind project\n  contract: required\n  root: true\n  children: area\n  body:\n    Project kind definition.');
      expect(output).toContain('relationship-kind invokes\n  sourceKinds: operation\n  targetKinds: operation');
      expect(output).not.toMatch(/\{"|Hidden behavior/);
      const header = output.split('\n')[0];
      expect(header).toContain('depth 0-2');
      expect(header).toContain('4/6 shown');
      expect(header).toContain('parent: (none)');
      expect(header).toContain('Elements=6, Relationships=1, Element Kinds=4, Relationship Kinds=1');
      expect(header).toContain('(+N) = hidden descendants');
    }
  });

  it('counts each cutoff subtree of a deep branched hierarchy independently', async () => {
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
      elements: [...chain].reverse().concat([
        { identity: 'sibling', kind: 'capability', parent: ids[1] },
        { identity: 'sibling-child', kind: 'capability', parent: 'sibling' },
      ]),
    });
    const outline = await outlineArchitecture(project);
    expect(outline).not.toHaveProperty('rootContract');
    expect(outline.selection).toMatchObject({ depth: 2, shown: 4, total: 22 });
    expect(outline.elements.map(node => [node.identity, node.hiddenDescendants])).toEqual([
      [ids[0], 0], [ids[1], 0], [ids[2], 17], ['sibling', 1],
    ]);
    const expanded = await outlineArchitecture(project, { identity: ids[2], all: true });
    expect(expanded.selection).toMatchObject({ root: ids[2], depth: 17, shown: 18, total: 18 });
    expect(expanded.elements.map(node => node.identity)).toEqual(ids.slice(2));
    for (const format of OUTLINE_FORMATTERS) {
      expect(nodeRows(format(expanded))).toEqual(ids.slice(2).map((identity, depth) => `${'  '.repeat(depth)}- ${identity}`));
    }
  });

  it('rejects invalid depth or conflicting range options without returning a partial result', async () => {
    for (const options of [{ depth: -1 }, { depth: 1.5 }, { depth: NaN }, { depth: 0, all: true }]) {
      await expect(outlineArchitecture(root, options)).rejects.toMatchObject({ code: 'ARGUMENT_INVALID' });
    }
    for (const argument of ['-1', '1.5', 'all', '9'.repeat(310)]) {
      const cli = await runCLI(['arch', 'outline', '--depth', argument, '--json'], { cwd: root });
      expect(cli).toMatchObject({ exitCode: 1, stderr: '' });
      const response = JSON.parse(cli.stdout);
      expect(response).not.toHaveProperty('data');
      expect(response.diagnostics).toMatchObject([{
        code: 'ARGUMENT_INVALID', scope: { ref: '--depth' }, message: expect.stringContaining('non-negative integer'),
      }]);
    }
    const conflict = await runCLI(['arch', 'outline', '--all', '--depth', '0', '--json'], { cwd: root });
    expect(conflict).toMatchObject({ exitCode: 1, stderr: '' });
    const response = JSON.parse(conflict.stdout);
    expect(response).not.toHaveProperty('data');
    expect(response.diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID', message: expect.stringMatching(/--all.*--depth|--depth.*--all/) }]);
  });

  it('rejects retired flags and only accepts JSON through --json', async () => {
    for (const flags of [['--definitions'], ['--definition-depth', '1'], ['--format', 'json'], ['--format=json']]) {
      const result = await runCLI(['arch', 'outline', ...flags, '--json'], { cwd: root });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const response = JSON.parse(result.stdout);
      expect(response).not.toHaveProperty('data');
      expect(response.diagnostics).toMatchObject([{
        code: 'ARGUMENT_INVALID', message: expect.stringContaining(flags[0].split('=')[0]),
      }]);
    }
  });

  it('uses query diagnostics for unknown identities and derived qualified names', async () => {
    for (const [identity, candidate] of [['paymnts', 'payments'], ['root.payments.payment_processing', 'payment-processing']]) {
      const outline = await runCLI(['arch', 'outline', identity, '--json'], { cwd: root });
      const query = await runCLI(['arch', 'query', identity, '--json'], { cwd: root });
      expect(outline).toMatchObject({ exitCode: 1, stderr: '' });
      const response = JSON.parse(outline.stdout);
      expect(response).not.toHaveProperty('data');
      expect(response.diagnostics).toEqual(JSON.parse(query.stdout).diagnostics);
      expect(response.diagnostics).toMatchObject([{
        code: 'ELEMENT_UNKNOWN', scope: { kind: 'element', ref: identity },
        candidates: expect.arrayContaining([candidate]), suggestion: expect.stringContaining('xirang arch search'),
      }]);
    }
  });

  it('returns an empty selection with MODEL_EMPTY only when no starting identity was requested', async () => {
    const empty = path.join(root, 'empty');
    await fs.mkdir(path.join(empty, '.xirang', 'model'), { recursive: true });
    await fs.writeFile(path.join(empty, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
    const cli = await runCLI(['arch', 'outline', '--json'], { cwd: empty });
    expect(cli).toMatchObject({ exitCode: 0, stderr: '' });
    const output = JSON.parse(cli.stdout);
    expect(output.data).toEqual({
      source: { model: 'current' },
      selection: { root: null, depth: 0, shown: 0, total: 0, relationships: false, metamodel: false },
      elements: [], counts: { elements: 0, relationships: 0, elementKinds: 0, relationshipKinds: 0 },
    });
    expect(output.diagnostics).toMatchObject([{ code: 'MODEL_EMPTY', level: 'info', suggestion: expect.any(String) }]);
    const unknown = await runCLI(['arch', 'outline', 'missing', '--json'], { cwd: empty });
    expect(unknown.exitCode).toBe(1);
    const response = JSON.parse(unknown.stdout);
    expect(response).not.toHaveProperty('data');
    expect(response.diagnostics).toMatchObject([{ code: 'ELEMENT_UNKNOWN' }]);
  });

  it('reports an unreadable source or unsafe model location without projecting an empty hierarchy', async () => {
    const dir = modelRoot(root);
    const readFile = fs.readFile;
    const read = vi.spyOn(fs, 'readFile').mockImplementation(async (file, options) => {
      if (file === path.join(dir, 'elements', 'project.root.md')) throw Object.assign(new Error('Access denied'), { code: 'EACCES' });
      return readFile(file, options);
    });
    async function expectFailedRead(code: string) {
      const cli = await runCLI(['arch', 'outline', '--json'], { cwd: root });
      expect(cli).toMatchObject({ exitCode: 1, stderr: '' });
      const response = JSON.parse(cli.stdout);
      expect(response).not.toHaveProperty('data');
      expect(response.diagnostics).toEqual([expect.objectContaining({ code })]);
    }
    try {
      await expectFailedRead('UNIT_UNREADABLE');
    } finally {
      read.mockRestore();
    }
    const target = path.join(root, 'linked-model');
    await fs.rename(dir, target);
    await fs.symlink(target, dir, process.platform === 'win32' ? 'junction' : 'dir');
    await expectFailedRead('MODEL_DIRECTORY_INVALID');
  });

  it('is deterministic in all formats and does not create project state', async () => {
    const before = (await fs.readdir(root, { recursive: true })).sort();
    for (const flags of [[], ['--format', 'markdown'], ['--json']]) {
      const args = ['arch', 'outline', '--relationships', '--metamodel', ...flags];
      const first = await runCLI(args, { cwd: root });
      const second = await runCLI(args, { cwd: root });
      expect(first).toMatchObject({ exitCode: 0, stderr: '' });
      expect(second).toEqual(first);
    }
    expect((await fs.readdir(root, { recursive: true })).sort()).toEqual(before);
  });
});

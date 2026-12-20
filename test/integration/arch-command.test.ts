import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { queryArchitecture } from '../../src/commands/arch/query.js';
import { formatArchitectureImpactText, impactArchitecture } from '../../src/commands/arch/impact.js';
import { validateArchitectureCommand } from '../../src/commands/arch/validate.js';
import { readModelTree } from '../../src/core/model/parser.js';
import { modelRoot } from '../../src/core/model/paths.js';
import { runCLI } from '../helpers/run-cli.js';
import { writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Contract\n\n### Section: Project behavior\nThe project SHALL behave.\n\n#### Existing\n- **WHEN** used\n- **THEN** it works';

async function withInteractiveTTY(callback: () => Promise<void>): Promise<void> {
  const originalIsTTY = process.stdin.isTTY;
  Object.defineProperty(process.stdin, 'isTTY', { configurable: true, value: true });
  try {
    await callback();
  } finally {
    Object.defineProperty(process.stdin, 'isTTY', { configurable: true, value: originalIsTTY });
  }
}

describe('arch commands', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-command-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'semanticProject', contract: 'required', root: true, children: ['area', 'operation'] },
        { identity: 'project' },
        { identity: 'domain' },
        { identity: 'capability' },
        { identity: 'area', parents: ['semanticProject'], children: ['operation'] },
        { identity: 'operation', parents: ['semanticProject', 'area'] },
      ],
      relationshipKinds: [{ identity: 'invokes' }, { identity: 'precedes' }],
      elements: [
        { identity: 'project.root', kind: 'semanticProject', parent: null, title: 'Project', definition: 'Project intent', sections: CONTRACT },
        { identity: 'payments', kind: 'area', parent: 'project.root', title: 'Payments', definition: 'Payment refinement' },
        { identity: 'payment.authorize', kind: 'operation', parent: 'payments', title: 'Authorize', definition: 'Authorize payment', sections: CONTRACT },
        { identity: 'payment.audit', kind: 'operation', parent: 'payments', title: 'Audit', definition: 'Audit payment' },
      ],
      relationships: [{ source: 'payment.authorize', kind: 'invokes', target: 'payment.audit' }],
    });
  });

  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  it('registers search and impact help without Change or code options', async () => {
    const searchHelp = await runCLI(['arch', 'search', '--help'], { cwd: root });
    const impactHelp = await runCLI(['arch', 'impact', '--help'], { cwd: root });

    expect(searchHelp.exitCode).toBe(0);
    expect(searchHelp.stdout).toContain('arch search');
    expect(searchHelp.stdout).toContain('--limit <n>');
    expect(searchHelp.stdout).toContain('--json');
    expect(impactHelp.exitCode).toBe(0);
    expect(impactHelp.stdout).toContain('arch impact');
    expect(impactHelp.stdout).toContain('--depth <n>');
    expect(impactHelp.stdout).toContain('--json');
    expect(`${searchHelp.stdout}\n${impactHelp.stdout}`).not.toMatch(/--change|--code/);
  });

  it('runs search and impact through one canonical JSON projection', async () => {
    const search = await runCLI(['arch', 'search', 'Authorize', '--limit', '1', '--json'], { cwd: root });
    expect(search.exitCode).toBe(0);
    expect(JSON.parse(search.stdout).data).toMatchObject({
      query: 'Authorize',
      result: { total: 1, returned: 1, limit: 1, truncated: false },
      matches: [{ identity: 'payment.authorize', kind: 'operation' }],
    });

    const impact = await runCLI(['arch', 'impact', 'payment.authorize', '--json'], { cwd: root });
    expect(impact.exitCode).toBe(0);
    const impactData = JSON.parse(impact.stdout).data;
    expect(impactData).toMatchObject({
      focus: ['payment.authorize'],
      relationships: { counts: { edges: 1, kinds: [{ kind: 'invokes', count: 1 }] } },
    });
    expect(impactData.relationships).not.toHaveProperty('edges');
    expect(impactData.relationships).not.toHaveProperty('paths');

    const invalid = await runCLI(['arch', 'impact', 'payment.authorize', '--change', 'active'], { cwd: root });
    expect(invalid.exitCode).toBe(1);
    expect(invalid.stderr).toContain("Unknown option `--change`.");
  });

  it('renders complete Contracts and canonical paths through the default CLI format', async () => {
    const query = await runCLI(['arch', 'query', 'project.root', '--contract'], { cwd: root });
    const impact = await runCLI(['arch', 'impact', 'payment.authorize', '--paths'], { cwd: root });

    expect(query.exitCode).toBe(0);
    expect(query.stdout).toContain('### Section: Project behavior');
    expect(query.stdout).toContain('The project SHALL behave.');
    expect(query.stdout).toContain('- **WHEN** used\n- **THEN** it works');
    expect(impact.exitCode).toBe(0);
    expect(impact.stdout.split('\n').map(line => line.trim())).toContain(
      'payment.authorize => payment.audit: payment.authorize --invokes--> payment.audit',
    );
  });

  it('runs interactive queries without collecting usage or creating global config', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 204 }));
    const home = path.join(root, 'home');
    const configHome = path.join(root, 'config');

    try {
      await withInteractiveTTY(async () => {
        const env = {
          CI: undefined,
          DO_NOT_TRACK: undefined,
          HOME: home,
          USERPROFILE: home,
          XDG_CONFIG_HOME: configHome,
          XIRANG_INTERACTIVE: undefined,
          XIRANG_TELEMETRY: undefined,
        };
        const search = await runCLI(['arch', 'search', 'Authorize', '--json'], { cwd: root, env });
        const impact = await runCLI(['arch', 'impact', 'payment.authorize', '--json'], { cwd: root, env });

        expect(search.exitCode, search.stderr).toBe(0);
        expect(impact.exitCode, impact.stderr).toBe(0);
        expect(JSON.parse(search.stdout).data).toMatchObject({ matches: [{ identity: 'payment.authorize' }] });
        expect(JSON.parse(impact.stdout).data).toMatchObject({ focus: ['payment.authorize'] });
        expect.soft(search.stderr).toBe('');
        expect.soft(impact.stderr).toBe('');
        expect.soft(fetchSpy).not.toHaveBeenCalled();
        await expect(fs.stat(configHome)).rejects.toMatchObject({ code: 'ENOENT' });
      });
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('queries a batch by stable identities and rejects derived FQNs', async () => {
    const result = await queryArchitecture(root, ['payment.authorize', 'payment.audit', 'payment.authorize']);

    expect(Object.keys(result.elements)).toEqual(['payment.audit', 'payment.authorize']);
    expect(result.elements['payment.authorize']).toEqual({
      entity: 'element',
      identity: 'payment.authorize',
      kind: 'operation',
      parent: 'payments',
      title: 'Authorize',
      definition: 'Authorize payment',
      contract: { required: false, present: true, sectionCount: 1, included: false },
    });
    expect(Object.keys(result)).toEqual(['elements', 'notIncluded']);
    expect(result.elements['payment.authorize']).not.toHaveProperty('fqn');
    expect(result.elements['payment.authorize'].contract).not.toHaveProperty('sections');

    await expect(queryArchitecture(root, ['root.payments.authorize']))
      .rejects.toThrow('Element must use stable identity, not FQN');
    await expect(queryArchitecture(root, ['cap.missing']))
      .rejects.toThrow('Element not found: cap.missing');
  });

  it('inlines complete Contracts only for explicitly requested identities', async () => {
    const withoutContract = await queryArchitecture(root, ['project.root']);
    expect(withoutContract.elements['project.root'].contract).toEqual({ required: true, present: true, sectionCount: 1, included: false });

    const withContract = await queryArchitecture(root, ['project.root'], { contract: true });
    expect(withContract.elements['project.root'].contract.sections).toEqual([{
      title: 'Project behavior',
      body: 'The project SHALL behave.\n\n#### Existing\n- **WHEN** used\n- **THEN** it works',
    }]);
    expect(withContract.elements).not.toHaveProperty('payment.authorize');

    const empty = await queryArchitecture(root, ['payment.audit'], { contract: true });
    expect(empty.elements['payment.audit'].contract).toEqual({ required: false, present: false, sectionCount: 0, included: true, sections: [] });

    const cli = await runCLI(['arch', 'query', 'project.root', '--contract', '--json'], { cwd: root });
    expect(JSON.parse(cli.stdout).data.elements['project.root'].contract.sections[0].title).toBe('Project behavior');
  });

  it('rejects removed query navigation options and fails unknown batches atomically', async () => {
    const relations = await runCLI(['arch', 'query', 'payment.authorize', '--relations'], { cwd: root });
    const depth = await runCLI(['arch', 'query', 'payment.authorize', '--depth', '2'], { cwd: root });
    const unknown = await runCLI(['arch', 'query', 'payment.authorize', 'missing', '--json'], { cwd: root });

    expect(relations.exitCode).toBe(1);
    expect(relations.stderr).toContain("Unknown option `--relations`.");
    expect(depth.exitCode).toBe(1);
    expect(depth.stderr).toContain("Unknown option `--depth`.");
    expect(unknown.exitCode).toBe(1);
    expect(JSON.parse(unknown.stdout).data).toBeUndefined();
    expect(JSON.parse(unknown.stdout).diagnostics).toMatchObject([{ code: 'ELEMENT_UNKNOWN', scope: { kind: 'element', ref: 'missing' } }]);
  });

  it('expands containment and relation endpoints by identity', async () => {
    const result = await impactArchitecture(root, ['project.root'], { depth: 2 });

    expect(result.containment).toEqual([{
      focus: 'project.root', ancestors: [], descendants: [
        { identity: 'payments', level: 1 },
        { identity: 'payment.audit', level: 2 },
        { identity: 'payment.authorize', level: 2 },
      ],
    }]);
    expect(result.relationships).toEqual({ counts: { basis: 'both-endpoints-in-focus-or-related', edges: 0, kinds: [] }, related: [] });
    expect(formatArchitectureImpactText(result)).not.toContain('Element identities:');
  });

  it('ignores legacy Views files and Kind presentation fields in check and arch check', async () => {
    const model = modelRoot(root);
    const view = path.join(model, 'views', 'x.md');
    await fs.mkdir(path.dirname(view));
    await fs.writeFile(view, Buffer.from([0xff]));
    const kindFiles = ['operation', 'invokes'].map(identity => path.join(model, 'metamodel', `${identity}.md`));
    for (const [index, field] of ['nodePresentation', 'presentation'].entries()) {
      const file = kindFiles[index];
      const content = await fs.readFile(file, 'utf8');
      await fs.writeFile(file, content.replace('\n---', `\n${field}: not-a-mapping\n---`));
    }
    const files = [view, ...kindFiles];
    const before = await Promise.all(files.map(file => fs.readFile(file)));

    for (const args of [['check', '--all'], ['arch', 'check']]) {
      const result = await runCLI([...args, '--json'], { cwd: root });
      expect(result, result.stdout).toMatchObject({ exitCode: 0, stderr: '' });
      expect(JSON.parse(result.stdout)).not.toHaveProperty('diagnostics');
    }
    const outline = await runCLI(['arch', 'outline', '--metamodel', '--format', 'json'], { cwd: root });
    expect(outline.exitCode, outline.stderr).toBe(0);
    const { metamodel } = JSON.parse(outline.stdout).data;
    expect(metamodel.elementKinds.find((kind: { identity: string }) => kind.identity === 'operation'))
      .toEqual({ identity: 'operation', contract: 'optional', parents: ['area', 'semanticProject'], body: '' });
    expect(metamodel.relationshipKinds.find((kind: { identity: string }) => kind.identity === 'invokes'))
      .toEqual({ identity: 'invokes', body: '' });
    expect(await Promise.all(files.map(file => fs.readFile(file)))).toEqual(before);
  });

  it('validates .xirang/model', async () => {
    const result = await validateArchitectureCommand(root);
    expect(result).toEqual({ success: true, errors: [], warnings: [] });

    await fs.writeFile(path.join(modelRoot(root), 'elements', 'orphan.md'),
      '---\nentity: element-declaration\nidentity: orphan\nkind: operation\nparent: ghost\ntitle: Orphan\ndefinition: S\n---\n');
    const broken = await validateArchitectureCommand(root);
    expect(broken.success).toBe(false);
    expect(broken.errors.map(item => item.code)).toContain('ELEMENT_PARENT_UNKNOWN');
  });

  it('reports a misplaced entity as a non-blocking current Semantic Model warning', async () => {
    await fs.rename(
      path.join(modelRoot(root), 'metamodel', 'invokes.md'),
      path.join(modelRoot(root), 'elements', 'invokes.md'),
    );

    const result = await validateArchitectureCommand(root);

    expect(result.success).toBe(true);
    expect(result.warnings).toContainEqual(expect.objectContaining({
      code: 'UNIT_PARTITION_MISMATCH',
      identity: 'invokes',
    }));
  });

  it('preserves current Semantic Model partition warnings in Expected Model validation', async () => {
    await fs.rename(
      path.join(modelRoot(root), 'metamodel', 'invokes.md'),
      path.join(modelRoot(root), 'elements', 'invokes.md'),
    );
    const changeDir = path.join(root, '.xirang', 'changes', 'add-next', 'elements');
    await fs.mkdir(changeDir, { recursive: true });
    await fs.writeFile(path.join(path.dirname(changeDir), 'proposal.md'), '# Add next');
    await fs.writeFile(path.join(changeDir, 'payment.next.md'),
      '---\noperation: ADDED\nentity: element-declaration\nidentity: payment.next\nkind: operation\nparent: payments\ntitle: Next\ndefinition: Runs next work\n---\n');

    const result = await validateArchitectureCommand(root, { change: 'add-next' });

    expect(result.success).toBe(true);
    expect(result.warnings).toContainEqual(expect.objectContaining({
      code: 'UNIT_PARTITION_MISMATCH',
      identity: 'invokes',
    }));
  });

  it('validates the Expected Semantic Model of a change without touching the persistent source', async () => {
    const changeDir = path.join(root, '.xirang', 'changes', 'add-next', 'elements');
    await fs.mkdir(changeDir, { recursive: true });
    await fs.writeFile(path.join(path.dirname(changeDir), 'proposal.md'), '# Add next');
    await fs.writeFile(path.join(changeDir, 'payment.next.md'),
      '---\noperation: ADDED\nentity: element-declaration\nidentity: payment.next\nkind: operation\nparent: payments\ntitle: Next\ndefinition: Runs next work\n---\n');
    const before = await readModelTree(modelRoot(root));

    const result = await validateArchitectureCommand(root, { change: 'add-next' });

    expect(result.success, JSON.stringify(result)).toBe(true);
    expect(await readModelTree(modelRoot(root))).toEqual(before);
  });

  it('runs arch outline in all formats and rejects invalid definition depths', async () => {
    const text = await runCLI(['arch', 'outline'], { cwd: root });
    const markdown = await runCLI(['arch', 'outline', '--format', 'markdown'], { cwd: root });
    const json = await runCLI(['arch', 'outline', '--format', 'json'], { cwd: root });

    expect(text.exitCode).toBe(0);
    expect(text.stdout).toContain('- project.root [semanticProject] "Project"');
    expect(markdown.exitCode).toBe(0);
    expect(markdown.stdout).toContain('- project.root [semanticProject] "Project"');
    expect(json.exitCode).toBe(0);
    expect(JSON.parse(json.stdout).data.selection).toEqual({ definitions: { selected: false }, relationships: false, metamodel: false });
    expect(JSON.parse(json.stdout).data.elements.every((element: object) => !('definition' in element))).toBe(true);

    for (const depth of ['-1', '1.5', 'invalid']) {
      const invalid = await runCLI(['arch', 'outline', '--definition-depth', depth, '--json'], { cwd: root });
      expect(invalid.exitCode).toBe(1);
      expect(JSON.parse(invalid.stdout).diagnostics).toMatchObject([{ code: 'ARGUMENT_INVALID', scope: { ref: '--definition-depth' } }]);
    }
  });

  it('fails arch snapshot with non-zero exit when the model is missing and creates no files', async () => {
    const empty = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-snapshot-missing-'));
    try {
      const result = await runCLI(['arch', 'snapshot', '--json'], { cwd: empty });
      expect(result.exitCode).toBe(1);
      const { data, diagnostics } = JSON.parse(result.stdout);
      expect(data).toBeUndefined();
      expect(diagnostics).toMatchObject([{ code: 'PROJECT_DIRECTORY_MISSING' }]);
      const files = await fs.readdir(empty, { recursive: true });
      expect(files).toEqual([]);
    } finally {
      await fs.rm(empty, { recursive: true, force: true });
    }
  });

  it('reads the model exactly once per query', async () => {
    const readFileSpy = vi.spyOn(fs, 'readFile');
    try {
      const result = await queryArchitecture(root, ['payment.authorize']);
      const counts = new Map<string, number>();
      for (const [file] of readFileSpy.mock.calls) {
        const key = String(file);
        if (key.includes(`${path.sep}model${path.sep}`)) counts.set(key, (counts.get(key) ?? 0) + 1);
      }
      expect(counts.size).toBeGreaterThan(0);
      expect([...counts.values()].every(count => count === 1)).toBe(true);
      expect(result.elements['payment.authorize'].identity).toBe('payment.authorize');
    } finally {
      readFileSpy.mockRestore();
    }
  });
});

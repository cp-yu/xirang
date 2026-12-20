import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { validateArchitectureCommand } from '../../src/commands/arch/validate.js';
import { readModelTree } from '../../src/core/model/parser.js';
import { modelRoot } from '../../src/core/model/paths.js';
import { runCLI } from '../helpers/run-cli.js';
import { writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

const PROJECT_CONTRACT = '## Contract\n\n### Section: Project intent\nThe project SHALL preserve its intent.\n\n#### Preserve\n- **WHEN** the model changes\n- **THEN** the intent remains';
const OPERATION_CONTRACT = '## Contract\n\n### Section: Run payment\nThe system SHALL run the payment operation.\n\n#### Run\n- **WHEN** payment is requested\n- **THEN** the operation runs';

describe('Semantic Model validation integration', () => {
  let root: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-model-validation-'));
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', contract: 'required', root: true, children: ['area'] },
        { identity: 'domain' },
        { identity: 'capability' },
        { identity: 'area', parents: ['project'], children: ['operation'] },
        { identity: 'operation', contract: 'required', parents: ['area'] },
        { identity: 'artifact', parents: ['operation'] },
      ],
      relationshipKinds: [
        { identity: 'invokes' },
        { identity: 'produces', sourceKinds: ['operation'], targetKinds: ['artifact'] },
      ],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Root', definition: 'Project intent', sections: PROJECT_CONTRACT },
        { identity: 'payments', kind: 'area', parent: 'project.root', title: 'Payments', definition: 'Payment area' },
        { identity: 'settlements', kind: 'area', parent: 'project.root', title: 'Settlements', definition: 'Settlement area' },
      ],
    });
    await fs.mkdir(path.join(root, '.xirang', 'changes'), { recursive: true });
  });

  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  async function writeChange(name: string, files: Record<string, string>): Promise<string> {
    const change = await writeChangeDelta(root, name, files);
    await fs.writeFile(path.join(change, 'proposal.md'), '# Change');
    return change;
  }

  function addOperation(identity: string, parent: string, contract = OPERATION_CONTRACT): string {
    return `---\noperation: ADDED\nentity: element-declaration\nidentity: ${identity}\nkind: operation\nparent: ${parent}\ntitle: Run\ndefinition: Run payment\n---\n\n`
      + `## ADDED Sections\n\n${contract.replace('## Contract\n\n', '')}\n`;
  }

  it('validates the Semantic Model', async () => {
    expect(await validateArchitectureCommand(root)).toEqual({ success: true, errors: [], warnings: [] });
  });

  it('applies semantic validation without rewriting the source', async () => {
    const before = await readModelTree(modelRoot(root));
    await fs.writeFile(path.join(modelRoot(root), 'elements', 'orphan.md'),
      '---\nentity: element-declaration\nidentity: orphan\nkind: area\nparent: ghost\ntitle: Orphan\ndefinition: S\n---\n');

    const result = await validateArchitectureCommand(root);

    expect(result.success).toBe(false);
    expect(result.errors.map(item => item.code)).toContain('ELEMENT_PARENT_UNKNOWN');
    for (const [file, bytes] of before) {
      expect((await readModelTree(modelRoot(root))).get(file)).toEqual(bytes);
    }
  });

  it('validates the Expected Semantic Model of a change', async () => {
    await writeChange('add-operation', { 'elements/payment.run.md': addOperation('payment.run', 'payments') });

    expect(await runCLI(['check', 'add-operation'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
  });

  it('rejects an unknown containment target in a change', async () => {
    await writeChange('bad-parent', { 'elements/payment.run.md': addOperation('payment.run', 'ghost') });

    const result = await runCLI(['check', 'bad-parent', '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ELEMENT_PARENT_UNKNOWN' }] });
  });

  it('rejects invalid relation endpoints in a change target', async () => {
    await writeChange('bad-relation', {
      'elements/payment.run.md': addOperation('payment.run', 'payments'),
      'relationships/produces.yaml': 'relationships:\n  - operation: ADDED\n    source: payment.run\n    kind: produces\n    target: payments\n',
    });

    const result = await runCLI(['check', 'bad-relation', '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'RELATIONSHIP_ENDPOINT_INVALID' }] });
  });

  it('rejects a required Contract missing from the change target', async () => {
    await writeChange('missing-contract', {
      'elements/payment.run.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: payment.run\nkind: operation\nparent: payments\ntitle: Run\ndefinition: Run payment\n---\n',
    });

    const result = await runCLI(['check', 'missing-contract', '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ELEMENT_CONTRACT_MISSING' }] });
  });

  it('validates the Semantic Model and Contracts in one change target through the CLI', async () => {
    await writeChange('cli-change', { 'elements/payment.run.md': addOperation('payment.run', 'payments') });

    const result = await runCLI(['check', 'cli-change', '--json'], { cwd: root });

    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({
      success: true,
      data: { change: 'cli-change', valid: true, checks: { delta: 'ok', target: 'ok', tasks: 'skipped', records: 'skipped' } },
    });
  });

  it('reports the current Semantic Model conclusion in JSON and stays silent on a clean text invocation', async () => {
    expect(await runCLI(['arch', 'check'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });
    const result = await runCLI(['arch', 'check', '--json'], { cwd: root });
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual({
      success: true, data: { scope: { model: 'current' }, valid: true, counts: { errors: 0, warnings: 0 } },
    });
  });

  it('returns the invalid Expected conclusion alongside the offending identity', async () => {
    await writeChange('cli-broken', { 'elements/payment.run.md': addOperation('payment.run', 'ghost') });
    const result = await runCLI(['check', 'cli-broken', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { success, data, diagnostics } = JSON.parse(result.stdout);
    expect(success).toBe(false);
    expect(data).toEqual({ change: 'cli-broken', valid: false, checks: { delta: 'ok', target: 'failed', tasks: 'skipped', records: 'skipped' } });
    expect(diagnostics).toMatchObject([{ code: 'ELEMENT_PARENT_UNKNOWN', identity: 'payment.run' }]);
    expect(diagnostics[0]).not.toHaveProperty('element');
  });

  it('rejects a precedes cycle in either the current or Expected Semantic Model', async () => {
    const kind = 'precedes';
    const file = path.posix.join('relationships', `${kind}.yaml`);
    const edge = (source: string, target: string) => ({ source, kind, target });
    const closing = edge('settlements', 'payments');
    const relationships = [edge('payments', 'project.root'), edge('project.root', 'settlements')];
    await writeProjectModel(root, { relationshipKinds: [{ identity: kind }], relationships });
    expect(await runCLI(['arch', 'check'], { cwd: root })).toMatchObject({ exitCode: 0, stdout: '', stderr: '' });

    await writeChange('cycle', { [file]: 'relationships:\n  - operation: ADDED\n    source: settlements\n    kind: precedes\n    target: payments\n' });
    const expected = await runCLI(['check', 'cycle', '--json'], { cwd: root });
    expect(expected.exitCode).toBe(1);
    expect(JSON.parse(expected.stdout)).toMatchObject({
      data: { change: 'cycle', valid: false },
      diagnostics: [{ code: 'RELATIONSHIP_PRECEDES_CYCLE', relationship: closing, source: 'delta', scope: { kind: 'change', ref: 'cycle', file } }],
    });

    await writeProjectModel(root, { relationships: [...relationships, closing] });
    const current = await runCLI(['arch', 'check', '--json'], { cwd: root });
    expect(current.exitCode).toBe(1);
    expect(JSON.parse(current.stdout)).toMatchObject({
      data: { scope: { model: 'current' }, valid: false },
      diagnostics: [{ code: 'RELATIONSHIP_PRECEDES_CYCLE', relationship: closing, scope: { file } }],
    });
  });

  it('distinguishes colliding current Semantic Model, Delta and Plan diagnostics in both formats', async () => {
    const file = path.posix.join('elements', 'broken.md');
    const source = '---\nentity: element-kind\nidentity: [broken\n---\n';
    const change = await writeChange('sources', { [file]: source });
    await fs.writeFile(path.join(modelRoot(root), 'elements', 'broken.md'), source);
    await fs.writeFile(path.join(change, 'proposal.md'), Buffer.from([0xff]));
    const args = ['check', 'sources'];
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
    const { data, diagnostics } = JSON.parse(json.stdout);
    expect(data).toMatchObject({ valid: false, checks: { delta: 'failed', target: 'failed', tasks: 'skipped', records: 'skipped' } });
    for (const [kind, name, line, code] of [
      ['current', file, 4, 'UNIT_FRONTMATTER_MALFORMED'],
      ['delta', file, 4, 'UNIT_FRONTMATTER_MALFORMED'],
      ['plan', 'proposal.md', 1, 'PLAN_ENCODING_INVALID'],
    ] as const) {
      expect(text.stderr).toContain(`${kind}:${name}:${line}`);
      expect(diagnostics).toContainEqual(expect.objectContaining({ code, source: kind, scope: expect.objectContaining({ kind: 'change', ref: 'sources', file: name, line }) }));
    }
    expect(diagnostics.find((item: { code: string }) => item.code === 'PLAN_ENCODING_INVALID').repair)
      .toMatchObject({ templatePath: expect.stringContaining('proposal.md') });
  });

  it.each(['nochange', 'archived'])('fails on the non-active Change %s and lists active candidates', async change => {
    await writeChange('active', { '.delta-noop': '' });
    const completed = await writeChange('archived', { '.delta-noop': '' });
    const archive = path.join(root, '.xirang', 'changes', 'archive');
    await fs.mkdir(archive);
    await fs.rename(completed, path.join(archive, 'archived'));

    const result = await runCLI(['check', change, '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{
      code: 'CHANGE_UNKNOWN', scope: { kind: 'change', ref: change }, candidates: ['active'],
    }] });
    expect(JSON.parse(result.stdout)).not.toHaveProperty('data');
  });

  it('distinguishes an empty operation block from an explicit no-op', async () => {
    await writeChange('empty-block', {
      'elements/payments.md': '---\nentity: element-declaration\nidentity: payments\nkind: area\nparent: project.root\ntitle: Payments\ndefinition: Payment area\n---\n\n## ADDED Sections\n',
    });
    await writeChange('noop', { '.delta-noop': '' });
    const run = (change: string) => runCLI(['check', change, '--json'], { cwd: root });
    const empty = await run('empty-block');
    expect(empty.exitCode).toBe(1);
    expect(JSON.parse(empty.stdout)).toMatchObject({ data: { valid: false }, diagnostics: [{ code: 'DELTA_OPERATION_BLOCK_EMPTY' }] });
    const noop = await run('noop');
    expect(noop.exitCode).toBe(0);
    expect(JSON.parse(noop.stdout)).toMatchObject({ data: { valid: true } });
  });

  it('rejects raw LikeC4 extend instead of treating it as a Delta merge', async () => {
    const change = await writeChange('raw-extend', { 'elements/invalid.c4': 'extend payments {\n  description "updated"\n}\n' });
    const file = path.join(change, 'elements', 'invalid.c4');
    const original = await fs.readFile(file);
    const result = await runCLI(['check', 'raw-extend', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ data: { valid: false }, diagnostics: [{
      code: 'UNIT_MALFORMED', source: 'delta', scope: { kind: 'change', ref: 'raw-extend', file: path.posix.join('elements', 'invalid.c4') },
    }] });
    expect(await fs.readFile(file)).toEqual(original);
  });

  it('reports failed Change discovery rather than claiming the requested Change does not exist', async () => {
    const directory = path.join(root, '.xirang', 'changes');
    await fs.rmdir(directory);
    await fs.writeFile(directory, 'not a directory');
    const result = await runCLI(['check', 'absent', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data).toBeUndefined();
    expect(diagnostics).toMatchObject([{
      code: 'CHANGE_DISCOVERY_FAILED', scope: { kind: 'directory', file: path.posix.join('.xirang', 'changes') },
    }]);
  });

  it.each([['--delta', 'anything.c4'], ['--change', 'active']])('rejects removed arch check selection %s', async (...args) => {
    const result = await runCLI(['arch', 'check', ...args, '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [{ code: 'ARGUMENT_INVALID' }] });
  });
});

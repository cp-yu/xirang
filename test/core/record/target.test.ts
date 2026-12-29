import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { DecisionRecordInput } from '../../../src/core/record/types.js';
import { bindRecord, createRecord, discardRecord, renameRecord } from '../../../src/core/record/workspace.js';
import { readRecordSemanticContext } from '../../../src/core/record/validator.js';
import { minimalModel, writeChangeDelta, writeProjectModel } from '../../helpers/model-fixture.js';
import { runCLI } from '../../helpers/run-cli.js';

describe('bound Record structure at Change validation', () => {
  let root: string;
  let change: string;
  const validate = (...args: string[]) => runCLI(['check', ...args, '--json'], { cwd: root });
  const target = (parent: string) => writeChangeDelta(root, 'checkout', {
    'proposal.md': 'Reparent payment.',
    'elements/payment.md': `---\noperation: MODIFIED\nidentity: payment\nparent: ${parent}\n---\n`,
  });
  async function bindStructure(filename: string, structure: DecisionRecordInput['structure']) {
    const record = await createRecord(root, filename, {
      schemaVersion: 6, context: 'change', structure,
    }, await readRecordSemanticContext(root));
    await bindRecord(root, filename, 'checkout');
    return record.absolutePath;
  }
  const bind = (filename: string, elements: NonNullable<DecisionRecordInput['structure']>['elements']) => bindStructure(filename, { elements });
  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-bound-'));
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'order' }, { identity: 'account' }, { identity: 'payment', parent: 'root' },
    ] }));
    change = await target('account');
  });
  afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

  it('checks all bindings against the compiled target and leaves both inputs intact', async () => {
    expect((await validate('checkout')).exitCode).toBe(0);
    await bind('first.md', [{ identity: 'root', parent: null }]);
    const record = await bind('payment.md', [{ identity: 'payment', parent: 'order' }]);
    const bytes = await fs.readFile(record);
    for (const args of [['checkout'], ['--all'], ['--changes']]) {
      const result = await validate(...args);
      expect(result.exitCode, result.stderr).toBe(1);
      expect(result.stdout).toContain('payment.md');
      expect(result.stdout).toMatch(/payment\.parent.*order.*account/);
      if (args[0] === 'checkout') expect(JSON.parse(result.stdout).data).toMatchObject({
        valid: false, checks: { target: 'ok', records: 'failed' },
      });
    }
    const preview = await runCLI(['model', 'get-elements', 'payment', '--change', 'checkout', '--json'], { cwd: root });
    expect(preview.exitCode).toBe(0);
    expect(await fs.readFile(record)).toEqual(bytes);
    expect(await fs.readdir(change)).toEqual(['elements', 'proposal.md']);
    await target('order');
    expect(await validate('checkout')).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('checks auxiliary fields, kind definitions and directed instances against one complete target', async () => {
    await writeProjectModel(root, minimalModel({
      elements: [{ identity: 'order' }, { identity: 'account' }, { identity: 'payment', tags: ['old'] }],
      relationshipKinds: [{ identity: 'uses', definition: 'Current meaning.' }],
      relationships: [{ source: 'order', kind: 'uses', target: 'payment' }],
    }));
    const file = await bindStructure('partial.md', {
      elements: [{ identity: 'payment', tags: ['CLI', '查询'], note: 'Exact note' }],
      relationships: [{ source: 'payment', kind: 'uses', target: 'order' }, { source: 'order', kind: 'uses', target: 'payment', removed: true }],
      relationshipKinds: [{ identity: 'uses', definition: 'Expected meaning.' }],
    });
    const bytes = await fs.readFile(file);
    const mismatches = JSON.parse((await validate('checkout')).stdout).diagnostics;
    for (const field of ['payment.tags', 'payment.note', 'uses.definition', 'payment --uses--> order.identity', 'order --uses--> payment.removed']) {
      expect(mismatches).toContainEqual(expect.objectContaining({ code: 'RECORD_STRUCTURE_MISMATCH', message: expect.stringContaining(field) }));
    }
    await writeChangeDelta(root, 'checkout', {
      'elements/payment.md': '---\noperation: MODIFIED\nidentity: payment\nparent: account\ntags: [查询, cli]\nnote: Exact note\n---\n',
      'relationships/uses.yaml': 'identity: uses\noperation: MODIFIED\ndefinition: Expected meaning.\nrelationships:\n  - {source: order, target: payment, operation: REMOVED}\n  - {source: payment, target: order, operation: ADDED}\n',
    });
    expect((await validate('checkout')).exitCode).toBe(0);
    expect(await fs.readFile(file)).toEqual(bytes);
  });

  it('never counts a listed or routed older binding as valid target content', async () => {
    const file = await bind('old.md', [{ identity: 'order' }]);
    const old = (await fs.readFile(file, 'utf8')).replace('schemaVersion: 6', 'schemaVersion: 5');
    await fs.writeFile(file, old);
    expect((await runCLI(['record', 'list', '--json'], { cwd: root })).exitCode).toBe(0);
    const result = await validate('checkout');
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({
      code: 'RECORD_INVALID', message: expect.stringContaining('old.md'),
    }));
    expect(await fs.readFile(file, 'utf8')).toBe(old);
  });

  it('keeps structure diagnostics on both sides of unreadable files and broken routing', async () => {
    await bind('a.md', [{ identity: 'payment', parent: 'order' }]);
    const bad = await bind('b.md', [{ identity: 'root' }]);
    await bind('z.md', [{ identity: 'account', removed: true }]);
    await fs.writeFile(bad, 'not a routing header');
    await fs.mkdir(path.join(path.dirname(bad), 'c.md'));
    for (const args of [['checkout'], ['--all'], ['--changes']]) {
      const result = await validate(...args);
      expect(result.exitCode).toBe(1);
      expect(result.stdout).toContain('b.md');
      expect(result.stdout).toContain('c.md');
      expect(result.stdout).toContain('payment.parent');
      expect(result.stdout).toContain('account.removed');
    }
  });

  it('reports presence and removal independently, preserving the binding on rename', async () => {
    await bind('Case.md', [{ identity: 'order', removed: true }, { identity: 'unknown' }]);
    await renameRecord(root, 'Case.md', 'case.md');
    const result = await validate('checkout');
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('case.md');
    expect(result.stdout).toContain('order.removed');
    expect(result.stdout).toContain('unknown.identity');
    await fs.rm(change, { recursive: true });
    await renameRecord(root, 'case.md', 'orphan.md');
    await discardRecord(root, 'orphan.md');
    expect(await fs.readdir(path.join(root, '.xirang', 'records'))).toEqual([]);
  });

  it('rejects an invalid bound body while status still lists the binding', async () => {
    const file = await bind('broken.md', [{ identity: 'order' }]);
    await fs.appendFile(file, Buffer.from([0xff]));
    const result = await validate('checkout');
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('broken.md');
    const status = await runCLI(['status', 'checkout', '--json'], { cwd: root });
    expect(JSON.parse(status.stdout).data.records).toEqual([{ filename: 'broken.md' }]);
  });
});

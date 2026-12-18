import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { bindRecord, createRecord, discardRecord, renameRecord } from '../../../src/core/record/workspace.js';
import { readRecordSemanticContext } from '../../../src/core/record/validator.js';
import { elementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../../helpers/model-fixture.js';
import { runCLI } from '../../helpers/run-cli.js';

describe('bound Record structure at Change validation', () => {
  let root: string;
  let change: string;
  const validate = (...args: string[]) => runCLI(['validate', ...args, '--json'], { cwd: root });
  const target = (parent: string) => writeChangeDelta(root, 'checkout', {
    'proposal.md': 'Reparent payment.',
    'elements/payment.md': elementUnit({ identity: 'payment', parent, title: 'Unconfirmed title' })
      .replace('entity:', 'operation: MODIFIED\nentity:'),
  });
  async function bind(filename: string, elements: { identity: string; parent?: string | null; removed?: true }[]) {
    const record = await createRecord(root, filename, {
      schemaVersion: 4, context: 'change', structure: { elements },
    }, await readRecordSemanticContext(root));
    await bindRecord(root, filename, 'checkout');
    return record.absolutePath;
  }
  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xr-bound-'));
    await writeProjectModel(root, minimalModel({ elements: [
      { identity: 'order' }, { identity: 'account' }, { identity: 'payment', parent: 'root' },
    ] }));
    change = await target('account');
  });
  afterEach(async () => { await fs.rm(root, { recursive: true, force: true }); });

  it('checks all bindings against the compiled target and leaves both inputs intact', async () => {
    expect((await validate('--change', 'checkout')).exitCode).toBe(0);
    await bind('first.md', [{ identity: 'root', parent: null }]);
    const record = await bind('payment.md', [{ identity: 'payment', parent: 'order' }]);
    const bytes = await fs.readFile(record);
    for (const args of [['--change', 'checkout'], ['--change', 'checkout', '--preview'], ['--changes']]) {
      const result = await validate(...args);
      expect(result.exitCode, result.stderr).toBe(1);
      expect(result.stdout).toContain('payment.md');
      expect(result.stdout).toMatch(/payment\.parent.*order.*account/);
      if (args.includes('--preview')) expect(JSON.parse(result.stdout).data).toMatchObject({ valid: false,
        checks: { target: 'ok', records: 'failed' }, preview: { complete: true, counts: { MODIFIED: 1 },
          objects: [expect.objectContaining({ entity: 'element', identity: 'payment', operation: 'MODIFIED' })],
        },
      });
    }
    expect(await fs.readFile(record)).toEqual(bytes);
    expect(await fs.readdir(change)).toEqual(['elements', 'proposal.md']);
    await target('order');
    expect(await validate('--change', 'checkout')).toMatchObject({ exitCode: 0, stderr: '' });
  });

  it('keeps structure diagnostics on both sides of unreadable files and broken routing', async () => {
    await bind('a.md', [{ identity: 'payment', parent: 'order' }]);
    const bad = await bind('b.md', [{ identity: 'root' }]);
    await bind('z.md', [{ identity: 'account', removed: true }]);
    await fs.writeFile(bad, 'not a routing header');
    await fs.mkdir(path.join(path.dirname(bad), 'c.md'));
    for (const args of [['--change', 'checkout'], ['--change', 'checkout', '--preview'], ['--changes']]) {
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
    const result = await validate('--change', 'checkout');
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
    const result = await validate('--change', 'checkout');
    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('broken.md');
    const status = await runCLI(['status', '--change', 'checkout', '--json'], { cwd: root });
    expect(JSON.parse(status.stdout).data.records).toEqual([{ filename: 'broken.md' }]);
  });
});

import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { runCLI } from '../helpers/run-cli.js';
import { elementUnit, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

describe('arch plan-remove command', () => {
  let root: string;
  let modelRoot: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-arch-plan-remove-'));
    modelRoot = path.join(root, '.xirang', 'model');
    await writeProjectModel(root, {
      elementKinds: [
        { identity: 'project', root: true, children: ['capability'] },
        { identity: 'capability', parents: ['project', 'capability'] },
      ],
      relationshipKinds: [{ identity: 'invokes' }],
      elements: [
        { identity: 'project.root', kind: 'project', parent: null, title: 'Root', definition: 'Root summary' },
        { identity: 'old.id', parent: 'project.root', title: 'Old', definition: 'Old summary' },
        { identity: 'child.id', parent: 'old.id', title: 'Child', definition: 'Child summary' },
        { identity: 'consumer.id', parent: 'project.root', title: 'Consumer', definition: 'Consumer summary' },
      ],
      relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }],
    });
  });

  afterEach(async () => fs.rm(root, { recursive: true, force: true }));

  /** A Change is active once its proposal exists. */
  async function writeActiveChange(name: string, files: Record<string, string>): Promise<string> {
    const directory = await writeChangeDelta(root, name, files);
    await fs.writeFile(path.join(directory, 'proposal.md'), '# Change\n');
    return directory;
  }

  it.each([false, true])('reports deterministic current Semantic Model dependencies and diagnostics without writing (warning=%s)', async warning => {
    if (warning) await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'elements/project.md'));
    const before = await fs.readFile(path.join(modelRoot, 'elements', 'old.id.md'), 'utf8');
    const byId = await runCLI(['arch', 'plan-remove', 'old.id', '--json'], { cwd: root });

    expect(byId.exitCode).toBe(0);
    if (warning) {
      expect(JSON.parse(byId.stdout).diagnostics[0]).toMatchObject({ code: 'UNIT_PARTITION_MISMATCH', scope: { file: path.posix.join('elements', 'project.md') } });
    } else expect(byId.stderr).toBe('');
    expect(JSON.stringify(JSON.parse(byId.stdout).data)).not.toContain('UNIT_PARTITION_MISMATCH');
    const idResult = JSON.parse(byId.stdout).data;
    expect(idResult.subject).toEqual({ identity: 'old.id', title: 'Old' });
    expect(idResult.analysis).toEqual({ mode: 'current-only' });
    expect(idResult.handled).toBeNull();
    expect(idResult.parent).toBe('project.root');
    expect(idResult.unresolved).toEqual({
      count: 2,
      relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }],
      references: [],
      descendants: ['child.id'],
    });
    expect(JSON.stringify(idResult)).not.toMatch(/element:|relationship:|\\u0000/);
    expect(await fs.readFile(path.join(modelRoot, 'elements', 'old.id.md'), 'utf8')).toBe(before);

    const text = await runCLI(['arch', 'plan-remove', 'old.id'], { cwd: root });
    const lines = text.stdout.split('\n');
    expect(lines[0]).toContain('old.id');
    expect(lines[0]).toContain('current-only');
    expect(lines).toContain('    consumer.id --invokes--> old.id');
    expect(lines).toContain('    child.id');
    expect(text.stdout).toMatch(/handled: not analysed/);
    expect(text.stdout).toContain('parent=project.root');
  });

  it('retains surviving locations after removal and only credits cleared references or removed sources', async () => {
    const link = '[old rule](element:retired)';
    const parent = 'project.root';
    const section = `### Section: Rules\n\nConsumers SHALL follow ${link}.\n\n#### Use\n\nApply ${link}.`;
    await writeProjectModel(root, { elements: [
      { identity: 'retired', parent, definition: `Self: ${link}` },
      { identity: 'gone', parent, definition: link },
      { identity: 'kept', parent, definition: link, sections: `## Contract\n\n${section}` },
    ] });
    const args = ['arch', 'plan-remove', 'retired'];
    const current = await runCLI([...args, '--json'], { cwd: root });
    expect(current.exitCode).toBe(0);
    const before = JSON.parse(current.stdout).data;
    const cleared = [
      { source: 'gone', at: { in: 'definition' } },
      { source: 'kept', at: { in: 'definition' } },
    ];
    const surviving = { source: 'kept', at: { in: 'section', title: 'Rules' } };
    expect(before.unresolved).toEqual({ count: 3, references: [...cleared, surviving], relationships: [], descendants: [] });

    const remove = (id: string) => `---\noperation: REMOVED\nentity: element-declaration\nidentity: ${id}\n---\n`;
    const updated = { identity: 'kept', parent, definition: '[replacement](element:project.root)' };
    const directory = await writeActiveChange('merge', {
      'elements/retired.md': remove('retired'), 'elements/gone.md': remove('gone'),
      'elements/kept.md': elementUnit(updated).replace(/^---/, '---\noperation: MODIFIED'),
    });
    args.push('--change', 'merge');
    const pending = await runCLI([...args, '--json'], { cwd: root });
    expect(pending.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(pending.stdout);
    expect(diagnostics).toMatchObject([{ code: 'ELEMENT_REFERENCE_UNKNOWN', scope: { kind: 'current' } }]);
    expect(data.handled).toMatchObject({ count: 2, references: cleared });
    expect(data.unresolved).toEqual({ count: 1, references: [surviving], relationships: [], descendants: [] });
    const text = await runCLI(args, { cwd: root });
    expect(text.stdout).toContain('kept (Section: Rules)');

    const redirected = elementUnit({ ...updated, sections: `## MODIFIED Sections\n\n${section.replaceAll('element:retired', 'element:project.root')}` });
    await fs.writeFile(path.join(directory, 'elements', 'kept.md'), redirected.replace(/^---/, '---\noperation: MODIFIED'));
    const resolved = await runCLI([...args, '--json'], { cwd: root });
    expect(resolved.exitCode).toBe(0);
    expect(JSON.parse(resolved.stdout).data).toMatchObject({ handled: before.unresolved, unresolved: { count: 0, relationships: [], descendants: [], references: [] } });
  });

  it.each(['ghost.id', 'root.id_2'])('rejects unknown stable identity or derived FQN %s', async identity => {
    const result = await runCLI(['arch', 'plan-remove', identity, '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data).toBeUndefined();
    expect(diagnostics).toMatchObject([{ code: 'ELEMENT_UNKNOWN', scope: { kind: 'element', ref: identity } }]);
    if (identity === 'root.id_2') expect(diagnostics[0].candidates).toEqual(['old.id']);
  });

  it.each(['nochange', 'archived'])('rejects non-active Change %s without a plan', async change => {
    await writeActiveChange('active', { '.delta-noop': '' });
    await writeActiveChange('archived', { '.delta-noop': '' });
    const changes = path.join(root, '.xirang', 'changes');
    await fs.mkdir(path.join(changes, 'archive'));
    await fs.rename(path.join(changes, 'archived'), path.join(changes, 'archive', 'archived'));
    const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', change, '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data).toBeUndefined();
    expect(diagnostics).toMatchObject([{
      code: 'CHANGE_UNKNOWN', scope: { kind: 'change', ref: change }, candidates: ['active'],
    }]);
  });

  it.each(['encoding', 'warning'])('keeps %s diagnostics when the subject is unknown', async kind => {
    const args = ['arch', 'plan-remove', 'ghost.id'];
    if (kind === 'encoding') {
      const directory = await writeActiveChange('damaged', {
        'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: project.root\ndefinition: New summary\n---\n',
      });
      await fs.writeFile(path.join(directory, 'proposal.md'), Buffer.from('one\ntwo\n\xff', 'latin1'));
      args.push('--change', 'damaged');
    } else {
      await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'elements/project.md'));
    }
    const code = kind === 'encoding' ? 'PLAN_ENCODING_INVALID' : 'UNIT_PARTITION_MISMATCH';
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    for (const result of [text, json]) {
      expect(result.exitCode).toBe(1);
      expect(result.stdout + result.stderr).toContain('Element not found: ghost.id');
      expect(result.stdout + result.stderr).toContain(code);
    }
    const { data, diagnostics } = JSON.parse(json.stdout);
    expect(data).toBeUndefined();
    expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'ELEMENT_UNKNOWN', scope: { kind: 'element', ref: 'ghost.id' } }));
    const issue = diagnostics.find((item: { code: string }) => item.code === code);
    if (kind === 'encoding') {
      expect(text.stderr).toContain('proposal.md:3');
      expect(text.stderr).not.toContain('/w==');
      expect(issue).toMatchObject({ scope: { kind: 'plan', file: 'proposal.md', line: 3 },
        repair: { agentPrompt: expect.any(String), templatePath: expect.stringContaining('proposal.md') } });
    } else expect(issue).not.toHaveProperty('repair');
  });

  it('labels current Semantic Model preflight failures even with a colliding Change path', async () => {
    const file = path.posix.join('elements', 'invalid.md');
    const source = '---\nentity: element-kind\nidentity: [broken\n---\n';
    await writeActiveChange('selected-change', { [file]: source });
    await fs.writeFile(path.join(modelRoot, file), source);
    const args = ['arch', 'plan-remove', 'old.id', '--change', 'selected-change'];
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
    expect(text.stderr).toContain('current:' + file + ':4');
    expect(text.stderr).not.toContain('selected-change');
    expect(JSON.parse(json.stdout).diagnostics[0]).toMatchObject({ scope: { kind: 'current', file, line: 4 } });
  });

  it('keeps location and repair even when the target cannot be constructed', async () => {
    const directory = await writeActiveChange('invalid-unit', { 'elements/new.id.md': '' });
    await fs.writeFile(path.join(directory, 'elements/new.id.md'), Buffer.from('---\ntitle: \xff\n---', 'latin1'));
    const args = ['arch', 'plan-remove', 'old.id', '--change', 'invalid-unit'];
    const text = await runCLI(args, { cwd: root });
    expect(text.exitCode).toBe(1);
    expect(text.stdout).toBe('');
    expect(text.stderr).toContain('delta:' + path.posix.join('elements', 'new.id.md') + ':2');
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect(json.exitCode).toBe(1);
    expect(JSON.parse(json.stdout)).not.toHaveProperty('data');
    expect(JSON.parse(json.stdout).diagnostics[0]).toMatchObject({ scope: { kind: 'delta', file: path.posix.join('elements', 'new.id.md'), line: 2 },
      repair: { templatePath: expect.stringContaining('delta.md') } });
  });

  it('marks partial materialization but retains dependencies computed from applied operations', async () => {
    await writeActiveChange('partially-applied', {
      [path.posix.join('elements', 'missing.md')]: elementUnit({ identity: 'missing.id', parent: 'old.id' })
        .replace(/^---/, '---\noperation: MODIFIED'),
      [path.posix.join('relationships', 'invokes.yaml')]: 'relationships:\n  - operation: REMOVED\n    source: consumer.id\n    kind: invokes\n    target: old.id\n',
    });
    const args = ['arch', 'plan-remove', 'old.id', '--change', 'partially-applied'];
    const json = await runCLI([...args, '--json'], { cwd: root });
    const text = await runCLI(args, { cwd: root });
    expect([json.exitCode, text.exitCode]).toEqual([1, 1]);
    const { data, diagnostics } = JSON.parse(json.stdout);
    expect(data.analysis).toMatchObject({ mode: 'against-change', change: 'partially-applied', complete: false,
      reason: expect.stringContaining('DELTA_MODIFIED_TARGET_MISSING') });
    expect(data.unresolved).toEqual({ count: 1, relationships: [], descendants: ['child.id'], references: [] });
    expect(data.handled).toMatchObject({ count: 1, relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }] });
    expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'DELTA_MODIFIED_TARGET_MISSING' }));
    expect(text.stdout.split('\n')[0]).toMatch(/complete:\s*false/);
    expect(text.stdout.split('\n')[0]).toContain(data.analysis.reason);
  });

  it('keeps an accurate dependency plan when only the Change proposal cannot be read', async () => {
    const directory = await writeActiveChange('bad-proposal', {
      [path.posix.join('relationships', 'invokes.yaml')]: 'relationships:\n  - operation: REMOVED\n    source: consumer.id\n    kind: invokes\n    target: old.id\n',
    });
    await fs.writeFile(path.join(directory, 'proposal.md'), Buffer.from([0xff]));
    const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'bad-proposal', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data.analysis.complete).not.toBe(false);
    expect(data.unresolved).toMatchObject({ count: 1, descendants: ['child.id'] });
    expect(data.handled).toMatchObject({ count: 1, relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }] });
    expect(diagnostics).toContainEqual(expect.objectContaining({ code: 'PLAN_ENCODING_INVALID' }));
  });

  it('uses the Contract-only target to classify added references', async () => {
    const sections = '## ADDED Sections\n\n### Section: Dependency\nConsumers SHALL follow [the rule](element:old.id).';
    await writeActiveChange('contract-only', {
      'elements/consumer.id.md': elementUnit({
        identity: 'consumer.id', parent: 'project.root', title: 'Consumer', definition: 'Consumer summary', sections,
      }),
    });
    const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'contract-only', '--json'], { cwd: root });
    expect(result.exitCode, result.stdout).toBe(0);
    expect(JSON.parse(result.stdout).data.unresolved).toEqual({
      count: 3,
      relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }],
      references: [{ source: 'consumer.id', at: { in: 'section', title: 'Dependency' } }],
      descendants: ['child.id'],
    });
  });

  it('keeps relationships and descendants unresolved when only their subject is removed', async () => {
    await writeActiveChange('remove-only', {
      'elements/old.id.md': '---\noperation: REMOVED\nentity: element-declaration\nidentity: old.id\n---\n',
    });
    const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'remove-only', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(result.stdout);
    expect(data.unresolved).toEqual({
      count: 2,
      relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }],
      references: [],
      descendants: ['child.id'],
    });
    expect(diagnostics.some((issue: { level: string }) => issue.level === 'error')).toBe(true);
  });

  it('reports compilation errors separately with a failing exit status in either encoding', async () => {
    await writeActiveChange('invalid-parent', {
      'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: ghost.id\ntitle: New\ndefinition: New summary\n---\n',
      [path.posix.join('relationships', 'invokes.yaml')]: 'relationships:\n  - operation: REMOVED\n    source: consumer.id\n    kind: invokes\n    target: old.id\n',
    });
    for (const json of [false, true]) {
      const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'invalid-parent', ...(json ? ['--json'] : [])], { cwd: root });
      expect(result.exitCode).toBe(1);
      if (json) {
        const { data } = JSON.parse(result.stdout);
        expect(data.subject.identity).toBe('old.id');
        expect(data.analysis.complete).not.toBe(false);
        expect(data.unresolved).toMatchObject({ count: 1, descendants: ['child.id'] });
        expect(data.handled).toMatchObject({ count: 1, relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }] });
      } else {
        expect(result.stdout.split('\n')[0]).toContain('old.id');
        expect(result.stdout).not.toMatch(/complete:\s*false/);
      }
      const message = json ? JSON.stringify(JSON.parse(result.stdout).diagnostics) : result.stderr;
      expect(message).toContain('ELEMENT_PARENT_UNKNOWN');
      expect(message).toContain('invalid-parent');
      expect(message).toContain('ghost.id');
    }

    // The unresolved parent must not mask the unknown identity while checking for a derived FQN.
    const unknown = await runCLI(['arch', 'plan-remove', 'missing.id', '--change', 'invalid-parent', '--json'], { cwd: root });
    expect(unknown.exitCode).toBe(1);
    const { data, diagnostics } = JSON.parse(unknown.stdout);
    expect(data).toBeUndefined();
    expect(diagnostics).toMatchObject([{ code: 'ELEMENT_PARENT_UNKNOWN' }, { code: 'ELEMENT_UNKNOWN' }]);
  });

  it.each([false, true])('classifies removed dependencies and separates real diagnostics (warning=%s)', async warning => {
    if (warning) await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'elements/project.md'));
    await writeActiveChange('replace-old', {
      'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: project.root\ntitle: New\ndefinition: New summary\n---\n',
      'relationships/invokes.yaml': 'relationships:\n  - operation: REMOVED\n    source: consumer.id\n    kind: invokes\n    target: old.id\n',
    });

    for (const jsonMode of [false, true]) {
      const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'replace-old', ...(jsonMode ? ['--json'] : [])], { cwd: root });
      expect(result.exitCode).toBe(0);
      if (jsonMode) {
        const json = JSON.parse(result.stdout).data;
        expect(json.analysis).toEqual({ mode: 'against-change', change: 'replace-old' });
        expect(json.handled).toEqual({
          count: 1, relationships: [{ source: 'consumer.id', kind: 'invokes', target: 'old.id' }], descendants: [], references: [],
        });
        expect(json.unresolved).toEqual({ count: 1, relationships: [], descendants: ['child.id'], references: [] });
        expect(json).not.toHaveProperty('requiredCount');
      } else {
        expect(result.stdout).toContain('unresolved: 1');
        expect(result.stdout).toContain('consumer.id --invokes--> old.id');
        expect(result.stdout).toContain('child.id');
      }
      expect(jsonMode ? JSON.stringify(JSON.parse(result.stdout).data) : result.stdout).not.toContain('UNIT_PARTITION_MISMATCH');
      if (warning) {
        const message = jsonMode ? JSON.stringify(JSON.parse(result.stdout).diagnostics) : result.stderr;
        expect(message).toContain('replace-old');
        expect(message).toContain(path.posix.join('elements', 'project.md'));
        expect(message).toContain('UNIT_PARTITION_MISMATCH');
      } else expect(result.stderr).toBe('');
    }
  });
});

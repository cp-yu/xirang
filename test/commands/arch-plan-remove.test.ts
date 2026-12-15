import { promises as fs } from 'node:fs';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { runCLI } from '../helpers/run-cli.js';
import { writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

describe('arch plan-remove command', () => {
  const root = path.join(process.cwd(), 'test-arch-plan-remove-tmp');
  const modelRoot = path.join(root, '.xirang', 'model');

  beforeEach(async () => {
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

  it.each([false, true])('reports deterministic formal dependencies and diagnostics without writing (warning=%s)', async warning => {
    if (warning) await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'views/project.md'));
    const before = await fs.readFile(path.join(modelRoot, 'elements', 'old.id.md'), 'utf8');
    const byId = await runCLI(['arch', 'plan-remove', 'old.id', '--json'], { cwd: root });

    expect(byId.exitCode).toBe(0);
    if (warning) {
      expect(JSON.parse(byId.stdout).diagnostics[0]).toMatchObject({ code: 'ENTITY_PARTITION_MISMATCH', path: 'views/project.md' });
    } else expect(byId.stderr).toBe('');
    expect(JSON.stringify(JSON.parse(byId.stdout).data)).not.toContain('ENTITY_PARTITION_MISMATCH');
    const idResult = JSON.parse(byId.stdout).data;
    expect(idResult.subject).toEqual({ id: 'old.id', title: 'Old' });
    expect(idResult.subject).not.toHaveProperty('fqn');
    expect(idResult.unresolved).toEqual([
      { type: 'descendant', identity: 'element:child.id', detail: 'child.id remains contained by old.id' },
      { type: 'relationship', identity: 'relationship:consumer.id|invokes|old.id', detail: 'consumer.id -[invokes]-> old.id' },
    ]);
    expect(idResult.unresolved.map((item: { type: string }) => item.type))
      .not.toEqual(expect.arrayContaining(['spec-binding', 'reference']));
    expect(idResult.requiredCount).toBe(idResult.unresolved.length);
    expect(await fs.readFile(path.join(modelRoot, 'elements', 'old.id.md'), 'utf8')).toBe(before);
  });

  it('returns nonzero for an unknown identity', async () => {
    const result = await runCLI(['arch', 'plan-remove', 'ghost.id', '--json'], { cwd: root });

    expect(result.exitCode).toBe(1);
    expect(result.stdout).toContain('Element not found: ghost.id');
  });

  it.each(['encoding', 'warning'])('keeps %s diagnostics when the subject is unknown', async kind => {
    const args = ['arch', 'plan-remove', 'ghost.id'];
    if (kind === 'encoding') {
      const directory = await writeChangeDelta(root, 'damaged', {
        'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: project.root\ndefinition: New summary\n---\n',
      });
      await fs.writeFile(path.join(directory, 'proposal.md'), Buffer.from('one\ntwo\n\xff', 'latin1'));
      args.push('--change', 'damaged');
    } else {
      await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'views/project.md'));
    }
    const code = kind === 'encoding' ? 'INVALID_PLAN_ENCODING' : 'ENTITY_PARTITION_MISMATCH';
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    for (const result of [text, json]) {
      expect(result.exitCode).toBe(1);
      expect(result.stdout + result.stderr).toContain('Element not found: ghost.id');
      expect(result.stdout + result.stderr).toContain(code);
    }
    const output = JSON.parse(json.stdout).diagnostics;
    expect(output).toContainEqual(expect.objectContaining({ code: 'COMMAND_ERROR', message: 'Element not found: ghost.id' }));
    const issue = output.find(item => item.code === code);
    if (kind === 'encoding') {
      expect(text.stderr).toContain('proposal.md:3');
      expect(text.stderr).not.toContain('/w==');
      expect(issue).toMatchObject({ source: 'plan', path: 'proposal.md', line: 3,
        repair: { agentPrompt: expect.any(String), templatePath: expect.stringContaining('proposal.md') } });
    } else expect(issue).not.toHaveProperty('repair');
  });

  it('labels Formal preflight failures even with a colliding Change path', async () => {
    const file = 'elements/invalid.md';
    const source = '---\nentity: authored-view\nidentity: [broken\n---\n';
    await writeChangeDelta(root, 'selected-change', { [file]: source });
    await fs.writeFile(path.join(modelRoot, file), source);
    const args = ['arch', 'plan-remove', 'old.id', '--change', 'selected-change'];
    const text = await runCLI(args, { cwd: root });
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
    expect(text.stderr).toContain('formal:' + file + ':4');
    expect(text.stderr).not.toContain('selected-change');
    expect(JSON.parse(json.stdout).diagnostics[0]).toMatchObject({ source: 'formal', path: file, line: 4 });
  });

  it('keeps location and repair even when the target cannot be constructed', async () => {
    const directory = await writeChangeDelta(root, 'invalid-unit', { 'elements/new.id.md': '' });
    await fs.writeFile(path.join(directory, 'elements/new.id.md'), Buffer.from('---\ntitle: \xff\n---', 'latin1'));
    const args = ['arch', 'plan-remove', 'old.id', '--change', 'invalid-unit'];
    const text = await runCLI(args, { cwd: root });
    expect(text.stderr).toContain('delta:elements/new.id.md:2');
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect(json.exitCode).toBe(1);
    expect(JSON.parse(json.stdout).diagnostics[0]).toMatchObject({ source: 'delta', path: 'elements/new.id.md', line: 2,
      repair: { templatePath: expect.stringContaining('delta.md') } });
  });

  it('reports compilation errors separately with a failing exit status in either encoding', async () => {
    await writeChangeDelta(root, 'invalid-parent', {
      'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: ghost.id\ntitle: New\ndefinition: New summary\n---\n',
    });
    for (const json of [false, true]) {
      const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'invalid-parent', ...(json ? ['--json'] : [])], { cwd: root });
      expect(result.exitCode).toBe(1);
      if (json) expect(JSON.parse(result.stdout).data.subject.id).toBe('old.id');
      else expect(result.stdout).toContain('Removal plan: old.id');
      const message = json ? JSON.stringify(JSON.parse(result.stdout).diagnostics) : result.stderr;
      expect(message).toContain('MISSING_PARENT');
      expect(message).toContain('invalid-parent');
      expect(message).toContain('ghost.id');
    }
  });

  it.each([false, true])('classifies removed dependencies and separates real diagnostics (warning=%s)', async warning => {
    if (warning) await fs.rename(path.join(modelRoot, 'metamodel/project.md'), path.join(modelRoot, 'views/project.md'));
    await writeChangeDelta(root, 'replace-old', {
      'elements/new.id.md': '---\noperation: ADDED\nentity: element-declaration\nidentity: new.id\nkind: capability\nparent: project.root\ntitle: New\ndefinition: New summary\n---\n',
      'relationships/invokes.yaml': 'relationships:\n  - operation: REMOVED\n    source: consumer.id\n    kind: invokes\n    target: old.id\n',
    });

    for (const jsonMode of [false, true]) {
      const result = await runCLI(['arch', 'plan-remove', 'old.id', '--change', 'replace-old', ...(jsonMode ? ['--json'] : [])], { cwd: root });
      expect(result.exitCode).toBe(0);
      if (jsonMode) {
        const json = JSON.parse(result.stdout).data;
        expect(json.handled).toEqual([
          expect.objectContaining({ type: 'relationship', identity: 'relationship:consumer.id|invokes|old.id' }),
        ]);
        expect(json.unresolved).toEqual([
          expect.objectContaining({ type: 'descendant', identity: 'element:child.id' }),
        ]);
        expect(json.requiredCount).toBe(1);
      } else {
        expect(result.stdout).toContain('Required before target can validate: 1');
        expect(result.stdout).toContain('relationship:consumer.id|invokes|old.id');
        expect(result.stdout).toContain('element:child.id');
      }
      expect(jsonMode ? JSON.stringify(JSON.parse(result.stdout).data) : result.stdout).not.toContain('ENTITY_PARTITION_MISMATCH');
      if (warning) {
        const message = jsonMode ? JSON.stringify(JSON.parse(result.stdout).diagnostics) : result.stderr;
        expect(message).toContain('replace-old');
        expect(message).toContain('views/project.md');
        expect(message).toContain('ENTITY_PARTITION_MISMATCH');
      } else expect(result.stderr).toBe('');
    }
  });
});

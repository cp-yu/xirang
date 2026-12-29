import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'path';
import { runCLI } from '../helpers/run-cli.js';
import { parse as parseYaml } from 'yaml';
import { deltaElementUnit, minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

describe('top-level show command', () => {
  let testDir: string;
  let changesDir: string;

  beforeEach(async () => {
    testDir = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-show-')));
    changesDir = path.join(testDir, '.xirang', 'changes');
    await fs.mkdir(changesDir, { recursive: true });
    await writeProjectModel(testDir, minimalModel());

    const changeContent = `# Change: Demo\n\n## Why\nBecause reasons.\n\n## What Changes\nAdd authentication capability.\n`;
    const changeDir = await writeChangeDelta(testDir, 'demo', {
      'elements/auth.md': deltaElementUnit({ identity: 'auth', definition: 'Authentication capability.' }, 'ADDED'),
    });
    await fs.writeFile(path.join(changeDir, 'proposal.md'), changeContent, 'utf-8');
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('prints hint and non-zero exit when no args and non-interactive', async () => {
    const result = await runCLI(['show'], {
      cwd: testDir,
      env: { XIRANG_INTERACTIVE: '0' },
    });
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr).toContain('No Change was specified.');
    expect(result.stderr).toContain('xirang show <change>');
    expect(result.stderr).not.toContain('xirang change show');
  });

  it.each(['proposal.md', 'design.md', 'tasks.md'])('rejects a partial review when reading %s fails', async file => {
    const target = path.join(changesDir, 'demo', file);
    await fs.writeFile(target, 'existing');
    const read = fs.readFile;
    const spy = vi.spyOn(fs, 'readFile').mockImplementation(async (name, options) => {
      if (String(name) === target) throw Object.assign(new Error('permission denied'), { code: 'EACCES' });
      return read(name, options);
    });
    try {
      const result = await runCLI(['show', 'demo', '--editor', '--json'], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 1, stderr: '' });
      const issues = JSON.parse(result.stdout).diagnostics;
      expect(issues).toMatchObject([{ level: 'error', scope: { kind: 'plan', file }, message: expect.stringContaining('permission denied') }]);
      expect(issues[0]).not.toHaveProperty('repair');
    } finally {
      spy.mockRestore();
    }
  });

  it.each(['proposal.md', 'design.md', 'tasks.md'])('reports damaged %s instead of a partial review', async file => {
    await fs.writeFile(path.join(changesDir, 'demo', file), Buffer.from('first\r\nbad\xff\nprivate', 'latin1'));
    const result = await runCLI(['show', 'demo', '--editor', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const repair = { agentPrompt: expect.any(String), templatePath: expect.stringContaining(file) };
    expect(JSON.parse(result.stdout).diagnostics).toMatchObject([{ scope: { kind: 'plan', file, line: 2 }, repair }]);
    if (file === 'proposal.md') {
      const plain = await runCLI(['show', 'demo'], { cwd: testDir });
      expect(plain).toMatchObject({ exitCode: 1, stdout: '' });
      expect(plain.stderr).toContain('plan:proposal.md:2');
      expect(plain.stderr).toContain(JSON.parse(result.stdout).diagnostics[0].repair.templatePath);
      const summary = await runCLI(['show', 'demo', '--json'], { cwd: testDir });
      expect(JSON.parse(summary.stdout).diagnostics).toMatchObject([{ scope: { kind: 'plan', file, line: 2 }, repair }]);
    }
  });

  it.each([
    ['show', 'demo'], ['check', 'demo'],
  ])('preserves damaged proposal diagnostics through %s %s in both formats', async (...args) => {
    await fs.writeFile(path.join(changesDir, 'demo', 'proposal.md'), Buffer.from('one\ntwo\n\xff\n', 'latin1'));
    const text = await runCLI(args, { cwd: testDir });
    expect(text.stderr).toContain('plan:proposal.md:3');
    expect(text.stderr).not.toContain('/w==');
    expect(text.stderr).toContain('Template:');
    const json = await runCLI([...args.filter(arg => arg !== '--long'), '--json'], { cwd: testDir });
    const issue = JSON.parse(json.stdout).diagnostics[0];
    expect(issue).toMatchObject({ code: 'PLAN_ENCODING_INVALID', scope: { file: 'proposal.md', line: 3 }, repair: {
      agentPrompt: expect.any(String), templatePath: expect.stringContaining('proposal.md'),
    } });
  });

  it('projects complete source-file model text and existing plan files for review', async () => {
    await writeProjectModel(testDir, minimalModel({
      relationshipKinds: [{ identity: 'invokes', definition: 'May call the target.' }],
      elements: [{ identity: 'old', parent: 'root' }, { identity: 'unchanged' }],
      relationships: [{ source: 'root', kind: 'invokes', target: 'unchanged' }],
    }));
    const changeDir = await writeChangeDelta(testDir, 'review', {
      'elements/auth.md': deltaElementUnit({ identity: 'auth', definition: 'Authentication capability.' }, 'ADDED'),
      'elements/old.md': '---\noperation: REMOVED\nidentity: old\n---\n',
      'relationships/custom-file.yaml': [
        'identity: invokes', 'operation: MODIFIED', 'definition: Requests work from the target.', 'relationships:',
        '  - operation: ADDED', '    source: root', '    target: auth',
        '  - operation: ADDED', '    source: auth', '    target: root', '',
      ].join('\n'),
    });
    await fs.writeFile(path.join(changeDir, 'proposal.md'), '# Change: Review\n');
    await fs.writeFile(path.join(changeDir, 'design.md'), 'Decision text.\n');

    const result = await runCLI(['show', 'review', '--editor', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(0);
    const json = JSON.parse(result.stdout).data;
    expect(json).toMatchObject({ change: 'review', valid: true });
    expect(json.sources).toEqual(expect.arrayContaining([
      expect.objectContaining({ path: 'elements/auth.md', before: '', after: expect.stringContaining('identity: auth'), entries: expect.arrayContaining([
        expect.objectContaining({ identity: 'auth', operation: 'ADDED' }),
      ]) }),
      expect.objectContaining({ path: 'elements/old.md', before: expect.stringContaining('identity: old'), after: '', entries: expect.arrayContaining([
        expect.objectContaining({ identity: 'old', operation: 'REMOVED' }),
      ]) }),
    ]));
    const relationships = json.sources.find((source: { path: string }) => source.path === 'relationships/custom-file.yaml');
    expect(relationships.entries).toEqual(expect.arrayContaining([
      { entity: 'relationship-kind', identity: 'invokes', operation: 'MODIFIED' },
      { entity: 'relationship', operation: 'ADDED', source: 'root', kind: 'invokes', target: 'auth' },
      { entity: 'relationship', operation: 'ADDED', source: 'auth', kind: 'invokes', target: 'root' },
    ]));
    expect(relationships.entries).toHaveLength(3);
    expect(parseYaml(relationships.before)).toEqual({ identity: 'invokes', definition: 'May call the target.',
      relationships: [{ source: 'root', target: 'unchanged' }] });
    expect(parseYaml(relationships.after)).toEqual({ identity: 'invokes', definition: 'Requests work from the target.',
      relationships: [{ source: 'auth', target: 'root' }, { source: 'root', target: 'auth' }, { source: 'root', target: 'unchanged' }] });
    expect(relationships.entries[0]).not.toHaveProperty('after');
    expect(json.plans).toEqual([
      { path: 'proposal.md', content: '# Change: Review\n' },
      { path: 'design.md', content: 'Decision text.\n' },
    ]);
  });

  it.each([false, true])('projects an empty container or an absent Kind when removing its last Relationship (remove declaration: %s)', async removeDeclaration => {
    await writeProjectModel(testDir, minimalModel({
      elements: [{ identity: 'item' }],
      relationshipKinds: [{ identity: 'uses', definition: 'Uses the target.' }],
      relationships: [{ source: 'root', kind: 'uses', target: 'item' }],
    }));
    await writeChangeDelta(testDir, 'remove-relationship', {
      'relationships/custom.yaml': ['identity: uses', ...(removeDeclaration ? ['operation: REMOVED'] : []),
        'relationships:', '  - source: root', '    target: item', '    operation: REMOVED', ''].join('\n'),
    });
    const result = await runCLI(['show', 'remove-relationship', '--editor', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    const [source] = JSON.parse(result.stdout).data.sources;
    expect(source.path).toBe('relationships/custom.yaml');
    expect(parseYaml(source.before)).toEqual({ identity: 'uses', definition: 'Uses the target.',
      relationships: [{ source: 'root', target: 'item' }] });
    expect(source.entries).toHaveLength(removeDeclaration ? 2 : 1);
    expect(source.entries).toContainEqual({ entity: 'relationship', operation: 'REMOVED', source: 'root', kind: 'uses', target: 'item' });
    if (removeDeclaration) {
      expect(source.entries).toContainEqual({ entity: 'relationship-kind', identity: 'uses', operation: 'REMOVED' });
      expect(source.after).toBe('');
    } else {
      expect(parseYaml(source.after)).toEqual({ identity: 'uses', definition: 'Uses the target.', relationships: [] });
    }
  });

  it('keeps unchanged Sections in one complete source-level projection', async () => {
    await writeProjectModel(testDir, minimalModel({ elements: [{ identity: 'item', sections:
      '## Contract\n\n### Section: Edited\n\nItem SHALL keep old text.\n\n### Section: Context\n\nItem SHALL keep context.' }] }));
    const directory = await writeChangeDelta(testDir, 'complete', {
      'elements/custom.md': '---\nidentity: item\nparent: root\ndefinition: Updated definition.\noperation: MODIFIED\n---\n\n## MODIFIED Sections\n\n### Section: Edited\n\nItem SHALL use new text.\n',
    });
    await fs.writeFile(path.join(directory, 'proposal.md'), '# Change: Complete\n');
    const result = await runCLI(['show', 'complete', '--editor', '--json'], { cwd: testDir });
    const sources = JSON.parse(result.stdout).data.sources;
    expect(sources).toHaveLength(1);
    expect(sources[0].entries).toHaveLength(2);
    expect(sources[0].after.match(/identity: item/g)).toHaveLength(1);
    expect(sources[0].after).toContain('Item SHALL use new text.');
    expect(sources[0].before).toContain('Item SHALL keep old text.');
    expect(sources[0].before).toContain('Item SHALL keep context.');
    expect(sources[0].after).toContain('Item SHALL keep context.');
  });

  it('keeps navigation placeholders editable without reporting a sibling Declaration operation', async () => {
    const navigation = '---\nidentity: root\n---\n';
    const owner = '---\noperation: MODIFIED\nidentity: root\ndefinition: Updated Root.\n---\n';
    await writeChangeDelta(testDir, 'source-ownership', {
      'proposal.md': '# Change: Source ownership\n',
      'elements/navigation.md': navigation,
      'elements/owner.md': owner,
    });

    const result = await runCLI(['show', 'source-ownership', '--editor', '--json'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 0, stderr: '' });
    expect(JSON.parse(result.stdout).data.sources).toEqual([
      { path: 'elements/navigation.md', entries: [], before: expect.stringContaining('identity: root'), after: expect.stringContaining('Updated Root.') },
      { path: 'elements/owner.md', entries: [{ entity: 'element-declaration', identity: 'root', operation: 'MODIFIED' }],
        before: expect.stringContaining('identity: root'), after: expect.stringContaining('Updated Root.') },
    ]);
  });

  it('does not expose partial model content for invalid review projections', async () => {
    const changeDir = await writeChangeDelta(testDir, 'invalid-review', {
      'elements/ghost.md': '---\noperation: REMOVED\nidentity: ghost\n---\n',
    });
    await fs.writeFile(path.join(changeDir, 'proposal.md'), '## Why\nInvalid.\n');
    const result = await runCLI(['show', 'invalid-review', '--editor', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    expect(JSON.parse(result.stdout).diagnostics.length).toBeGreaterThan(0);
  });

  it('reports the same object index as model show-diff and includes the original proposal in both formats', async () => {
    const json = await runCLI(['show', 'demo', '--json'], { cwd: testDir });
    const summary = await runCLI(['model', 'show-diff', '--change', 'demo', '--summary', '--json'], { cwd: testDir });
    const text = await runCLI(['show', 'demo'], { cwd: testDir });
    const proposal = await fs.readFile(path.join(changesDir, 'demo', 'proposal.md'), 'utf8');
    expect([json.exitCode, summary.exitCode, text.exitCode]).toEqual([0, 0, 0]);
    const data = JSON.parse(json.stdout).data;
    expect(data).toEqual({
      change: 'demo', title: 'Demo', valid: true, proposal,
      counts: JSON.parse(summary.stdout).data.counts,
      objects: JSON.parse(summary.stdout).data.objects,
    });
    const [overview, raw] = text.stdout.split('--- proposal.md ---\n');
    expect(overview.split('\n')[0]).toMatch(/demo.*Demo.*valid/);
    expect(overview).toContain('+ element auth');
    expect(raw).toBe(proposal);
  });

  it('shows a scaffolded Change without mistaking its name for a proposal title', async () => {
    await fs.rm(path.join(changesDir, 'demo', 'proposal.md'));
    const structured = await runCLI(['show', 'demo', '--json'], { cwd: testDir });
    const text = await runCLI(['show', 'demo'], { cwd: testDir });
    expect([structured.exitCode, text.exitCode]).toEqual([0, 0]);
    expect(JSON.parse(structured.stdout).data).toMatchObject({ change: 'demo', title: 'demo', valid: true, proposal: null });
    expect(text.stdout.split('\n')[0].match(/demo/g)).toHaveLength(1);
    expect(text.stdout.split('--- proposal.md ---\n')[1]).not.toBe('');
  });

  it('rejects an editor projection without JSON instead of showing the proposal', async () => {
    const result = await runCLI(['show', 'demo', '--editor'], { cwd: testDir });
    expect(result).toMatchObject({ exitCode: 1, stdout: '' });
    expect(result.stderr).toContain('ARGUMENT_INVALID');
    expect(result.stderr).toContain('--json');
  });

  it('rejects the retired --review option', async () => {
    const result = await runCLI(['show', 'demo', '--review', '--json'], { cwd: testDir });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
  });

  it('includes parser warnings without hiding a usable index or editor projection', async () => {
    const source = path.join(changesDir, 'demo', 'elements', 'auth.md');
    const content = await fs.readFile(source, 'utf8');
    await fs.writeFile(source, content.replace('definition: ', 'definition: !vendor '));
    for (const options of [[], ['--editor']]) {
      const result = await runCLI(['show', 'demo', '--json', ...options], { cwd: testDir });
      expect(result).toMatchObject({ exitCode: 0, stderr: '' });
      expect(JSON.parse(result.stdout)).toMatchObject({ success: true, data: { valid: true,
        [options.length ? 'sources' : 'objects']: expect.any(Array),
      }, diagnostics: [expect.objectContaining({ level: 'warning', code: 'TAG_RESOLVE_FAILED' })] });
    }
  });

  it('returns invalid compiler diagnostics through top-level show JSON', async () => {
    await writeChangeDelta(testDir, 'invalid', {
      'elements/ghost.md': '---\noperation: REMOVED\nidentity: ghost\n---\n',
    });
    await fs.writeFile(path.join(changesDir, 'invalid', 'proposal.md'), '## Why\nInvalid compiler fixture.\n');

    const result = await runCLI(['show', 'invalid', '--json'], { cwd: testDir });

    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).data).toBeUndefined();
    expect(JSON.parse(result.stdout).diagnostics).toContainEqual(expect.objectContaining({ code: 'DELTA_REMOVED_TARGET_MISSING' }));
  });

  it('ignores legacy proposal and change-local specs as semantic sources', async () => {
    const changeDir = await writeChangeDelta(testDir, 'legacy-noise', {
      'elements/session.md': deltaElementUnit({ identity: 'session', definition: 'Session capability.' }, 'ADDED'),
    });
    await fs.writeFile(path.join(changeDir, 'proposal.md'), [
      '## Why',
      'Verify legacy text is non-normative.',
      '',
      '## ADDED Sections',
      '### Section: Proposal-only legacy behavior',
    ].join('\n'));
    const legacySpec = path.join(changeDir, 'specs', 'legacy', 'spec.md');
    await fs.mkdir(path.dirname(legacySpec), { recursive: true });
    await fs.writeFile(legacySpec, '## ADDED Sections\n\n### Section: Spec-only legacy behavior\n');

    const shown = await runCLI(['show', 'legacy-noise', '--json'], { cwd: testDir });
    expect(shown.exitCode).toBe(0);
    expect(JSON.parse(shown.stdout).data).toMatchObject({
      counts: { objects: 1, ADDED: 1, MODIFIED: 0, REMOVED: 0, parentChanges: 1 },
      objects: [expect.objectContaining({ entity: 'element', identity: 'session', operation: 'ADDED' })],
    });
  });

  it('does not register the removed change command group', async () => {
    const result = await runCLI(['change', 'list'], { cwd: testDir });

    expect(result.exitCode).not.toBe(0);
    expect(`${result.stdout}\n${result.stderr}`).toContain("Unknown command `change`.");
  });

  it('prints nearest matches when not found', async () => {
    const result = await runCLI(['show', 'unknown-item'], { cwd: testDir });
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr).toContain("Unknown active Change `unknown-item`.");
    expect(result.stderr).toContain('Did you mean:');
  });
});

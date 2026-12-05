import { spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { elementKindUnit, elementUnit, minimalModel, writeChangeDelta, writeModel, writeProjectModel } from '../helpers/model-fixture.js';

const cli = path.resolve('bin/xirang.js');
const roots: string[] = [];
afterEach(async () => { while (roots.length) await fs.rm(roots.pop()!, { recursive: true, force: true }); });
async function workspace() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-record-flow-'));
  roots.push(root);
  return root;
}
function run(root: string, args: string[], status = 0): any {
  const result = spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1', XIRANG_INTERACTIVE: '0' } });
  expect(result.status, result.stderr || result.stdout).toBe(status);
  if (status !== 0) {
    expect(result.stdout).toBe('');
    return JSON.parse(result.stderr);
  }
  expect(result.stderr).toBe('');
  if (!args.includes('--json')) return result.stdout;
  return result.stdout ? JSON.parse(result.stdout) : undefined;
}
async function input(root: string, name: string, data: unknown) {
  const file = path.join(root, name);
  await fs.writeFile(file, JSON.stringify(data));
  return file;
}

function setupFresh(root: string) {
  const result = spawnSync(process.execPath, [cli, 'setup', '--tools', 'none'], {
    cwd: root, encoding: 'utf8', env: { ...process.env, XDG_CONFIG_HOME: path.join(root, 'config-home'), XIRANG_INTERACTIVE: '0' },
  });
  expect(result.status, result.stderr).toBe(0);
}

async function expectGitCheckoutWithoutEmptyPartitions(root: string) {
  const git = (args: string[], cwd = root) => {
    const result = spawnSync('git', args, { cwd, encoding: 'utf8' });
    expect(result.status, result.stderr).toBe(0);
  };
  git(['init']);
  git(['add', '--', path.join('.xirang', 'model'), path.join('.xirang', 'config.yaml')]);
  git(['-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'First Formal model']);
  const checkout = path.join(await workspace(), 'clone');
  git(['clone', root, checkout]);
  run(checkout, ['arch', 'validate', '--json']);
  for (const partition of ['relationships', 'views']) {
    await expect(fs.lstat(path.join(checkout, '.xirang', 'model', partition))).rejects.toMatchObject({ code: 'ENOENT' });
  }
  run(checkout, ['candidate', 'init', '--from', 'current', '--json']);
}

describe('built Record CLI workflow', () => {
  it('requires setup before initial Change, Candidate and Record operations without leaving writes', async () => {
    const root = await workspace();
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Confirm the project scope.' },
    ] });
    const managed = path.join(root, '.xirang');
    async function expectRejected() {
      expect(run(root, ['arch', 'search', 'unmatched', '--json'], 1).message).toContain('MISSING_WORKSPACE');
      expect(run(root, ['record', 'create', 'intent.md', '--from', payload, '--json'], 1).code).toBe('SEMANTIC_MODEL_MISSING');
      for (const from of ['clean', 'current']) {
        expect(run(root, ['candidate', 'init', '--from', from, '--json'], 1).message).toMatch(/xirang setup/);
      }
      const created = spawnSync(process.execPath, [cli, 'new', 'change', 'first-model'], { cwd: root, encoding: 'utf8' });
      expect(created.status).toBe(1);
      expect(created.stderr).toMatch(/xirang setup/);
    }
    await expectRejected();
    await expect(fs.lstat(managed)).rejects.toMatchObject({ code: 'ENOENT' });
    await fs.mkdir(managed);
    await expectRejected();
    expect(await fs.readdir(managed)).toEqual([]);

    const model = path.join(managed, 'model');
    await fs.mkdir(model);
    await expectRejected();
    await fs.writeFile(path.join(model, '.gitkeep'), '');
    await expectRejected();
    await writeModel(model, minimalModel());
    await expectRejected();
    expect(await fs.readdir(managed)).toEqual(['model']);
    await fs.rm(model, { recursive: true });

    setupFresh(root);
    run(root, ['record', 'create', 'intent.md', '--from', payload, '--json']);
    run(root, ['candidate', 'init', '--from', 'clean', '--json']);
    run(root, ['new', 'change', 'first-model']);
    await expect(fs.lstat(path.join(managed, 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('checks setup before Candidate recovery, coverage writes, or semantic completions', async () => {
    const root = await workspace();
    setupFresh(root);
    const managed = path.join(root, '.xirang');
    await writeProjectModel(root, minimalModel({ elements: [{
      identity: 'scoped', definition: 'Keep the confirmed scope.',
      sections: '## Specification\n\n### Section: Confirmed scope\nThe project SHALL retain its scope.',
    }] }));
    const file = 'build-scope.md';
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Keep the confirmed scope.' },
    ] });
    run(root, ['record', 'create', file, '--from', payload, '--json']);
    run(root, ['candidate', 'init', '--from', 'current']);
    const candidate = path.join(managed, 'candidate');
    await fs.copyFile(path.join(managed, 'records', file), path.join(candidate, 'record-source.md'));
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'scope', result: 'covered', details: [
      { detail: 'scope', location: { element: 'scoped' }, quote: 'Keep the confirmed scope.' },
    ] }] });
    const args = ['record', 'coverage', file, '--candidate', '--from', coverage, '--json'];
    run(root, args);
    expect(run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    const receipt = path.join(candidate, 'record-coverage.json');
    const before = await fs.readFile(receipt);
    const config = path.join(managed, 'config.yaml');
    await fs.rename(config, path.join(root, 'saved-config.yaml'));
    const pending = path.join(managed, '.candidate-promotion-interrupted');
    await fs.mkdir(pending);
    const pendingFile = path.join(pending, 'preserve.txt');
    await fs.writeFile(pendingFile, 'unchanged');

    const { message } = run(root, args, 1);
    expect(message).toContain('MISSING_WORKSPACE');
    expect(await fs.readFile(receipt)).toEqual(before);
    expect(run(root, ['__complete', 'contracts'])).toBe('');
    for (const command of [['init', '--from', 'clean'], ['promote', '--digest', '0'.repeat(64)], ['status']]) {
      expect(run(root, ['candidate', ...command, '--json'], 1).message).toContain('MISSING_WORKSPACE');
      expect(await fs.readFile(pendingFile, 'utf8')).toBe('unchanged');
    }
    expect(run(root, ['candidate', 'validate', '--json'], 1).diagnostics).toMatchObject([{ code: 'MISSING_WORKSPACE' }]);

    await fs.rename(path.join(root, 'saved-config.yaml'), config);
    expect(run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    const completion = () => spawnSync(process.execPath, [cli, '__complete', 'contracts'], { cwd: root, encoding: 'utf8' });
    const invalid = path.join(managed, 'model', 'elements', 'unreadable.md');
    await fs.writeFile(invalid, Buffer.from([0xff]));
    expect(completion()).toMatchObject({ status: 1, stdout: '', stderr: '' });
    await fs.unlink(invalid);
    if (process.platform !== 'win32') {
      const outside = path.join(root, 'outside');
      await fs.mkdir(outside);
      await fs.symlink(outside, invalid);
      expect(completion()).toMatchObject({ status: 1, stdout: '', stderr: '' });
      await fs.unlink(invalid);
      const views = path.join(managed, 'model', 'views');
      await fs.rename(views, path.join(root, 'original-views'));
      await fs.symlink(outside, views);
      expect(completion()).toMatchObject({ status: 1, stdout: '', stderr: '' });
      await fs.unlink(views);
      await fs.rename(path.join(root, 'original-views'), views);
    }
    expect(run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    expect(run(root, ['candidate', 'promote', '--digest', '0'.repeat(64), '--json'], 1).message).toContain('digest mismatch');
    await expect(fs.lstat(pending)).rejects.toMatchObject({ code: 'ENOENT' });
  }, 25_000);

  it('does not use a damaged Formal as a first Change or Candidate baseline or a Record context', async () => {
    const root = await workspace();
    setupFresh(root);
    const formal = path.join(root, '.xirang/model');
    const candidate = path.join(root, '.xirang/candidate');
    const name = 'initial';
    const file = 'scope.md';
    const text = 'Own the project definition.';
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: text },
    ] });
    run(root, ['record', 'create', file, '--from', payload, '--json']);
    run(root, ['new', 'change', name]);
    run(root, ['record', 'bind', file, '--change', name, '--json']);
    const added = (unit: string) => `---\noperation: ADDED\n${unit.slice(4)}`;
    await writeChangeDelta(root, name, {
      'metamodel/product.md': added(elementKindUnit({ identity: 'product', root: true })),
      'elements/owner.md': added(elementUnit({ identity: 'owner', kind: 'product', parent: null, definition: text })),
    });
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'scope', result: 'covered', details: [
      { detail: 'Project definition', location: { element: 'owner' }, quote: text },
    ] }] });
    run(root, ['record', 'coverage', file, '--change', name, '--from', coverage, '--json']);
    run(root, ['candidate', 'init', '--from', 'clean', '--json']);
    await writeModel(candidate, minimalModel());
    const { reviewDigest } = run(root, ['candidate', 'validate', '--json']);
    await writeModel(formal, minimalModel());
    const unit = path.join(formal, 'elements', 'root.md');
    const good = await fs.readFile(unit, 'utf8');
    const malformed = Buffer.from(good.replace(/^(definition: ).+$/m, '$1invalid UTF byte @'), 'utf8');
    malformed[malformed.indexOf('@')] = 0xff;
    const before = await fs.readFile(path.join(root, '.xirang/records', file));

    for (const [code, damage] of [
      ['MISSING_PROJECT_ROOT', null],
      ['NON_UTF8_UNIT_CONTENT', malformed],
    ] as const) {
      if (damage) await fs.writeFile(unit, damage); else await fs.rm(unit);
      const rejectedCreation = spawnSync(process.execPath, [cli, 'new', 'change', 'reject-before-write', '--description', 'must not be saved'], {
        cwd: root, encoding: 'utf8',
      });
      expect(rejectedCreation.status, rejectedCreation.stdout + rejectedCreation.stderr).toBe(1);
      expect(rejectedCreation.stderr).toContain(code);
      await expect(fs.lstat(path.join(root, '.xirang', 'changes', 'reject-before-write'))).rejects.toMatchObject({ code: 'ENOENT' });
      const search = run(root, ['arch', 'search', 'unmatched', '--json'], 1);
      expect(search.message).toContain(code);
      expect(search.message).not.toContain('MISSING_FORMAL_MODEL');
      const withoutReceipts = run(root, ['status', '--change', name, '--no-records', '--json']);
      expect(withoutReceipts.targetSource).toBeUndefined();
      const result = run(root, ['candidate', 'validate', '--json'], 1);
      expect(result.diagnostics).toContainEqual(expect.objectContaining({ code, source: 'formal' }));
      expect(result.reviewDigest).toBeUndefined();
      expect(run(root, ['candidate', 'promote', '--digest', reviewDigest, '--json'], 1).message).toContain(code);
      const changeResult = spawnSync(process.execPath, [cli, 'arch', 'validate', '--change', name, '--json'], { cwd: root, encoding: 'utf8' });
      expect(changeResult.status).toBe(1);
      expect(changeResult.stdout + changeResult.stderr).toContain(code);
      expect(run(root, ['record', 'create', 'new.md', '--from', payload, '--json'], 1)).toMatchObject({
        code: 'SEMANTIC_MODEL_INVALID', message: expect.stringContaining(code),
      });
      expect(run(root, ['record', 'status', file, '--json'], 1).message).toContain(code);
      expect(run(root, ['status', '--change', name, '--json'], 1).message).toContain(code);
      expect(await fs.readFile(path.join(root, '.xirang/records', file))).toEqual(before);
      await expect(fs.lstat(path.join(root, '.xirang/records/new.md'))).rejects.toMatchObject({ code: 'ENOENT' });
    }
  }, 30_000);

  it('gates every Formal-only architecture entry and current Candidate on semantic validity', async () => {
    const root = await workspace();
    setupFresh(root);
    const managed = path.join(root, '.xirang');
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'child', kind: 'unknown-kind', parent: 'root' }] }));
    const output = path.join(root, 'export');
    for (const args of [
      ['arch', 'search', 'Root', '--json'], ['arch', 'outline'],
      ['arch', 'query', 'root', '--json'], ['arch', 'impact', 'root', '--json'],
      ['arch', 'snapshot'], ['arch', 'plan-remove', 'root'],
      ['arch', 'export', '--output', output], ['arch', 'validate'],
      ['candidate', 'init', '--from', 'current', '--json'],
    ]) {
      const result = spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8' });
      expect.soft(result.status, args.join(' ')).toBe(1);
      expect.soft(result.stdout, args.join(' ')).toBe('');
      expect.soft(result.stderr, args.join(' ')).toContain('UNDECLARED_ELEMENT_KIND');
    }
    await expect(fs.lstat(output)).rejects.toMatchObject({ code: 'ENOENT' });
    await expect(fs.lstat(path.join(managed, 'candidate'))).rejects.toMatchObject({ code: 'ENOENT' });
  }, 30_000);

  it('does not sign coverage against a damaged but readable baseline', async () => {
    const root = await workspace();
    setupFresh(root);
    const text = 'Own the project definition.';
    const file = 'scope.md';
    const name = 'change-scope';
    const formal = path.join(root, '.xirang/model');
    const child = path.join(formal, 'elements/child.md');
    const childUnit = elementUnit({ identity: 'child', kind: 'domain', parent: 'root', title: 'Child' });
    await writeProjectModel(root, minimalModel());
    await fs.writeFile(child, childUnit);
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: text },
    ] });
    run(root, ['record', 'create', file, '--from', payload, '--json']);
    run(root, ['new', 'change', name]);
    run(root, ['record', 'bind', file, '--change', name, '--json']);
    await writeChangeDelta(root, name, {
      'elements/root.md': `---\noperation: MODIFIED\n${elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: text }).slice(4)}`,
    });
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'scope', result: 'covered', details: [
      { detail: 'Project definition', location: { element: 'root' }, quote: text },
    ] }] });
    const args = ['record', 'coverage', file, '--change', name, '--from', coverage, '--json'];
    run(root, args);
    const receipt = path.join(root, '.xirang/changes', name, 'records/scope.coverage.json');
    const before = await fs.readFile(receipt);
    await fs.writeFile(child, childUnit.replace('title: "Child"', 'title: 7'));
    expect(run(root, args, 1).message).toContain('INVALID_ELEMENT_TITLE');
    expect(await fs.readFile(receipt)).toEqual(before);
    await fs.writeFile(child, childUnit);
    run(root, args);
    expect(run(root, ['status', '--change', name, '--json']).records).toEqual([{ filename: file, coverage: 'current' }]);
  });

  it('does not sign a coverage quote left over from a conflicting ADDED operation', async () => {
    const root = await workspace();
    setupFresh(root);
    await writeProjectModel(root, minimalModel());
    const name = 'change-scope';
    const file = 'scope.md';
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Cover the project definition.' },
    ] });
    run(root, ['record', 'create', file, '--from', payload, '--json']);
    run(root, ['new', 'change', name]);
    run(root, ['record', 'bind', file, '--change', name, '--json']);
    const quote = 'Project root definition.';
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'scope', result: 'covered', details: [
      { detail: 'Project definition', location: { element: 'root' }, quote },
    ] }] });
    const args = ['record', 'coverage', file, '--change', name, '--from', coverage, '--json'];
    const changed = elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Updated', definition: quote });
    const units = (operation: 'MODIFIED' | 'ADDED') => ({ 'elements/root.md': `---\noperation: ${operation}\n${changed.slice(4)}` });
    await writeChangeDelta(root, name, units('MODIFIED'));
    run(root, args);
    const receipt = path.join(root, '.xirang', 'changes', name, 'records', 'scope.coverage.json');
    const prior = await fs.readFile(receipt);
    await writeChangeDelta(root, name, units('ADDED'));
    expect(run(root, args, 1)).toMatchObject({ code: 'CHANGE_VALIDATION_FAILED', message: expect.stringContaining('ADDED_IDENTITY_EXISTS') });
    expect(await fs.readFile(receipt)).toEqual(prior);
    expect(run(root, ['status', '--change', name, '--json']).records).toEqual([{ filename: file, coverage: 'stale' }]);
  });

  it.each(['LF', 'CRLF'] as const)('promotes exact Build source bytes with %s and retains them in history', async eol => {
    const root = await workspace();
    setupFresh(root);
    await expect(fs.access(path.join(root, '.xirang', 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'A confirmed project root scope.' },
      { identity: 'future', nature: 'normative', decision: 'pending', content: 'Future independent direction' },
    ] });
    const filename = 'initial-build.md';
    expect(run(root, ['record', 'create', filename, '--from', payload, '--json'])).toBeUndefined();
    const source = path.join(root, '.xirang/records', filename);
    if (eol === 'CRLF') await fs.writeFile(source, (await fs.readFile(source, 'utf8')).replaceAll('\n', '\r\n'));
    const bytes = await fs.readFile(source);
    run(root, ['candidate', 'init', '--from', 'clean', '--json']);
    const candidate = path.join(root, '.xirang', 'candidate');
    await writeModel(candidate, {
      elementKinds: [{ identity: 'project', root: true }],
      elements: [{ identity: 'project.root', kind: 'project', parent: null }],
    });
    const definition = path.join(candidate, 'elements', 'project.root.md');
    await fs.writeFile(definition, (await fs.readFile(definition, 'utf8')).replace(/^definition:.*$/m, 'definition: "Cafe\\u0301"'));
    expect(run(root, ['candidate', 'validate', '--json']).reviewDigest).toBeDefined();
    const quote = 'Cafe\u0301';
    const coverage = await input(root, 'coverage.json', { entries: [
      { identity: 'future', result: 'pending', affectsTarget: false, reason: 'Independent future work at cafe\u0301: a \"quoted\" emoji ☕️ and slash \\.' },
      { identity: 'scope', result: 'covered', details: [{ detail: 'scope of cafe\u0301', location: { element: 'project.root' }, quote }] },
    ] });
    expect(run(root, ['record', 'coverage', filename, '--candidate', '--from', coverage, '--json'])).toBeUndefined();
    const receipt = await fs.readFile(path.join(root, '.xirang/candidate/record-coverage.json'), 'utf8');
    expect(JSON.parse(receipt).entries).toEqual(JSON.parse(await fs.readFile(coverage, 'utf8')).entries);
    expect(receipt).toBe(receipt.normalize('NFC'));
    expect(await fs.readFile(source)).toEqual(bytes);
    await fs.copyFile(source, path.join(root, '.xirang', 'candidate', 'record-source.md'));
    const validation = run(root, ['candidate', 'validate', '--json']);
    expect(Object.keys(validation)).toEqual(['reviewDigest']);
    const details = run(root, ['candidate', 'validate', '--details', '--json']);
    expect(details.reviewDigest).toBe(validation.reviewDigest);
    expect(details.comparison).toMatchObject({ baseline: 'formal', diff: 'available' });
    const rejected = run(root, ['candidate', 'promote', '--digest', '0'.repeat(64), '--json'], 1);
    expect(rejected.message).toMatch(/digest mismatch/i);
    expect(rejected.message).toMatch(/no active Build Record was removed/i);
    expect(await fs.readFile(source)).toEqual(bytes);
    const promotion = run(root, ['candidate', 'promote', '--digest', validation.reviewDigest, '--json']);
    expect(promotion.record).toEqual({ filename, status: 'removed' });
    if (eol === 'LF') await expectGitCheckoutWithoutEmptyPartitions(root);
    expect(await fs.readFile(path.join(root, promotion.historyPath, 'record-source.md'))).toEqual(bytes);
    await expect(fs.access(path.join(root, promotion.historyPath, 'record-coverage.json'))).resolves.toBeUndefined();
    expect(run(root, ['record', 'list', '--json'])).toEqual({ records: [] });
  });

  it('records, checks, and delivers the first Change without a prior Build', async () => {
    const root = await workspace();
    setupFresh(root);
    const formal = path.join(root, '.xirang', 'model');
    await expect(fs.access(formal)).rejects.toMatchObject({ code: 'ENOENT' });
    const search = run(root, ['arch', 'search', 'unmatched', '--json']);
    expect(search).toMatchObject({ matches: [], guidance: expect.stringContaining('Explore') });
    expect(search.guidance).toContain('Propose');
    expect(run(root, ['arch', 'outline', '--json'])).toMatchObject({ elements: [], statistics: { elementCount: 0 } });
    expect(run(root, ['arch', 'snapshot', '--json'])).toMatchObject({ elements: [] });
    run(root, ['arch', 'validate', '--json']);
    for (const args of [['query', 'not-found'], ['impact', 'not-found'], ['plan-remove', 'not-found']]) {
      expect(run(root, ['arch', ...args, '--json'], 1).message).toMatch(/not found|not exist/i);
    }
    const name = 'first-model';
    const id = 'usbipd-auto';
    const filename = 'root.md';
    const entry = { identity: 'first-root', nature: 'normative', decision: 'accepted', content: 'Own the project definition.' };
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', entries: [entry], structure: {
      elementKinds: [{ identity: 'product', contract: 'optional', root: true }],
      elements: [{ identity: id, kind: 'product', parent: null, definition: entry.content }],
    } });
    run(root, ['record', 'create', filename, '--from', payload, '--json']);
    expect(run(root, ['record', 'show', filename, '--json']).entries).toEqual([entry]);
    run(root, ['new', 'change', name]);
    const validate = `xirang validate --change ${name} --json`;
    const scaffold = run(root, ['status', '--change', name, '--json']);
    expect(scaffold).toMatchObject({ state: 'blocked', targetSource: { artifact: 'semantic-delta', validate },
      artifacts: expect.arrayContaining([expect.objectContaining({ id: 'semantic-delta', outputs: [] })]) });
    run(root, ['record', 'bind', filename, '--change', name, '--json']);
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: entry.identity, result: 'covered', details: [
      { detail: 'Project definition is present', location: { element: id }, quote: entry.content },
    ] }] });
    const added = (unit: string) => `---\noperation: ADDED\n${unit.slice(4)}`;
    await writeChangeDelta(root, name, {
      'proposal.md': '## Why\n\nDefine the new project.\n\n## What Changes\n\n- Introduce its root.\n',
      'metamodel/product.md': added(elementKindUnit({ identity: 'product', root: true })),
      [`elements/${id}.md`]: added(elementUnit({ identity: id, kind: 'product', parent: null, definition: entry.content })),
      'views/overview.md': '---\noperation: ADDED\nentity: authored-view\nidentity: overview\ninclude: "*"\n---\n',
    });
    run(root, ['validate', '--change', name, '--preview', '--json']);
    run(root, ['record', 'coverage', filename, '--change', name, '--from', coverage, '--json']);
    const status = run(root, ['status', '--change', name, '--json']);
    expect(status).toMatchObject({ records: [{ filename, coverage: 'current' }], targetSource: { artifact: 'semantic-delta', validate } });
    const placeholder = path.join(formal, 'relationships', '.gitkeep');
    await fs.mkdir(path.dirname(placeholder), { recursive: true });
    await fs.writeFile(placeholder, '');
    expect(run(root, ['status', '--change', name, '--json'])).toMatchObject({ records: [{ filename, coverage: 'current' }], targetSource: status.targetSource });
    expect(run(root, ['arch', 'search', 'unmatched', '--json'])).toEqual(search);
    await fs.rm(formal, { recursive: true });
    const source = status.artifacts.find((artifact: { id: string }) => artifact.id === status.targetSource.artifact);
    expect(source.outputs).toEqual(expect.arrayContaining([
      ['.xirang', 'changes', name, 'elements', `${id}.md`].join('/'),
      ['.xirang', 'changes', name, 'metamodel', 'product.md'].join('/'),
    ]));
    expect(run(root, ['status', '--change', name])).toContain(validate);
    const competingRoot = path.join(root, '.xirang', 'changes', name, 'elements', 'another.md');
    await fs.writeFile(competingRoot, added(elementUnit({ identity: 'another', kind: 'product', parent: null })));
    expect(run(root, ['status', '--change', name, '--json'])).toMatchObject({
      targetSource: { artifact: 'semantic-delta', validate }, records: [{ filename, coverage: 'stale' }],
    });
    const rejected = spawnSync(process.execPath, [cli, ...validate.split(' ').slice(1)], { cwd: root, encoding: 'utf8' });
    expect(rejected.status).toBe(1);
    await fs.rm(competingRoot);
    await expect(fs.access(formal)).rejects.toMatchObject({ code: 'ENOENT' });
    const archived = spawnSync(process.execPath, [cli, 'archive', name, '--quick', '--yes', '--json'], { cwd: root, encoding: 'utf8' });
    expect(archived.status, archived.stderr).toBe(0);
    expect(JSON.parse(archived.stdout).movedRecords).toEqual([filename]);
    const snapshot = run(root, ['arch', 'outline', '--json']);
    expect(JSON.stringify(snapshot)).toContain(`"identity":"${id}"`);
    await writeChangeDelta(root, 'retire-overview', {
      'views/overview.md': '---\noperation: REMOVED\nentity: authored-view\nidentity: overview\n---\n',
    });
    const retired = spawnSync(process.execPath, [cli, 'archive', 'retire-overview', '--quick', '--yes', '--json'], { cwd: root, encoding: 'utf8' });
    expect(retired.status, retired.stderr).toBe(0);
    expect(await fs.readdir(path.join(formal, 'views'))).toEqual([]);
    expect(run(root, ['arch', 'search', 'unmatched', '--json'])).toMatchObject({ matches: [] });
    expect(run(root, ['arch', 'search', 'unmatched', '--json']).guidance).toBeUndefined();
    run(root, ['new', 'change', name]);
    expect(run(root, ['status', '--change', name, '--json']).targetSource).toBeUndefined();
    await expectGitCheckoutWithoutEmptyPartitions(root);
  });

  it.skipIf(process.platform === 'win32')('rejects a linked Build snapshot before renewing coverage', async () => {
    const root = await workspace();
    setupFresh(root);
    const filename = 'resume.md';
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Root scope.' },
    ] });
    const coverage = await input(root, 'coverage.json', { entries: [{
      identity: 'scope', result: 'covered', details: [{ detail: 'scope', location: { elementKind: 'project' } }],
    }] });
    const record = path.join(root, '.xirang/records', filename);
    const candidate = path.join(root, '.xirang/candidate');
    const snapshot = path.join(candidate, 'record-source.md');
    const receipt = path.join(candidate, 'record-coverage.json');
    run(root, ['record', 'create', filename, '--from', payload, '--json']);
    run(root, ['candidate', 'init', '--from', 'clean', '--json']);
    await writeModel(candidate, minimalModel());
    run(root, ['record', 'coverage', filename, '--candidate', '--from', coverage, '--json']);
    const previousReceipt = await fs.readFile(receipt);
    const source = await fs.readFile(record);
    const outside = path.join(root, 'not-candidate.md');
    const outsideBytes = Buffer.from('Do not overwrite this file.\n');
    await fs.writeFile(outside, outsideBytes);
    await fs.symlink(outside, snapshot);
    expect(run(root, ['record', 'coverage', filename, '--candidate', '--from', coverage, '--json'], 1))
      .toMatchObject({ code: 'INVALID_CANDIDATE_PATH', message: expect.stringContaining('record-source.md') });
    expect(await fs.readFile(outside)).toEqual(outsideBytes);
    expect(await fs.readlink(snapshot)).toBe(outside);
    expect(await fs.readFile(receipt)).toEqual(previousReceipt);
    expect(await fs.readFile(record)).toEqual(source);
  });

  it('queries drift as data, rebases with partial CLI updates and keeps the bound Record active through status', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const filename = 'root-scope.md';
    const entries = [{ identity: 'boundary', nature: 'normative', decision: 'accepted', content: 'Target root boundary.' }];
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', relatedIdentities: ['root'], entries });
    run(root, ['record', 'create', filename, '--from', payload, '--json']);
    await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'), elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Concurrent definition.' }));
    expect(run(root, ['record', 'status', filename, '--json'])).toMatchObject({ drift: 'relevant-drift', changed: expect.arrayContaining(['element:root']) });
    expect(run(root, ['record', 'validate', filename, '--json'], 1).code).toBe('INVALID_RECORD');
    const patch = await input(root, 'patch.json', { entries: { upsert: entries } });
    expect(run(root, ['record', 'update', filename, '--from', patch, '--json'])).toBeUndefined();
    expect(run(root, ['record', 'status', filename, '--json']).drift).toBe('fresh');
    run(root, ['record', 'validate', filename, '--json']);
    const directory = await writeChangeDelta(root, 'root-change', {
      'proposal.md': '## Why\n\nThe confirmed root definition becomes canonical.\n\n## What Changes\n\n- Update root scope.\n',
      'elements/root.md': `---\noperation: MODIFIED\n${elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Target root definition.' }).slice(4)}`,
    });
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'boundary', result: 'covered', details: [{ detail: 'boundary', location: { element: 'root' }, quote: 'Target root definition.' }] }] });
    run(root, ['record', 'bind', filename, '--change', 'root-change', '--json']);
    expect(run(root, ['record', 'list', '--json'])).toEqual({ records: [{ filename, context: 'change', change: 'root-change' }] });
    const status = () => run(root, ['status', '--change', 'root-change', '--no-quality', '--json']);
    const before = status();
    expect(before.records).toEqual([{ filename, coverage: 'missing' }]);
    run(root, ['record', 'coverage', filename, '--change', 'root-change', '--from', coverage, '--json']);
    expect(status()).toEqual({ ...before, records: [{ filename, coverage: 'current' }] });
    const statusLines = () => run(root, ['status', '--change', 'root-change', '--no-quality']).split(/\r?\n/)
      .filter((line: string) => line.startsWith('Record '));
    expect(statusLines()).toEqual([`Record ${filename}: current`]);
    const formal = path.join(root, '.xirang/model/elements/root.md');
    const baseline = await fs.readFile(formal);
    await fs.writeFile(formal, elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Further related drift.' }));
    expect(statusLines()).toEqual([`Record ${filename}: current (relevant drift: root)`]);
    await fs.writeFile(formal, baseline);
    const receipt = path.join(directory, 'records', 'root-scope.coverage.json');
    await fs.unlink(receipt);
    await fs.mkdir(receipt);
    const { records: _records, ...artifactsOnly } = before;
    expect(run(root, ['status', '--change', 'root-change', '--no-quality', '--no-records', '--json'])).toEqual(artifactsOnly);
    expect(run(root, ['validate', '--change', 'root-change', '--json'])).toBeUndefined();
  });

  it.each(['unchanged', 'renamed-before', 'staged-binding-before-rename', 'renamed-after', 'staged-addition', 'staged-addition-before-rename', 'source-ignored'] as const)('delivers bound Records (%s) through Worktree archive, merge and cleanup', async mode => {
    const root = await workspace();
    const destination = await workspace();
    const git = (...args: string[]): string => {
      const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
      expect(result.status, result.stderr).toBe(0);
      return result.stdout;
    };
    await writeProjectModel(root, minimalModel());
    git('init');
    for (const directory of ['relationships', 'views']) await fs.writeFile(path.join(root, '.xirang', 'model', directory, '.gitkeep'), '');
    await fs.writeFile(path.join(root, '.gitattributes'), '* text=auto eol=lf\n');
    git('add', '.gitattributes', '.xirang/config.yaml', '.xirang/model');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Formal model');
    const change = 'root-change';
    const changeDir = await writeChangeDelta(root, change, {
      'proposal.md': '## Why\n\nThe confirmed root definition becomes canonical.\n\n## What Changes\n\n- Update root scope.\n',
      'elements/root.md': `---\noperation: MODIFIED\n${elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'A confirmed boundary.' }).slice(4)}`,
    });
    const originalName = 'handoff.md';
    const renamedName = 'handoff-new.md';
    const renameStagedAddition = mode === 'staged-addition-before-rename';
    const beforeIsolation = mode === 'renamed-before' || mode === 'staged-binding-before-rename' || renameStagedAddition;
    const stagedBinding = mode === 'staged-binding-before-rename';
    const stagedAddition = mode === 'staged-addition' || renameStagedAddition;
    const sourceIgnored = mode === 'source-ignored';
    const filename = beforeIsolation ? renamedName : originalName;
    const ignored = 'ignored.md';
    const keep = 'unrelated.md';
    const payload = await input(root, 'payload.json', { schemaVersion: 4, context: 'change', entries: [
      { identity: 'boundary', nature: 'normative', decision: 'accepted', content: 'A confirmed boundary.' },
    ] });
    const coverage = await input(root, 'coverage.json', { entries: [{ identity: 'boundary', result: 'covered', details: [
      { detail: 'boundary', location: { element: 'root' }, quote: 'A confirmed boundary.' },
    ] }] });
    for (const file of [originalName, ignored, keep]) {
      run(root, ['record', 'create', file, '--from', payload, '--json']);
      if (file !== keep && !(file === originalName && stagedBinding)) {
        run(root, ['record', 'bind', file, '--change', change, '--json']);
        run(root, ['record', 'coverage', file, '--change', change, '--from', coverage, '--json']);
      }
    }
    const status = (directory: string) => run(directory, ['status', '--change', change, '--no-quality', '--json']).records;
    const relative = (file: string) => path.join('.xirang', 'records', file);
    const ignoreRule = `${relative(ignored).split(path.sep).join('/')}\n`;
    await fs.writeFile(path.join(root, '.gitignore'), sourceIgnored ? '' : ignoreRule);
    git('add', '--', '.gitignore', relative(keep), ...(!stagedAddition ? [relative(originalName)] : []));
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Tracked Record');
    const baseCommit = git('rev-parse', 'HEAD').trim();
    if (stagedAddition) {
      git('add', '--', relative(originalName));
      expect(git('diff', '--cached', '--diff-filter=A', '--name-only').trim()).toBe(relative(originalName).split(path.sep).join('/'));
    }
    if (sourceIgnored) await fs.writeFile(path.join(root, '.gitignore'), ignoreRule);
    const routesTo = (blob: string) => blob.split('---')[1]?.split(/\r?\n/).includes(`change: ${change}`) ?? false;
    if (stagedBinding) {
      run(root, ['record', 'bind', originalName, '--change', change, '--json']);
      git('add', '--', relative(originalName));
      expect(routesTo(git('show', `${baseCommit}:${relative(originalName).split(path.sep).join('/')}`))).toBe(false);
      expect(routesTo(git('show', `:${relative(originalName).split(path.sep).join('/')}`))).toBe(true);
    }
    if (beforeIsolation) {
      run(root, ['record', 'rename', originalName, filename, '--json']);
      run(root, ['record', 'coverage', filename, '--change', change, '--from', coverage, '--json']);
    }
    const expected = status(root);
    expect(expected).toEqual([filename, ignored].map(filename => ({ filename, coverage: 'current' })));
    git('worktree', 'add', '-b', 'change-worktree', destination);
    const targetChange = path.join(destination, '.xirang', 'changes', change);
    await fs.cp(changeDir, targetChange, { recursive: true });
    expect(status(destination)).not.toEqual(expected);
    const bytes = new Map<string, Buffer>();
    for (const file of [filename, ignored]) bytes.set(file, await fs.readFile(path.join(root, relative(file))));
    const obsolete = [...new Set([
      git('diff', baseCommit, '--no-renames', '--diff-filter=D', '--name-only', '-z', '--', '.xirang/records/'),
      git('ls-files', '--deleted', '-z', '--', '.xirang/records/'),
    ].flatMap(paths => paths.split('\0').filter(Boolean)))].filter(file => {
      const staged = spawnSync('git', ['show', `:${file}`], { cwd: root, encoding: 'utf8' });
      return routesTo(staged.status === 0 ? staged.stdout : git('show', `${baseCommit}:${file}`));
    });
    const isIgnored = (cwd: string, file: string) => {
      const result = spawnSync('git', ['check-ignore', '--quiet', '--', relative(file)], { cwd });
      expect([0, 1]).toContain(result.status);
      return result.status === 0;
    };
    const sourceIndex = new Set(git('ls-files', '-z', '--', '.xirang/records/').split('\0').filter(Boolean));
    const basePaths = new Set(git('ls-tree', '-r', '--name-only', '-z', baseCommit, '--', '.xirang/records/').split('\0').filter(Boolean));
    const alreadyTracked = (file: string) => basePaths.has(file) || sourceIndex.has(file);
    if (sourceIgnored) {
      expect(isIgnored(root, ignored)).toBe(true);
      expect(isIgnored(destination, ignored)).toBe(false);
    }
    if (beforeIsolation || stagedAddition) await fs.copyFile(path.join(root, relative(filename)), path.join(destination, relative(filename)));
    await fs.copyFile(path.join(root, relative(ignored)), path.join(destination, relative(ignored)));
    for (const [file, content] of bytes) expect(await fs.readFile(path.join(destination, relative(file)))).toEqual(content);
    if (stagedBinding) expect(status(destination)).toEqual(expected); // Bound-only status cannot see the leftover unbound file.
    const deletionsInBase = obsolete.filter(file => basePaths.has(file));
    for (const file of deletionsInBase) await fs.unlink(path.join(destination, file));
    expect(status(destination)).toEqual(expected);
    const present = [filename, ignored].filter(file => alreadyTracked(relative(file).split(path.sep).join('/')) || !isIgnored(root, file));
    const movedNames = [...deletionsInBase, ...present.map(relative)];
    git('-C', destination, 'add', '-A', '--', ...movedNames);
    if (git('-C', destination, 'diff', '--cached', '--name-only')) {
      git('-C', destination, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Apply transfer checkpoint');
    }
    if (beforeIsolation) expect(git('-C', destination, 'ls-tree', 'HEAD', '--', relative(originalName))).toBe('');
    if (stagedAddition) expect(git('-C', destination, 'ls-tree', 'HEAD', '--', relative(filename))).not.toBe('');
    expect(git('-C', destination, 'ls-tree', 'HEAD', '--', relative(ignored))).toBe('');
    expect(status(destination)).toEqual(expected);
    for (const file of new Set([...bytes.keys()].map(relative).map(file => file.split(path.sep).join('/')).concat(obsolete))) {
      if (!alreadyTracked(file)) {
        await fs.unlink(path.join(root, file));
      } else if (!basePaths.has(file) || obsolete.includes(file)) {
        git('restore', `--source=${baseCommit}`, '--staged', '--worktree', '--', file);
      }
    }
    if (stagedAddition) {
      await expect(fs.access(path.join(root, relative(originalName)))).rejects.toMatchObject({ code: 'ENOENT' });
      expect(git('ls-files', '--', relative(originalName))).toBe('');
    } else if (beforeIsolation) {
      expect(run(root, ['record', 'list', '--json']).records).toContainEqual({ filename: originalName, context: 'change', ...(!stagedBinding && { change }) });
      expect(git('diff', '--cached', '--name-only', '--', relative(originalName))).toBe('');
    }
    git('-C', destination, 'add', '--', targetChange);
    git('-C', destination, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Apply Change artifacts');

    if (mode === 'renamed-after') {
      run(destination, ['record', 'rename', originalName, renamedName, '--json']);
      const renamedPath = path.join(destination, relative(renamedName));
      const crlf = (await fs.readFile(renamedPath, 'utf8')).replaceAll('\n', '\r\n');
      await fs.writeFile(renamedPath, crlf);
      bytes.delete(originalName);
      bytes.set(renamedName, Buffer.from(crlf));
      run(destination, ['record', 'coverage', renamedName, '--change', change, '--from', coverage, '--json']);
      expect(status(destination)).toContainEqual({ filename: renamedName, coverage: 'current' });
      // A deleted tracked Record without this binding must not hitchhike in the archive commit.
      await fs.unlink(path.join(destination, relative(keep)));
    }
    if (mode === 'renamed-after') git('-C', destination, 'add', '-u', '--', relative(originalName));
    const earlier = new Set([
      ...git('-C', destination, 'diff', 'HEAD', '--no-renames', '--diff-filter=D', '--name-only', '--', '.xirang/records/').trim().split('\n'),
      ...git('-C', destination, 'ls-files', '--deleted', '--', '.xirang/records/').trim().split('\n'),
    ].filter(Boolean));
    const earlierBound = [...earlier].filter(file => {
      const staged = spawnSync('git', ['-C', destination, 'show', `:${file}`], { cwd: root, encoding: 'utf8' });
      const tracked = staged.status === 0 ? staged.stdout : git('-C', destination, 'show', `HEAD:${file}`);
      return routesTo(tracked);
    });
    expect(earlierBound).toEqual(mode === 'renamed-after' ? [relative(originalName).split(path.sep).join('/')] : []);

    const archive = spawnSync(process.execPath, [cli, 'archive', change, '--quick', '--yes', '--json'], { cwd: destination, encoding: 'utf8' });
    expect(archive.status, archive.stderr).toBe(0);
    expect(JSON.parse(archive.stderr)).toMatchObject({ code: 'QUALITY_SKIPPED' });
    const result = JSON.parse(archive.stdout);
    expect(result.movedRecords).toEqual([mode === 'renamed-after' ? renamedName : filename, ignored]);
    const normalizeText = (text: string) => text.replaceAll('\r\n', '\n');
    const archivedBaseline = new Map<string, string>();
    for (const [file, content] of bytes) {
      const text = await fs.readFile(path.join(destination, result.archive, 'records', file), 'utf8');
      expect(normalizeText(text)).toBe(normalizeText(content.toString('utf8')));
      archivedBaseline.set(file, normalizeText(text));
    }
    git('-C', destination, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '--only', '--allow-empty', '-m', 'Semantic boundary');
    expect(git('-C', destination, 'diff', '--name-only', 'HEAD^', 'HEAD')).toBe('');
    if (mode === 'renamed-after') {
      expect(git('-C', destination, 'diff', '--cached', '--name-only').trim()).toBe(relative(originalName).split(path.sep).join('/'));
    }
    const tracked = spawnSync('git', ['ls-files', '-z', '--', ...result.movedRecords.map(relative)], { cwd: destination, encoding: 'utf8' });
    expect(tracked.status, tracked.stderr).toBe(0);
    const recordDeletions = tracked.stdout.split('\0').filter(Boolean);
    expect(recordDeletions).toEqual(mode === 'renamed-after' ? [] : [relative(filename).split(path.sep).join('/')]);
    const alreadyStaged = new Set(git('-C', destination, 'diff', '--cached', '--no-renames', '--diff-filter=D', '--name-only').trim().split('\n').filter(Boolean));
    const unstagedDeletions = [...new Set([...recordDeletions, ...earlierBound])].filter(file => !alreadyStaged.has(file));
    git('-C', destination, 'add', '-A', '--', result.archive, '.xirang/model', targetChange, ...unstagedDeletions);
    if (mode === 'renamed-after') {
      expect(git('-C', destination, 'diff', '--cached', '--name-only', '--', relative(keep))).toBe('');
      git('-C', destination, 'restore', '--', relative(keep));
    }
    git('-C', destination, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Archive with Record deletion');
    const deletions = git('-C', destination, 'diff', 'HEAD^', 'HEAD', '--no-renames', '--diff-filter=D', '--name-only', '--', '.xirang/records/').trim().split('\n').filter(Boolean);
    expect(deletions).toEqual([...new Set([...recordDeletions, ...earlierBound])]);

    const archiveCommit = git('-C', destination, 'rev-parse', 'HEAD').trim();
    const verification = await workspace();
    const config = path.join(verification, 'gitconfig');
    const template = path.join(verification, 'template');
    const clone = path.join(verification, 'clone');
    await fs.writeFile(config, '');
    await fs.mkdir(template);
    const isolatedGit = (...args: string[]) => {
      const env = { ...process.env };
      for (const key of Object.keys(env)) if (key.startsWith('GIT_')) delete env[key];
      Object.assign(env, { GIT_CONFIG_GLOBAL: config, GIT_CONFIG_NOSYSTEM: '1', GIT_ATTR_NOSYSTEM: '1' });
      const result = spawnSync('git', args, { cwd: verification, encoding: 'utf8', env });
      expect(result.status, result.stderr).toBe(0);
      return result.stdout;
    };
    isolatedGit('clone', '--no-local', '--no-checkout', '--template', template, root, clone);
    isolatedGit('-C', clone, '-c', `core.attributesFile=${config}`, 'checkout', '--detach', archiveCommit);
    for (const [file, text] of archivedBaseline) {
      expect(normalizeText(await fs.readFile(path.join(clone, result.archive, 'records', file), 'utf8'))).toBe(text);
    }

    // The fixture’s active Change directory and tool inputs started untracked; leave them outside the merge.
    await fs.rm(changeDir, { recursive: true });
    git('merge', '--ff-only', 'change-worktree');
    expect(git('rev-parse', 'HEAD').trim()).toBe(archiveCommit);
    if (sourceIgnored) expect(await fs.readFile(path.join(root, '.gitignore'), 'utf8')).toBe(ignoreRule);
    expect(run(root, ['record', 'list', '--json'])).toEqual({ records: [{ filename: keep, context: 'change' }] });
    git('worktree', 'remove', destination);
  }, 60_000);

  it('checks transfer against proposed and committed attributes rather than live attributes', async () => {
    const file = path.join('.xirang', 'records', 'transferred.md').split(path.sep).join('/');
    const root = await workspace();
    const destination = await workspace();
    const git = (cwd: string, args: string[], env = process.env) => {
      const result = spawnSync('git', args, { cwd, env });
      expect(result.status, result.stderr.toString()).toBe(0);
      return result.stdout;
    };
    git(root, ['init']);
    git(root, ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '--allow-empty', '-m', 'Initialize']);
    git(root, ['worktree', 'add', '-b', 'delivery', destination]);
    const record = path.join(destination, file);
    const attributes = path.join(path.dirname(record), '.gitattributes');
    const lf = Buffer.from('Record snapshot\n');
    const crlf = Buffer.from('Record snapshot\r\n');
    await fs.mkdir(path.dirname(record), { recursive: true });
    await fs.writeFile(attributes, '*.md text eol=crlf\n');
    await fs.writeFile(record, lf);
    git(destination, ['add', '--', file, path.relative(destination, attributes)]);
    const proposed = git(destination, ['write-tree']).toString().trim();
    git(destination, ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Record checkpoint']);
    // The unstaged attributes hide the conversion from checks against the live Worktree.
    await fs.writeFile(attributes, '*.md -text\n');
    const oid = git(destination, ['rev-parse', `HEAD:${file}`]).toString().trim();
    expect(git(destination, ['cat-file', 'blob', oid])).toEqual(lf);
    expect(git(destination, ['cat-file', '--filters', `--path=${file}`, oid])).toEqual(lf);
    expect(await fs.readFile(record)).toEqual(lf);
    const gitDir = git(destination, ['rev-parse', '--absolute-git-dir']).toString().trim();
    for (const tree of [proposed, 'HEAD']) {
      const temp = await workspace();
      const scratch = path.join(temp, 'checkout');
      await fs.mkdir(scratch);
      const env = { ...process.env, GIT_DIR: gitDir, GIT_WORK_TREE: scratch, GIT_INDEX_FILE: path.join(temp, 'index') };
      git(scratch, ['read-tree', tree], env);
      git(scratch, ['checkout-index', '--', file], env);
      expect(await fs.readFile(path.join(scratch, file))).toEqual(crlf);
    }
    expect(await fs.readFile(record)).toEqual(lf);
    expect(git(destination, ['diff', '--cached', '--name-only']).toString()).toBe('');
  });

  it('detects a staged Record that differs from verified CRLF transfer bytes', async () => {
    const root = await workspace();
    const git = (...args: string[]) => {
      const result = spawnSync('git', args, { cwd: root });
      expect(result.status, result.stderr.toString()).toBe(0);
      return result.stdout;
    };
    git('init');
    const file = '.xirang/records/transferred.md';
    const expected = Buffer.from('Record snapshot\r\n');
    await fs.mkdir(path.join(root, '.xirang', 'records'), { recursive: true });
    await fs.writeFile(path.join(root, '.gitattributes'), '* text=auto eol=lf\n');
    await fs.writeFile(path.join(root, file), expected);
    git('add', '--', '.gitattributes', file);
    const oid = git('rev-parse', `:${file}`).toString().trim();
    expect(await fs.readFile(path.join(root, file))).toEqual(expected);
    expect(git('cat-file', 'blob', oid)).toEqual(Buffer.from('Record snapshot\n'));
    expect(git('cat-file', '--filters', `--path=${file}`, oid)).not.toEqual(expected);
  });

  it('exposes a raw Record mismatch hidden by an empty staged diff', async () => {
    const root = await workspace();
    const git = (...args: string[]) => {
      const result = spawnSync('git', args, { cwd: root });
      expect(result.status, result.stderr.toString()).toBe(0);
      return result.stdout;
    };
    git('init');
    const file = '.xirang/records/tracked.md';
    const expected = Buffer.from('Record snapshot\r\n');
    await fs.mkdir(path.join(root, '.xirang/records'), { recursive: true });
    await fs.writeFile(path.join(root, '.gitattributes'), '* text=auto eol=lf\n');
    await fs.writeFile(path.join(root, file), 'Record snapshot\n');
    git('add', '--', '.gitattributes', file);
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '-m', 'Tracked LF');
    await fs.writeFile(path.join(root, file), expected);
    git('add', '--', file);
    expect(git('diff', '--cached', '--name-only').toString()).toBe('');
    const head = git('rev-parse', `HEAD:${file}`).toString().trim();
    expect(git('rev-parse', `:${file}`).toString().trim()).toBe(head);
    expect(git('cat-file', '--filters', `--path=${file}`, head)).not.toEqual(expected);
    expect(await fs.readFile(path.join(root, file))).toEqual(expected);
  });

  it('preserves unsupported records and rejects retired commands', async () => {
    const root = await workspace();
    for (const args of [['framing', 'list'], ['record', 'consume', 'design.md', '--candidate']]) {
      const legacy = spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8' });
      expect(legacy.status).not.toBe(0);
      expect(legacy.stderr).toMatch(/unknown command/i);
    }
    const records = path.join(root, '.xirang/records');
    await fs.mkdir(records, { recursive: true });
    const file = path.join(records, 'old.md');
    const unsupported = '---\nentity: confirmed-design-record\nsemanticModelFingerprint: ' + 'f'.repeat(64) + '\n---\nschemaVersion: 3\n';
    await fs.writeFile(file, unsupported);
    expect(run(root, ['record', 'list', '--json'], 1).code).toBeTruthy();
    expect(await fs.readFile(file, 'utf8')).toBe(unsupported);
  });
});

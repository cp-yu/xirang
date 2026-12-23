import { execFileSync, spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { elementKindUnit, elementUnit, minimalModel, writeChangeDelta, writeModel, writeProjectModel } from '../helpers/model-fixture.js';

import { runCLI } from '../helpers/run-cli.js';
import { validateArchitectureCommand } from '../../src/commands/arch/validate.js';
import { currentBaselineDiagnostics, readCurrentBaseline, workspaceSetupIssue } from '../../src/core/model/current-model.js';
import { initializeCandidate } from '../../src/core/candidate/workspace.js';
import { validateCandidate } from '../../src/core/candidate/validator.js';
import { promoteCandidate } from '../../src/core/candidate/promotion.js';
import { readRecordSemanticContext } from '../../src/core/record/validator.js';
import { recordTemplate } from '../../src/core/record/document.js';
import { bindRecord, createRecord, listBoundRecords, readRecordForRepair, repairRecord } from '../../src/core/record/workspace.js';
import { loadHooks } from '../../src/core/hooks/load.js';

const cli = path.resolve('bin/xirang.js');
const roots: string[] = [];
afterEach(async () => { while (roots.length) await fs.rm(roots.pop()!, { recursive: true, force: true }); });
async function workspace() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-record-flow-'));
  const resolved = await fs.realpath(root);
  roots.push(resolved);
  return resolved;
}
async function run(root: string, args: string[], status = 0) {
  const result = await runCLI(args, { cwd: root, env: { XDG_CONFIG_HOME: path.join(root, 'config-home') } });
  expect(result.exitCode, result.stderr || result.stdout).toBe(status);
  if (!args.includes('--json')) return result.stdout;
  expect(result.stderr).toBe('');
  const response = JSON.parse(result.stdout);
  expect(response.success).toBe(status === 0);
  return status ? response : response.data;
}

async function input(root: string, name: string, data: unknown) {
  const file = path.join(root, name);
  await fs.writeFile(file, JSON.stringify(data));
  return file;
}

async function setupFresh(root: string) {
  await run(root, ['setup', '--tools', 'none']);
}

async function expectPublished(root: string, identity: string) {
  const baseline = await readCurrentBaseline(root);
  expect(currentBaselineDiagnostics(baseline)).toEqual([]);
  expect(baseline.parsed.model.elements).toMatchObject([{ declaration: { identity } }]);
  expect(await fs.readdir(path.join(root, '.xirang', 'model'), { recursive: true })).not.toContainEqual(expect.stringContaining('.gitkeep'));
}

describe('Record and current Semantic Model workflows', () => {
  it('identifies the invalid record argument without changing the input or existing record', async () => {
    const root = await workspace();
    await setupFresh(root);
    const payload = recordTemplate('create');
    await fs.writeFile(path.join(root, 'payload.yaml'), payload);
    const create = (name: string) => ['record', 'create', name, '--from', 'payload.yaml'];
    const text = await runCLI(create('design.yaml'), { cwd: root });
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toMatch(/design\.yaml.*\.md/);
    await run(root, create('design.md'));
    const directory = path.join(root, '.xirang', 'records');
    const original = await fs.readFile(path.join(directory, 'design.md'));
    for (const [args, ref, reason] of [
      [create('design.yaml'), 'design.yaml', /\.md/],
      [['record', 'rename', 'old.yaml', 'new.md'], 'old.yaml', /\.md/],
      [['record', 'rename', 'design.md', 'sub\\new.md'], 'sub\\new.md', /new.*path/i],
    ] as const) {
      const failure = await run(root, [...args, '--json'], 1);
      expect(failure.diagnostics).toMatchObject([{
        code: 'ARGUMENT_INVALID', scope: { ref }, message: expect.stringMatching(reason),
      }]);
    }
    const check = await run(root, ['record', 'check', 'design.yaml', '--json'], 1);
    expect(check.data.blockers[0].message).toBe(check.diagnostics[0].message);
    expect(await fs.readdir(directory)).toEqual(['design.md']);
    expect(await fs.readFile(path.join(directory, 'design.md'))).toEqual(original);
    expect(await fs.readFile(path.join(root, 'payload.yaml'), 'utf8')).toBe(payload);
  });

  it('locates rename collisions at the occupied destination and preserves both records', async () => {
    const root = await workspace();
    await setupFresh(root);
    const source = 'first.md', target = 'taken.md';
    const readBoth = () => Promise.all([source, target].map(name => fs.readFile(path.join(root, '.xirang', 'records', name))));
    for (const name of [source, target]) {
      const payload = await input(root, 'record.json', { schemaVersion: 5, context: 'change', entries: [
        { identity: 'scope', nature: 'normative', decision: 'pending', content: name },
      ] });
      await run(root, ['record', 'create', name, '--from', payload]);
    }
    const before = await readBoth();
    const args = ['record', 'rename', source, target];
    const failure = await run(root, [...args, '--json'], 1);
    expect(failure.diagnostics).toMatchObject([{ code: 'RECORD_ALREADY_EXISTS', scope: { ref: target } }]);
    const text = await runCLI(args, { cwd: root });
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toContain(target);
    expect(text.stderr).not.toContain(source);
    expect(await readBoth()).toEqual(before);
  });

  it('attributes repair failures to distinct file and stdin candidates without changing the original', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const name = 'design.md';
    const file = path.join(root, '.xirang', 'records', name);
    const valid = recordTemplate('document');
    const broken = valid.replace('schemaVersion: 5', 'schemaVersion: old');
    await fs.mkdir(path.dirname(file));
    await fs.writeFile(file, broken);
    const { digest } = await readRecordForRepair(root, name);
    const candidate = valid.replace('decision: pending', 'decision: invalid');
    const line = candidate.split('decision: invalid')[0].split('\n').length;
    const origin = 'replacement file.md';
    await expect(repairRecord(root, name, digest, candidate, origin)).rejects.toMatchObject({ code: 'RECORD_PAYLOAD_INVALID', line });
    await fs.writeFile(path.join(root, origin), candidate);
    for (const stdin of [false, true]) {
      const args = ['record', 'repair', name, '--digest', digest, ...(stdin ? ['--json'] : ['--from', origin])];
      const result = spawnSync(process.execPath, [cli, ...args], { cwd: root, input: candidate.replace('entries:', '\nentries:'), encoding: 'utf8' });
      expect(result.status, result.stderr || result.stdout).toBe(1);
      if (stdin) {
        expect(result.stderr).toBe('');
        expect(JSON.parse(result.stdout)).toMatchObject({ success: false, diagnostics: [
          { code: 'RECORD_PAYLOAD_INVALID', message: expect.stringContaining(`stdin:${line + 1}:`) },
        ] });
      } else {
        expect(result.stdout).toBe('');
        expect(result.stderr).toContain(`${origin}:${line}:`);
      }
      expect(await fs.readFile(file, 'utf8')).toBe(broken);
    }
  });

  it('distinguishes missing setup from an initialized workspace with an empty Semantic Model regardless of model files', async () => {
    const root = await workspace();
    const managed = path.join(root, '.xirang');
    const model = path.join(managed, 'model');
    async function missing() {
      expect(await workspaceSetupIssue(root)).toMatchObject({ code: 'WORKSPACE_MISSING', path: '.xirang' });
      await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MODEL_MISSING' });
    }
    await missing();
    await fs.mkdir(managed);
    await missing();
    await fs.mkdir(model);
    await missing();
    await fs.writeFile(path.join(model, '.gitkeep'), '');
    await missing();
    await writeModel(model, minimalModel());
    await missing();
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Keep scope.' },
    ] });
    expect((await run(root, ['arch', 'search', 'unmatched', '--json'], 1)).diagnostics[0].code).toBe('WORKSPACE_MISSING');
    expect((await run(root, ['record', 'create', 'intent.md', '--from', payload, '--json'], 1)).diagnostics[0].code).toBe('MODEL_MISSING');
    for (const kind of ['clean', 'current'] as const) {
      await expect(initializeCandidate(root, { kind })).rejects.toMatchObject({ code: 'WORKSPACE_MISSING' });
    }
    const created = await runCLI(['new', 'change', 'first-model'], { cwd: root });
    expect(created).toMatchObject({ exitCode: 1, stderr: expect.stringContaining('xirang setup') });
    expect(await fs.readdir(managed)).toEqual(['model']);
    await fs.rm(model, { recursive: true });
    await fs.writeFile(path.join(managed, 'config.yaml'), 'schema: semantic-model\n');
    expect(await workspaceSetupIssue(root)).toBeUndefined();
    expect((await readRecordSemanticContext(root)).model).toBeNull();
    await fs.writeFile(model, 'blocked');
    expect(currentBaselineDiagnostics(await readCurrentBaseline(root))).toContainEqual(expect.objectContaining({ code: 'MODEL_DIRECTORY_INVALID' }));
    await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MANAGED_PATH_UNSAFE' });
  });

  it('reads and copies an existing Semantic Model with no empty partitions on disk', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    for (const name of ['relationships']) await fs.rmdir(path.join(root, '.xirang', 'model', name));
    await expectPublished(root, 'root');
    expect(await validateArchitectureCommand(root)).toMatchObject({ success: true, errors: [] });
    await initializeCandidate(root, { kind: 'current' });
    expect(await validateCandidate(root)).toMatchObject({ valid: true, reviewDigest: expect.any(String) });
    for (const name of ['relationships']) {
      await expect(fs.lstat(path.join(root, '.xirang', 'model', name))).rejects.toMatchObject({ code: 'ENOENT' });
    }
  });

  it('checks setup before Candidate recovery or semantic completions', async () => {
    const root = await workspace();
    await setupFresh(root);
    const managed = path.join(root, '.xirang');
    await writeProjectModel(root, minimalModel({ elements: [{
      identity: 'scoped', definition: 'Keep the confirmed scope.',
      sections: '## Contract\n\n### Section: Confirmed scope\nThe project SHALL retain its scope.',
    }] }));
    const file = 'build-scope.md';
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Keep the confirmed scope.' },
    ] });
    await run(root, ['record', 'create', file, '--from', payload, '--json']);
    await run(root, ['candidate', 'init', '--current']);
    const candidate = path.join(managed, 'candidate');
    await fs.mkdir(path.join(candidate, 'records'));
    await fs.copyFile(path.join(managed, 'records', file), path.join(candidate, 'records', file));
    expect(await run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    const config = path.join(managed, 'config.yaml');
    await fs.rename(config, path.join(root, 'saved-config.yaml'));
    const pending = path.join(managed, '.candidate-promotion-interrupted');
    await fs.mkdir(pending);
    const pendingFile = path.join(pending, 'preserve.txt');
    await fs.writeFile(pendingFile, 'unchanged');

    expect(await run(root, ['__complete', 'contracts'])).toBe('');
    for (const command of [['init', '--clean'], ['promote', '--digest', '0'.repeat(64)], ['status']]) {
      expect((await run(root, ['candidate', ...command, '--json'], 1)).diagnostics[0].code).toBe('WORKSPACE_MISSING');
      expect(await fs.readFile(pendingFile, 'utf8')).toBe('unchanged');
    }
    expect((await run(root, ['candidate', 'check', '--json'], 1)).diagnostics).toMatchObject([{ code: 'WORKSPACE_MISSING' }]);

    await fs.rename(path.join(root, 'saved-config.yaml'), config);
    expect(await run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    const completion = () => runCLI(['__complete', 'contracts'], { cwd: root });
    const invalid = path.join(managed, 'model', 'elements', 'unreadable.md');
    await fs.writeFile(invalid, Buffer.from([0xff]));
    expect(await completion()).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
    await fs.unlink(invalid);
    if (process.platform !== 'win32') {
      const outside = path.join(root, 'outside');
      await fs.mkdir(outside);
      await fs.symlink(outside, invalid);
      expect(await completion()).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
      await fs.unlink(invalid);
      const relationships = path.join(managed, 'model', 'relationships');
      await fs.rename(relationships, path.join(root, 'original-relationships'));
      await fs.symlink(outside, relationships);
      expect(await completion()).toMatchObject({ exitCode: 1, stdout: '', stderr: '' });
      await fs.unlink(relationships);
      await fs.rename(path.join(root, 'original-relationships'), relationships);
    }
    expect(await run(root, ['__complete', 'contracts'])).toContain('scoped\tElement Contract');
    expect((await run(root, ['candidate', 'promote', '--digest', '0'.repeat(64), '--json'], 1)).diagnostics[0].message).toContain('digest mismatch');
    await expect(fs.lstat(pending)).rejects.toMatchObject({ code: 'ENOENT' });
  }, 25_000);

  it('does not use a damaged current Semantic Model as a first Change or Candidate baseline or a Record context', async () => {
    const root = await workspace();
    await setupFresh(root);
    const current = path.join(root, '.xirang/model');
    const candidate = path.join(root, '.xirang/candidate');
    const name = 'initial';
    const file = 'scope.md';
    const text = 'Own the project definition.';
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'change', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: text },
    ] });
    await run(root, ['record', 'create', file, '--from', payload, '--json']);
    await run(root, ['new', 'change', name]);
    await run(root, ['record', 'bind', file, '--change', name, '--json']);
    const added = (unit: string) => `---\noperation: ADDED\n${unit.slice(4)}`;
    await writeChangeDelta(root, name, {
      'proposal.md': '# Replace the published root',
      'metamodel/product.md': added(elementKindUnit({ identity: 'product', root: true })),
      'elements/owner.md': added(elementUnit({ identity: 'owner', kind: 'product', parent: null, definition: text })),
    });
    await run(root, ['candidate', 'init', '--clean', '--json']);
    await writeModel(candidate, minimalModel());
    const { reviewDigest } = await run(root, ['candidate', 'check', '--json']);
    await writeModel(current, minimalModel());
    const unit = path.join(current, 'elements', 'root.md');
    const good = await fs.readFile(unit, 'utf8');
    const malformed = Buffer.from(good.replace(/^(definition: ).+$/m, '$1invalid UTF byte @'), 'utf8');
    malformed[malformed.indexOf('@')] = 0xff;
    const before = await fs.readFile(path.join(root, '.xirang/records', file));

    for (const [code, damage] of [
      ['PROJECT_ROOT_MISSING', null],
      ['UNIT_ENCODING_INVALID', malformed],
    ] as const) {
      if (damage) await fs.writeFile(unit, damage); else await fs.rm(unit);
      expect(currentBaselineDiagnostics(await readCurrentBaseline(root))).toContainEqual(expect.objectContaining({ code }));
      await expect(readRecordSemanticContext(root)).rejects.toMatchObject({ code: 'MODEL_INVALID', message: expect.stringContaining(code) });

      const rejectedCreation = await runCLI(['new', 'change', 'reject-before-write', '--description', 'must not be saved'], { cwd: root });
      expect(rejectedCreation.exitCode).toBe(1);
      expect(rejectedCreation.stderr).toContain(code);
      await expect(fs.lstat(path.join(root, '.xirang', 'changes', 'reject-before-write'))).rejects.toMatchObject({ code: 'ENOENT' });
      const search = await run(root, ['arch', 'search', 'unmatched', '--json'], 1);
      expect(search.diagnostics[0].code).toBe(code);
      const withoutRecords = await run(root, ['status', name, '--no-records', '--json']);
      expect(withoutRecords.targetSource).toBeUndefined();
      const result = await run(root, ['candidate', 'check', '--json'], 1);
      expect(result.diagnostics).toContainEqual(expect.objectContaining({ code, scope: expect.objectContaining({ kind: 'current' }) }));
      expect(result.data?.reviewDigest).toBeUndefined();
      expect((await run(root, ['candidate', 'promote', '--digest', reviewDigest, '--json'], 1)).diagnostics[0].code).toBe(code);
      const changeResult = await run(root, ['check', name, '--json'], 1);
      expect(changeResult.diagnostics).toContainEqual(expect.objectContaining({ code }));
      expect((await run(root, ['record', 'create', 'new.md', '--from', payload, '--json'], 1)).diagnostics[0]).toMatchObject({
        code: 'MODEL_INVALID', message: expect.stringContaining(code),
      });
      expect((await run(root, ['record', 'status', file, '--json'], 1)).diagnostics[0].message).toContain(code);
      expect((await run(root, ['status', name, '--json'])).records).toEqual([{ filename: file }]);
      expect(await fs.readFile(path.join(root, '.xirang/records', file))).toEqual(before);
      await expect(fs.lstat(path.join(root, '.xirang/records/new.md'))).rejects.toMatchObject({ code: 'ENOENT' });
    }
  }, 30_000);

  it('gates current Semantic Model architecture commands and Candidate initialization from it on semantic validity', async () => {
    const root = await workspace();
    await setupFresh(root);
    const managed = path.join(root, '.xirang');
    await writeProjectModel(root, minimalModel({ elements: [{ identity: 'child', kind: 'unknown-kind', parent: 'root' }] }));
    expect(currentBaselineDiagnostics(await readCurrentBaseline(root))).toContainEqual(expect.objectContaining({ code: 'ELEMENT_KIND_UNKNOWN' }));
    for (const args of [
      ['arch', 'search', 'Root', '--json'], ['arch', 'outline'],
      ['arch', 'query', 'root', '--json'], ['arch', 'impact', 'root', '--json'],
      ['arch', 'plan-remove', 'root'],
      ['arch', 'check'],
      ['candidate', 'init', '--current', '--json'],
    ]) {
      const result = await runCLI(args, { cwd: root });
      expect.soft(result.exitCode, args.join(' ')).toBe(1);
      expect.soft(args.includes('--json') ? result.stderr : result.stdout, args.join(' ')).toBe('');
      expect.soft(args.includes('--json') ? result.stdout : result.stderr, args.join(' ')).toContain('ELEMENT_KIND_UNKNOWN');
    }
    await expect(fs.lstat(path.join(managed, 'candidate'))).rejects.toMatchObject({ code: 'ENOENT' });
  }, 30_000);

  it('publishes a first Build through the CLI and preserves the exact reviewed source in history', async () => {
    const root = await workspace();
    await setupFresh(root);
    await expect(fs.access(path.join(root, '.xirang', 'model'))).rejects.toMatchObject({ code: 'ENOENT' });
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'A confirmed project root scope.' },
      { identity: 'future', nature: 'normative', decision: 'pending', content: 'Future independent direction' },
    ] });
    const filename = 'Initial-Build.md';
    expect(await run(root, ['record', 'create', filename, '--from', payload, '--json'])).toBeUndefined();
    const source = path.join(root, '.xirang/records', filename);
    const bytes = await fs.readFile(source);
    expect(bytes.toString()).not.toContain('\r');
    await run(root, ['candidate', 'init', '--clean', '--json']);
    const candidate = path.join(root, '.xirang', 'candidate');
    await writeModel(candidate, {
      elementKinds: [{ identity: 'project', root: true }],
      elements: [{ identity: 'project.root', kind: 'project', parent: null }],
    });
    const definition = path.join(candidate, 'elements', 'project.root.md');
    await fs.writeFile(definition, (await fs.readFile(definition, 'utf8')).replace(/^definition:.*$/m, 'definition: "Cafe\\u0301"'));
    expect((await run(root, ['candidate', 'check', '--json'])).reviewDigest).toBeDefined();
    expect(await fs.readFile(source)).toEqual(bytes);
    await fs.mkdir(path.join(candidate, 'records'));
    await fs.copyFile(source, path.join(candidate, 'records', filename));
    const validation = await run(root, ['candidate', 'check', '--json']);
    expect(validation).toEqual({ valid: true, reviewDigest: expect.stringMatching(/^[a-f0-9]{64}$/) });
    const details = await run(root, ['candidate', 'check', '--comparison', '--json']);
    expect(details.reviewDigest).toBe(validation.reviewDigest);
    expect(details.comparison).toMatchObject({ baseline: 'current', diff: 'available' });
    const rejected = await run(root, ['candidate', 'promote', '--digest', '0'.repeat(64), '--json'], 1);
    expect(rejected.diagnostics[0].message).toMatch(/digest mismatch/i);
    expect(rejected.diagnostics[0].message).toMatch(/no active Build Record was removed/i);
    expect(rejected.diagnostics[0].message).toMatch(/^Cannot promote the Candidate[^\n]*\.$/);
    expect(await fs.readFile(source)).toEqual(bytes);
    const promotion = await run(root, ['candidate', 'promote', '--digest', validation.reviewDigest, '--json']);
    expect(promotion.record).toEqual({ filename, status: 'removed' });
    await expectPublished(root, 'project.root');
    expect(await fs.readFile(path.join(root, promotion.historyPath, 'records', filename))).toEqual(bytes);
    expect(await run(root, ['record', 'list', '--json'])).toEqual({ records: [] });
  });

  it('compares exact CRLF source bytes for promotion and active cleanup', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const file = 'Build.md';
    await createRecord(root, file, { schemaVersion: 5, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Scope.' },
    ] }, await readRecordSemanticContext(root));
    const source = path.join(root, '.xirang', 'records', file);
    const bytes = Buffer.from((await fs.readFile(source, 'utf8')).replace(/\r?\n/g, '\r\n'));
    await fs.writeFile(source, bytes);
    await initializeCandidate(root, { kind: 'current' });
    const snapshots = path.join(root, '.xirang', 'candidate', 'records');
    await fs.mkdir(snapshots);
    await fs.copyFile(source, path.join(snapshots, file));
    const { reviewDigest } = await validateCandidate(root);
    expect(reviewDigest).toBeDefined();
    const result = await promoteCandidate(root, reviewDigest!);
    expect(result.record).toEqual({ filename: file, status: 'removed' });
    expect(await fs.readFile(path.join(root, result.historyPath, 'records', file))).toEqual(bytes);
    await expect(fs.access(source)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('distinguishes empty current Semantic Model queries from a missing identity', async () => {
    const root = await workspace();
    await fs.mkdir(path.join(root, '.xirang'));
    await fs.writeFile(path.join(root, '.xirang', 'config.yaml'), 'schema: semantic-model\n');
    const searchArgs = ['arch', 'search', 'unmatched', '--json'];
    const search = await runCLI(searchArgs, { cwd: root });
    expect(search.exitCode).toBe(0);
    expect(JSON.parse(search.stdout)).toMatchObject({ success: true, data: { matches: [] }, diagnostics: [
      { code: 'MODEL_EMPTY', level: 'info', scope: { kind: 'model', ref: 'current' } },
    ] });
    expect(await run(root, ['arch', 'outline', '--json'])).toMatchObject({ elements: [], counts: { elements: 0 } });
    expect(await run(root, ['arch', 'check', '--json'])).toMatchObject({ valid: true });
    for (const args of [['query', 'not-found'], ['impact', 'not-found'], ['plan-remove', 'not-found']]) {
      expect((await run(root, ['arch', ...args, '--json'], 1)).diagnostics[0]).toMatchObject({ code: 'ELEMENT_UNKNOWN', scope: { ref: 'not-found' } });
    }
    const placeholder = path.join(root, '.xirang', 'model', 'relationships', '.gitkeep');
    await fs.mkdir(path.dirname(placeholder), { recursive: true });
    await fs.writeFile(placeholder, '');
    expect(JSON.parse((await runCLI(searchArgs, { cwd: root })).stdout)).toEqual(JSON.parse(search.stdout));
  });

  it('records, checks, and delivers the first Change without a prior Build', async () => {
    const root = await workspace();
    await setupFresh(root);
    const current = path.join(root, '.xirang', 'model');
    const name = 'first-model';
    const id = 'usbipd-auto';
    const filename = 'root.md';
    const entry = { identity: 'first-root', nature: 'normative', decision: 'accepted', content: 'Own the project definition.' };
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'change', entries: [entry], structure: {
      elementKinds: [{ identity: 'product', contract: 'optional', root: true }],
      elements: [{ identity: id, kind: 'product', parent: null, definition: entry.content }],
    } });
    await run(root, ['record', 'create', filename, '--from', payload, '--json']);
    expect((await run(root, ['record', 'show', filename, '--json'])).entries).toEqual([entry]);
    await run(root, ['new', 'change', name]);
    const scaffold = await run(root, ['status', name, '--json']);
    expect(scaffold).not.toHaveProperty('targetSource');
    expect(scaffold.formation).toMatchObject({ status: 'blocked',
      artifacts: expect.arrayContaining([expect.objectContaining({ id: 'semantic-delta', status: 'blocked' })]) });
    await run(root, ['record', 'bind', filename, '--change', name, '--json']);
    const added = (unit: string) => `---\noperation: ADDED\n${unit.slice(4)}`;
    await writeChangeDelta(root, name, {
      'proposal.md': '## Why\n\nDefine the new project.\n\n## What Changes\n\n- Introduce its root.\n',
      'metamodel/product.md': added(elementKindUnit({ identity: 'product', root: true })),
      [`elements/${id}.md`]: added(elementUnit({ identity: id, kind: 'product', parent: null, definition: entry.content })),
    });
    await run(root, ['check', name, '--json']);
    const status = await run(root, ['status', name, '--files', '--json']);
    expect(status).toMatchObject({ records: [{ filename }] });
    const placeholder = path.join(current, 'relationships', '.gitkeep');
    await fs.mkdir(path.dirname(placeholder), { recursive: true });
    await fs.writeFile(placeholder, '');
    expect(await run(root, ['status', name, '--json'])).toMatchObject({ records: [{ filename }] });
    await fs.rm(current, { recursive: true });
    const source = status.formation.artifacts.find((artifact: { id: string }) => artifact.id === 'semantic-delta');
    expect(source.outputs).toEqual(expect.arrayContaining([
      path.join('.xirang', 'changes', name, 'elements', `${id}.md`).split(path.sep).join('/'),
      path.join('.xirang', 'changes', name, 'metamodel', 'product.md').split(path.sep).join('/'),
    ]));
    expect(await run(root, ['status', name])).not.toContain('Target source:');
    const competingRoot = path.join(root, '.xirang', 'changes', name, 'elements', 'another.md');
    await fs.writeFile(competingRoot, added(elementUnit({ identity: 'another', kind: 'product', parent: null })));
    expect(await run(root, ['status', name, '--json'])).toMatchObject({
      records: [{ filename }],
    });
    expect((await run(root, ['check', name, '--json'], 1)).diagnostics).toContainEqual(expect.objectContaining({ code: 'PROJECT_ROOT_DUPLICATE' }));
    await fs.rm(competingRoot);
    await expect(fs.access(current)).rejects.toMatchObject({ code: 'ENOENT' });
    const git = (...args: string[]) => {
      const proc = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
      expect(proc.status, proc.stderr).toBe(0);
      return proc.stdout.trim();
    };
    git('init');
    git('config', 'user.name', 'Test');
    git('config', 'user.email', 'test@example.com');
    git('add', '.');
    git('commit', '-m', 'Prepare first delivery');
    const deliver = (change: string) => spawnSync(process.execPath, [cli, 'archive', change, '--yes', '--json'], { cwd: root, encoding: 'utf8' });
    const archived = deliver(name);
    expect(archived.status, archived.stderr).toBe(0);
    expect(JSON.parse(archived.stdout).data).toMatchObject({ movedRecords: [filename] });
    expect(JSON.parse(archived.stdout).data).not.toHaveProperty('archiveCommit');
    git('add', '-A', '--', '.xirang');
    git('commit', '-m', 'Deliver first model');
    await expectPublished(root, id);
    const snapshot = await run(root, ['arch', 'outline', '--json']);
    expect(snapshot.elements).toMatchObject([{ identity: id }]);
    const search = await runCLI(['arch', 'search', 'unmatched', '--json'], { cwd: root });
    expect(search.exitCode).toBe(0);
    expect(JSON.parse(search.stdout)).toEqual(expect.objectContaining({ data: expect.objectContaining({ matches: [] }) }));
    expect(JSON.parse(search.stdout)).not.toHaveProperty('diagnostics');
    await run(root, ['new', 'change', name]);
    expect((await run(root, ['status', name, '--json'])).targetSource).toBeUndefined();
  });

  it('rejects a linked Build snapshot before reading it', async context => {
    if (process.platform === 'win32') return context.skip();
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    await run(root, ['candidate', 'init', '--current']);
    const records = path.join(root, '.xirang', 'candidate', 'records');
    await fs.mkdir(records);
    await fs.symlink(path.join(root, 'missing'), path.join(records, 'Source.md'));
    const result = await validateCandidate(root);
    expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'CANDIDATE_SYMLINK_UNSUPPORTED', path: 'records/Source.md' }));
    expect(result.reviewDigest).toBeUndefined();
  });

  it('preserves a legacy Kind in the Record and its history, but only checks effective commitments', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const filename = 'legacy.md';
    const kindPath = path.join(root, '.xirang', 'model', 'metamodel', 'capability.md');
    const kind = '---\nentity: element-kind\nidentity: capability\ncontract: required\ncontractFormat: business-specification\n---\n';
    await fs.writeFile(kindPath, kind);
    const context = await readRecordSemanticContext(root);
    const file = path.join(root, '.xirang', 'records', filename);
    await fs.mkdir(path.dirname(file));
    const legacy = [
      '---', 'entity: decision-record', `semanticModelFingerprint: ${context.semanticModelFingerprint}`, '---',
      'schemaVersion: 5', 'context: change', 'structure:', '  elementKinds:', '    - identity: capability',
      '      contract: required', '      contractFormat: business-specification',
      '',
    ].join('\n');
    await fs.writeFile(file, legacy);
    expect(await run(root, ['record', 'status', filename, '--json'])).toMatchObject({ filename, modelChanged: false });
    expect(await run(root, ['record', 'check', filename, '--structure', '--json'])).toMatchObject({ valid: true, derived: [{ status: 'unchanged' }] });
    expect(await fs.readFile(file, 'utf8')).toBe(legacy);
    await writeChangeDelta(root, 'compat', { 'proposal.md': '# Compatibility\n', '.delta-noop': '' });
    await run(root, ['record', 'bind', filename, '--change', 'compat', '--json']);
    expect(await fs.readFile(file, 'utf8')).toBe(legacy.replace('---\n', '---\nchange: compat\n'));
    const patch = await input(root, 'patch.json', {
      entries: { upsert: [{ identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Keep this policy.' }] },
    });
    const updated = await run(root, ['record', 'update', filename, '--from', patch, '--diff', '--json']);
    expect(updated).toMatchObject({ derived: [{ status: 'unchanged' }], diff: { structure: { modified: [] } } });
    expect((await run(root, ['record', 'show', filename, '--json'])).structure.elementKinds).toEqual([
      { identity: 'capability', contract: 'required', contractFormat: 'business-specification' },
    ]);
    await fs.writeFile(kindPath, kind.replace(/^contractFormat:.*\n/m, ''));
    expect(await run(root, ['record', 'status', filename, '--json'])).toEqual({ filename, modelChanged: false });
    await run(root, ['check', 'compat', '--json']);
    await fs.writeFile(kindPath, kind.replace('required', 'optional'));
    expect(await run(root, ['record', 'status', filename, '--json'])).toEqual({ filename, modelChanged: true });
    const conflict = await run(root, ['check', 'compat', '--json'], 1);
    expect(conflict.diagnostics).toMatchObject([{ code: 'RECORD_STRUCTURE_MISMATCH', message: expect.stringContaining('capability.contract:') }]);
  });

  it('keeps the Record baseline portable across collation locales without masking a semantic edit', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel({ elementKinds: [{ identity: 'aardvark' }] }));
    const payload = await input(root, 'build.json', { schemaVersion: 5, context: 'build', entries: [
      { identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Keep the root.' },
    ] });
    const record = (locale: string, op: string, ...args: string[]) => JSON.parse(execFileSync(process.execPath,
      [cli, 'record', op, 'scope.md', ...args, '--json'], {
        cwd: root, encoding: 'utf8', env: { ...process.env, LC_ALL: locale, LANG: locale },
      }));
    expect(record('en_US.UTF-8', 'create', '--from', payload).success).toBe(true);
    expect(record('da_DK.UTF-8', 'status').data.modelChanged).toBe(false);
    await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'), elementUnit({ identity: 'root', parent: null, kind: 'project', definition: 'Changed.' }));
    expect(record('da_DK.UTF-8', 'check').data.checks.modelChanged).toBe(true);
  });

  it('captures the project checkout, not the invoking checkout, and compares uncommitted semantics independently of HEAD', async () => {
    const repo = await workspace();
    const root = path.join(repo, 'second checkout');
    const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();
    git(repo, 'init', '-q');
    git(repo, 'config', 'user.name', 'Test');
    git(repo, 'config', 'user.email', 'test@example.com');
    git(repo, 'commit', '--allow-empty', '-qm', 'base');
    git(repo, 'worktree', 'add', '-q', '--detach', root);
    git(root, 'commit', '--allow-empty', '-qm', 'second checkout');
    const baseCommit = git(root, 'rev-parse', 'HEAD');
    await writeProjectModel(root, minimalModel());
    const filename = 'scope.md';
    const entry = { identity: 'A', nature: 'normative', decision: 'accepted', content: 'First' } as const;
    await createRecord(root, filename, { schemaVersion: 5, context: 'change', entries: [entry] }, await readRecordSemanticContext(root));
    const status = () => run(root, ['record', 'status', filename, '--json']);
    git(root, 'commit', '--allow-empty', '-qm', 'code only');
    expect(await status()).toEqual({ filename, modelChanged: false, baseCommit });
    const model = path.join(root, '.xirang/model/elements/root.md');
    await fs.writeFile(model, elementUnit({ identity: 'root', parent: null, kind: 'project', definition: 'Working tree.' }));
    expect(await status()).toEqual({ filename, modelChanged: true, baseCommit });
    const refresh = (input: string) => spawnSync(process.execPath, [cli, 'record', 'update', filename, '--refresh-baseline', '--json'], {
      cwd: root, input, encoding: 'utf8', timeout: 10000,
      env: { ...process.env, GIT_DIR: path.join(repo, '.git'), GIT_WORK_TREE: repo },
    });
    expect(refresh('entries: [').status).toBe(1);
    expect(await status()).toEqual({ filename, modelChanged: true, baseCommit });
    const next = { ...entry, identity: 'B' };
    const updated = refresh(JSON.stringify({ entries: { upsert: [next] } }));
    expect(updated.status, updated.stdout).toBe(0);
    expect(await status()).toEqual({ filename, modelChanged: false, baseCommit: git(root, 'rev-parse', 'HEAD') });
    expect((await run(root, ['record', 'show', filename, '--json'])).entries).toEqual([entry, next]);
    const noHead = await workspace();
    git(noHead, 'init', '-q');
    await fs.cp(path.join(root, '.xirang'), path.join(noHead, '.xirang'), { recursive: true });
    const patch = await input(noHead, 'patch.json', { entries: { remove: ['B'] } });
    await run(noHead, ['record', 'update', filename, '--from', patch, '--refresh-baseline', '--json']);
    expect(await run(noHead, ['record', 'status', filename, '--json'])).toEqual({ filename, modelChanged: false });
    const file = path.join(root, '.xirang/records', filename);
    const before = await fs.readFile(file);
    await fs.writeFile(model, '---\ninvalid: [\n');
    const failed = await run(root, ['record', 'check', filename, '--json'], 1);
    expect(failed.data.checks).toEqual({ format: 'passed', structure: 'not-run' });
    expect(failed.diagnostics[0].code).toBe('MODEL_INVALID');
    expect(refresh('').status).toBe(1);
    expect(await fs.readFile(file)).toEqual(before);
  });

  it('keeps the reminder through edits and binding until explicit review', async () => {
    const root = await workspace();
    await writeProjectModel(root, minimalModel());
    const filename = 'root-scope.md';
    const entries = [{ identity: 'boundary', nature: 'normative', decision: 'accepted', content: 'Target root boundary.' }];
    const payload = await input(root, 'payload.json', { schemaVersion: 5, context: 'change', entries });
    await run(root, ['record', 'create', filename, '--from', payload, '--json']);
    await fs.writeFile(path.join(root, '.xirang/model/elements/root.md'), elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Concurrent definition.' }));
    const changed = async () => (await run(root, ['record', 'status', filename, '--json'])).modelChanged;
    expect(await changed()).toBe(true);
    const patch = await input(root, 'patch.json', { entries: { upsert: [{ ...entries[0], identity: 'additional' }] } });
    expect(await run(root, ['record', 'update', filename, '--from', patch, '--json'])).toBeUndefined();
    expect(await changed()).toBe(true);
    expect(await run(root, ['record', 'check', filename, '--json'])).toMatchObject({ valid: true, checks: { modelChanged: true } });
    await writeChangeDelta(root, 'root-change', {
      'proposal.md': '## Why\n\nThe confirmed root definition becomes canonical.\n\n## What Changes\n\n- Update root scope.\n',
      'elements/root.md': `---\noperation: MODIFIED\n${elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Target root definition.' }).slice(4)}`,
    });
    await run(root, ['record', 'bind', filename, '--change', 'root-change', '--json']);
    expect(await changed()).toBe(true);
    const refresh = spawnSync(process.execPath, [cli, 'record', 'update', filename, '--refresh-baseline', '--diff', '--json'], { cwd: root, input: '', encoding: 'utf8', timeout: 10000 });
    expect(refresh.status, refresh.stderr || refresh.stdout).toBe(0);
    expect(JSON.parse(refresh.stdout).data).toEqual({
      diff: { entries: { added: [], modified: [], removed: [] }, structure: { added: [], modified: [], withdrawn: [] } },
      derived: [],
    });
    expect(await changed()).toBe(false);
    expect(await run(root, ['record', 'list', '--json'])).toEqual({ records: [{ filename, context: 'change', binding: { state: 'bound', change: 'root-change' }, entries: { accepted: 2, excluded: 0, pending: 0 } }] });
    const status = () => run(root, ['status', 'root-change', '--no-quality', '--json']);
    const before = await status();
    expect(before.records).toEqual([{ filename }]);
    expect((await listBoundRecords(root, 'root-change')).map(r => r.filename)).toEqual([filename]);
    const current = path.join(root, '.xirang', 'model', 'elements', 'root.md');
    const baseline = await fs.readFile(current);
    await fs.writeFile(current, elementUnit({ identity: 'root', kind: 'project', parent: null, title: 'Root', definition: 'Further related drift.' }));
    expect((await status()).records).toEqual([{ filename }]);
    await fs.writeFile(current, baseline);
    const { records: _records, ...artifactsOnly } = before;
    expect(await run(root, ['status', 'root-change', '--no-quality', '--no-records', '--json'])).toEqual(artifactsOnly);
    await run(root, ['check', 'root-change', '--json']);
  });

  it('transfers both bound Records, archives at the original Exchange and merges a separate delivery commit', async () => {
    const root = await workspace();
    const destination = await workspace();
    const git = (...args: string[]) => {
      const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
      expect(result.status, result.stderr).toBe(0);
      return result.stdout.trim();
    };
    const work = (...args: string[]) => git('-C', destination, ...args);
    git('init', '-qb', 'main');
    git('config', 'user.name', 'Test');
    git('config', 'user.email', 'test@example.com');
    await setupFresh(root);
    await writeProjectModel(root, minimalModel());
    const change = 'root-change';
    const dir = path.join('.xirang', 'changes', change);
    const relative = (name: string) => `.xirang/records/${name}`;
    const names = ['A.md', 'B.md'];
    await fs.writeFile(path.join(root, '.gitignore'), relative('B.md') + '\n');
    await fs.writeFile(path.join(root, '.gitattributes'), '.xirang/** -text\n');
    const context = await readRecordSemanticContext(root);
    for (const file of [...names, 'C.md']) {
      await createRecord(root, file, { schemaVersion: 5, context: 'change', entries: [
        { identity: 'scope', nature: 'normative', decision: 'accepted', content: `Scope ${file}` },
      ] }, context);
    }
    const other = await fs.readFile(path.join(root, relative('C.md')));
    await fs.writeFile(path.join(root, 'D.txt'), 'original');
    git('add', '.');
    git('commit', '-qm', 'Source');
    const base = git('rev-parse', 'HEAD');
    expect(git('ls-files', '--', ...names.map(relative))).toBe(relative('A.md'));
    expect(git('check-ignore', relative('B.md'))).toBe(relative('B.md'));
    await fs.writeFile(path.join(root, 'D.txt'), 'not transferred');
    await writeChangeDelta(root, change, {
      'proposal.md': '## Why\n\nDefine the root.\n\n## What Changes\n\n- Update root.\n',
      'elements/root.md': `---\noperation: MODIFIED\n${elementUnit({ identity: 'root', kind: 'project', parent: null, definition: 'A confirmed boundary.' }).slice(4)}`,
    });
    for (const name of names) await bindRecord(root, name, change);
    const bytes = await Promise.all(names.map(file => fs.readFile(path.join(root, relative(file)))));
    const bindings = async (cwd: string) => (await run(cwd, ['status', change, '--json'])).records;
    const source = await bindings(root);
    expect(source).toEqual(names.map(filename => ({ filename })));
    expect((await loadHooks(root, 'apply.before')).sections.get('apply.before')).toMatchObject([{ source: 'git' }]);
    git('worktree', 'add', '-qb', change, destination, 'HEAD');
    expect(work('status', '--porcelain')).toBe('');
    expect(work('rev-parse', 'HEAD')).toBe(base);
    await fs.cp(path.join(root, dir), path.join(destination, dir), { recursive: true });
    for (const file of names.map(relative)) await fs.copyFile(path.join(root, file), path.join(destination, file));
    const baseline = await run(destination, ['quality', 'baseline', change, '--exchange-root', root, '--json']);
    expect(baseline).toEqual({ baseCommit: base, branchName: change, checkoutRoot: destination });
    const exchange = path.join(root, '.xirang', 'exchange');
    await fs.writeFile(path.join(exchange, change, 'proof.txt'), 'original evidence');
    await expect(fs.access(path.join(destination, '.xirang', 'exchange', change))).rejects.toMatchObject({ code: 'ENOENT' });
    work('add', '--', dir, relative('A.md'));
    work('commit', '-qm', 'Transfer');
    expect(await bindings(destination)).toEqual(source);
    for (const [i, file] of names.entries()) expect(await fs.readFile(path.join(destination, relative(file)))).toEqual(bytes[i]);
    git('restore', '--source=HEAD', '--staged', '--worktree', '--', relative('A.md'));
    await fs.rm(path.join(root, relative('B.md')));
    await fs.rm(path.join(root, dir), { recursive: true });
    await fs.writeFile(path.join(destination, dir, '.git-isolation.json'), JSON.stringify({ method: 'worktree', originalBranch: 'main', sourceRoot: root }));
    work('add', '--', dir);
    work('commit', '-qm', 'Worktree isolation');
    const before = work('rev-parse', 'HEAD');
    const response = await runCLI(['archive', change, '--yes', '--json'], { cwd: destination,
      env: { XDG_CONFIG_HOME: path.join(destination, 'config-home') } });
    expect(response).toMatchObject({ exitCode: 0, stderr: '' });
    const { data: result, guidance } = JSON.parse(response.stdout);
    expect(result.movedRecords).toEqual(names);
    expect(result).not.toHaveProperty('hooks');
    expect(guidance).toEqual([{ point: 'archive.after', sections: [
      { source: 'git', kind: 'extension', content: expect.any(String) },
    ] }]);
    expect(result).not.toHaveProperty('archiveCommit');
    expect(work('rev-parse', 'HEAD')).toBe(before);
    expect((await readCurrentBaseline(destination)).parsed.model.elements[0].declaration.definition).toBe('A confirmed boundary.');
    expect(await fs.readFile(path.join(exchange, 'archive', path.basename(result.archive), 'proof.txt'), 'utf8')).toBe('original evidence');
    await expect(fs.access(path.join(exchange, change))).rejects.toMatchObject({ code: 'ENOENT' });
    work('add', '-u', '--', '.xirang');
    work('add', '-f', '--', result.archive);
    work('commit', '-qm', 'Archive and apply target model');
    expect(work('rev-parse', 'HEAD^')).toBe(before);
    expect(work('diff', 'HEAD^', 'HEAD', '--no-renames', '--diff-filter=D', '--name-only', '--', '.xirang/records')).toBe(relative('A.md'));
    git('merge', '--ff-only', change);
    expect(git('rev-parse', 'HEAD')).toBe(work('rev-parse', 'HEAD'));
    git('worktree', 'remove', destination);
    await expect(fs.access(destination)).rejects.toMatchObject({ code: 'ENOENT' });
    for (const [i, file] of names.entries()) {
      expect(await fs.readFile(path.join(root, result.archive, 'records', file))).toEqual(bytes[i]);
      await expect(fs.access(path.join(root, relative(file)))).rejects.toMatchObject({ code: 'ENOENT' });
    }
    expect(await fs.readFile(path.join(root, relative('C.md')))).toEqual(other);
    expect(await fs.readFile(path.join(root, 'D.txt'), 'utf8')).toBe('not transferred');
    expect(git('status', '--porcelain')).toBe('M D.txt');
  });

  it('rejects only the unsupported version without rewriting it or listing retired framing files', async () => {
    const root = await workspace();
    const records = path.join(root, '.xirang', 'records');
    const framing = path.join(root, '.xirang', 'framing');
    await fs.mkdir(records, { recursive: true });
    await fs.mkdir(framing);
    const file = path.join(records, 'old.md');
    const valid = recordTemplate('document');
    await fs.writeFile(path.join(framing, 'legacy.md'), valid);
    await fs.writeFile(file, valid);
    expect(await run(root, ['record', 'list', '--json'])).toEqual({ records: [{ filename: 'old.md', context: 'change', binding: { state: 'unbound' }, entries: { accepted: 0, excluded: 0, pending: 1 } }] });
    const unsupported = Buffer.from(valid.replace('schemaVersion: 5', 'schemaVersion: 3'));
    await fs.writeFile(file, unsupported);
    expect((await run(root, ['record', 'list', '--json'], 1)).diagnostics[0]).toMatchObject({
      code: 'RECORD_VERSION_UNSUPPORTED', message: expect.stringContaining('old.md'),
    });
    expect(await fs.readFile(file)).toEqual(unsupported);
  });

  it('rejects retired commands as unknown', async () => {
    const root = await workspace();
    for (const args of [['framing', 'list'], ['record', 'coverage', 'design.md'], ['record', 'consume', 'design.md', '--candidate']]) {
      const legacy = await runCLI(args, { cwd: root });
      expect(legacy.exitCode).toBe(1);
      expect(legacy.stderr).toMatch(new RegExp(`unknown command [\`]${args[0] === 'record' ? args[1] : args[0]}\\b`, 'i'));
    }
  });
});

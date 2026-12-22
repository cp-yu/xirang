import { inspectCanonicalText } from '../../src/core/candidate/canonical.js';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { writeModel, writeProjectModel } from '../helpers/model-fixture.js';
import { initializeCandidate } from '../../src/core/candidate/workspace.js';
import { validateCandidate } from '../../src/core/candidate/validator.js';
import { promoteCandidate } from '../../src/core/candidate/promotion.js';
import { runCLI } from '../helpers/run-cli.js';
import { parseSemanticModel } from '../../src/core/model/parser.js';
import { createRecord } from '../../src/core/record/workspace.js';
import { readRecordSemanticContext } from '../../src/core/record/validator.js';
import { semanticModelFingerprint } from '../../src/core/semantic-diff.js';

async function readTree(root: string): Promise<Map<string, Buffer>> {
  const files = new Map<string, Buffer>();
  const visit = async (directory: string): Promise<void> => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(target);
      else if (entry.isFile()) files.set(path.relative(root, target), await fs.readFile(target));
    }
  };
  await visit(root);
  return files;
}

describe('Candidate validation', () => {
  let root: string;
  let candidate: string;

  beforeEach(async () => {
    root = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-validate-'));
    await writeProjectModel(root, {
      elementKinds: [{ identity: 'project', root: true }],
      elements: [{ identity: 'project.root', kind: 'project', parent: null, definition: 'Candidate validation test project.' }],
    });
    await initializeCandidate(root, { kind: 'current' });
    candidate = path.join(root, '.xirang', 'candidate');
  });

  afterEach(async () => {
    await fs.rm(root, { recursive: true, force: true });
  });

  it('rejects a Candidate whose metamodel has no Project Root instance', async () => {
    await fs.rm(path.join(candidate, 'elements', 'project.root.md'));
    const result = await validateCandidate(root);
    expect(result.valid).toBe(false);
    expect(result.reviewDigest).toBeUndefined();
    expect(result.diagnostics.map(issue => issue.code)).toEqual(['PROJECT_ROOT_MISSING']);
  });

  it('returns a deterministic digest and promotion diff for a valid Candidate', async () => {
    const first = await validateCandidate(root);
    const second = await validateCandidate(root);

    const text = await runCLI(['candidate', 'check'], { cwd: root });
    expect(text.stdout.trim().split('\n')).toEqual(['valid', `reviewDigest ${first.reviewDigest}`]);
    const json = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(JSON.parse(json.stdout).data).toEqual({ valid: true, reviewDigest: first.reviewDigest });
    expect(first.valid).toBe(true);
    expect(first.diagnostics).toEqual([]);
    expect(first.reviewDigest).toMatch(/^[a-f0-9]{64}$/);
    expect(second.reviewDigest).toBe(first.reviewDigest);
    expect(first.comparison).toEqual({
      baseline: 'current',
      diff: 'available',
      semanticModelFingerprint: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    expect(first.diff?.summary.total).toBe(0);
    expect(first.inventory.partitions).toEqual({
      metamodel: [
        'metamodel/project.md',
      ],
      elements: ['elements/project.root.md'],
      relationships: [],
    });
  });

  async function provenance() {
    const record = await createRecord(root, 'source.md', {
      schemaVersion: 5, context: 'build',
      entries: [{ identity: 'scope', nature: 'normative', decision: 'accepted', content: 'Preserve the confirmed exception.' }],
    }, await readRecordSemanticContext(root));
    const directory = path.join(candidate, 'records');
    await fs.mkdir(directory);
    return { record, sourcePath: path.join(directory, 'Source.md') };
  }

  it.each(['a.md', 'bad name.md', '.hidden.md', 'source.json'])('rejects nested or invalid Record entries (%s)', async name => {
    const before = await validateCandidate(root);
    const { sourcePath, record } = await provenance();
    const file = path.join(path.dirname(sourcePath), name);
    if (name === 'a.md') await fs.mkdir(file);
    else await fs.writeFile(file, record.bytes);
    const result = await validateCandidate(root);
    expect(result.valid).toBe(false);
    expect(result.reviewDigest).toBeUndefined();
    await expect(promoteCandidate(root, before.reviewDigest!)).rejects.toThrow();
  });

  it.each(['.draft.md', 'elements/.draft.md', 'metamodel/.draft/unit.md'])('rejects unreviewed hidden entries at %s', async name => {
    const before = await validateCandidate(root);
    const file = path.join(candidate, name);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, 'draft\n');
    const result = await validateCandidate(root);
    expect(result.valid).toBe(false);
    expect(result.reviewDigest).toBeUndefined();
    await expect(promoteCandidate(root, before.reviewDigest!)).rejects.toThrow(/validation failed/);
  });

  it('includes existing partition placeholders in the digest without parsing them as units', async () => {
    const before = await validateCandidate(root);
    const placeholder = path.join(candidate, 'relationships', '.gitkeep');
    await fs.writeFile(placeholder, '');
    const after = await validateCandidate(root);
    expect(after.valid).toBe(true);
    expect(after.reviewDigest).not.toBe(before.reviewDigest);
    await fs.writeFile(placeholder, 'keep\n');
    await expect(promoteCandidate(root, after.reviewDigest!)).rejects.toThrow(/digest mismatch/);
  });

  it.each(['record-source.md', 'record-coverage.json'])('rejects retired root file %s', async name => {
    await fs.writeFile(path.join(candidate, name), 'legacy\n');
    expect((await validateCandidate(root)).diagnostics).toContainEqual(expect.objectContaining({ code: 'CANDIDATE_FILE_UNEXPECTED', path: name }));
  });

  it('rejects a linked workspace before reading or recovering Candidate state', async context => {
    if (process.platform === 'win32') return context.skip();
    const { record, sourcePath } = await provenance();
    await fs.writeFile(sourcePath, record.bytes);
    const { reviewDigest } = await validateCandidate(root);
    expect(reviewDigest).toBeDefined();
    const pending = path.join(root, '.xirang', '.candidate-promotion-untouched');
    await fs.mkdir(pending);
    await fs.writeFile(path.join(pending, 'sentinel'), 'Leave recovery alone.');
    const before = await readTree(root);
    const alias = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-candidate-alias-'));
    try {
      await fs.symlink(path.join(root, '.xirang'), path.join(alias, '.xirang'), 'dir');
      const validation = await runCLI(['candidate', 'check', '--json'], { cwd: alias });
      expect(validation.exitCode).toBe(1);
      expect(JSON.parse(validation.stdout).data).toBeUndefined();
      expect(JSON.parse(validation.stdout)).toMatchObject({ diagnostics: [expect.objectContaining({ code: 'MANAGED_PATH_UNSAFE', scope: expect.objectContaining({ file: path.join(await fs.realpath(alias), '.xirang') }) })] });
      const promotion = await runCLI(['candidate', 'promote', '--digest', reviewDigest!, '--json'], { cwd: alias });
      expect(promotion.exitCode).toBe(1);
      expect(JSON.parse(promotion.stdout).data).toBeUndefined();
      expect(JSON.parse(promotion.stdout).diagnostics[0]).toMatchObject({ code: 'MANAGED_PATH_UNSAFE', message: expect.stringContaining('.xirang') });
      expect(await readTree(root)).toEqual(before);
    } finally {
      await fs.rm(alias, { recursive: true, force: true });
    }
  });

  it.each(['alias', 'field', 'syntax', 'encoding', 'delimiter', 'missing delimiter'])('preserves only verified Record positions through Candidate validation and promotion (%s)', async fault => {
    const { record, sourcePath } = await provenance();
    await fs.writeFile(sourcePath, record.bytes);
    const digest = (await validateCandidate(root)).reviewDigest!;
    const lines = record.bytes.toString('utf8').split('\n');
    const index = lines.findIndex(line => line.includes('decision: accepted'));
    expect(index).toBeGreaterThan(0);
    let line: number | undefined = index + 1;
    if (fault === 'alias') {
      lines[index] = '    decision: *unknown';
      line = undefined;
    } else if (fault === 'delimiter') {
      lines[3] = '---oops';
      line = 4;
    } else if (fault === 'missing delimiter') {
      const closing = lines.indexOf('---', 1);
      expect(closing).toBeGreaterThan(0);
      lines.splice(closing, 1);
      line = closing + 1;
    } else if (fault === 'syntax') lines[index] = '\tdecision: accepted';
    else lines[index] = '    decision: invalid';
    const bytes = Buffer.from(lines.join('\r\n'));
    if (fault === 'encoding') bytes[bytes.indexOf('decision: invalid')] = 0xff;
    await fs.writeFile(sourcePath, bytes);
    const before = await readTree(root);
    const json = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(json).toMatchObject({ exitCode: 1, stderr: '' });
    const [issue] = JSON.parse(json.stdout).diagnostics;
    expect(issue).toMatchObject({ code: 'CANDIDATE_RECORD_SOURCE_INVALID', scope: { file: 'records/Source.md' },
      repair: { templatePath: expect.stringContaining('record.md') } });
    expect(issue.location).toBeUndefined();
    expect(issue.scope.line).toBe(line);
    const prefix = 'candidate:records/Source.md' + (line === undefined ? '' : ':' + line) + ': CANDIDATE_RECORD_SOURCE_INVALID:';
    const text = await runCLI(['candidate', 'check'], { cwd: root });
    expect(text.stderr).toContain(prefix);
    await expect(promoteCandidate(root, digest)).rejects.toThrow(prefix);
    expect(await readTree(root)).toEqual(before);
  });

  it.each([
    ['a retired entity', 'entity: confirmed-design-record'],
    ['an undeclared field', 'slug: library\nentity: decision-record'],
  ])('rejects Candidate provenance with %s and points to the Record template', async (_, header) => {
    const { record, sourcePath } = await provenance();
    await fs.writeFile(sourcePath, record.bytes);
    const reviewed = await validateCandidate(root);
    expect(reviewed).toMatchObject({ valid: true, reviewDigest: expect.any(String) });
    const old = record.bytes.toString('utf8').replace('entity: decision-record', header);
    await fs.writeFile(sourcePath, old);
    const before = await readTree(root);
    const result = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(result).toMatchObject({ exitCode: 1, stderr: '' });
    const [issue] = JSON.parse(result.stdout).diagnostics;
    expect(issue).toMatchObject({ code: 'CANDIDATE_RECORD_SOURCE_INVALID', level: 'error', scope: { file: 'records/Source.md', line: 2 } });
    expect(path.basename(issue.repair.templatePath)).toBe('record.md');
    expect(result.stdout).not.toContain('reviewDigest');
    const template = await fs.readFile(issue.repair.templatePath, 'utf8');
    expect(template).toContain('entity: decision-record');
    const text = await runCLI(['candidate', 'check'], { cwd: root });
    expect(text.exitCode).toBe(1);
    expect(text.stderr).toContain(issue.repair.templatePath);
    await expect(promoteCandidate(root, reviewed.reviewDigest!)).rejects.toThrow('CANDIDATE_RECORD_SOURCE_INVALID');
    expect(await readTree(root)).toEqual(before);
  });

  it('validates optional Build provenance read-only and binds exact source bytes to digest', async () => {
    const { record, sourcePath } = await provenance();
    await fs.writeFile(sourcePath, record.bytes);
    const tree = await readTree(root);
    const first = await validateCandidate(root);
    expect(first.valid).toBe(true);
    expect(first.inventory.files).toEqual(expect.arrayContaining(['records/Source.md']));
    expect(first.diff?.summary.total).toBe(0);
    expect((await validateCandidate(root)).reviewDigest).toBe(first.reviewDigest);
    expect(await readTree(root)).toEqual(tree);
    const crlf = record.bytes.toString('utf8').replaceAll('\n', '\r\n');
    await fs.writeFile(sourcePath, crlf);
    const changed = await validateCandidate(root);
    expect(changed.valid).toBe(true);
    expect(changed.reviewDigest).not.toBe(first.reviewDigest);
    const renamed = path.join(candidate, 'records', 'Other.md');
    await fs.rename(sourcePath, renamed);
    const moved = await validateCandidate(root);
    expect(moved.valid).toBe(true);
    expect(moved.reviewDigest).not.toBe(changed.reviewDigest);
    await fs.writeFile(sourcePath, record.bytes);
    const multiple = await validateCandidate(root);
    expect(multiple.reviewDigest).toBeUndefined();
    expect(multiple.diagnostics).toContainEqual(expect.objectContaining({ code: 'CANDIDATE_RECORD_SOURCE_INVALID' }));
  });

  it('does not alias a literal backslash and a directory separator in reviewed paths', async context => {
    if (process.platform === 'win32') return context.skip();
    const dir = path.join(candidate, 'elements');
    await fs.mkdir(path.join(dir, 'nested'));
    await fs.rename(path.join(dir, 'project.root.md'), path.join(dir, 'nested', 'root.md'));
    const withoutSource = await validateCandidate(root);
    await fs.rename(path.join(dir, 'nested', 'root.md'), path.join(dir, 'nested\\root.md'));
    const moved = await validateCandidate(root);
    expect(moved.valid).toBe(true);
    expect(moved.reviewDigest).not.toBe(withoutSource.reviewDigest);
    await expect(promoteCandidate(root, withoutSource.reviewDigest!)).rejects.toThrow(/digest mismatch/i);
  });

  it('ignores legacy Kind metadata in Build commitments and diffs without weakening byte confirmation', async () => {
    const { record, sourcePath } = await provenance();
    const legacy = record.bytes.toString().replace('elementKinds: []',
      'elementKinds:\n    - identity: project\n      contractFormat: business-specification\n      contract: optional');
    await fs.writeFile(sourcePath, legacy);
    const original = await validateCandidate(root);
    expect(original.valid).toBe(true);
    const kind = path.join(candidate, 'metamodel', 'project.md');
    await fs.writeFile(kind, (await fs.readFile(kind, 'utf8')).replace('entity:', 'contractFormat: [custom]\nentity:'));
    const changed = await validateCandidate(root);
    expect(changed.valid).toBe(true);
    expect(changed.diff?.entries).toEqual([]);
    expect(changed.reviewDigest).not.toBe(original.reviewDigest);
    await expect(promoteCandidate(root, original.reviewDigest!)).rejects.toThrow(/digest mismatch/i);
    await fs.writeFile(sourcePath, legacy.replace('contract: optional', 'contract: required'));
    const conflict = await validateCandidate(root);
    expect(conflict.reviewDigest).toBeUndefined();
    expect(conflict.diagnostics).toMatchObject([{ code: 'CANDIDATE_RECORD_STRUCTURE_INVALID', message: expect.stringContaining('project.contract:') }]);
  });

  it('reports confirmed structure differences against the Candidate model', async () => {
    const record = await createRecord(root, 'structure.md', {
      schemaVersion: 5, context: 'build', structure: { elements: [{ identity: 'project.root', definition: 'Confirmed Definition.' }] },
    }, await readRecordSemanticContext(root));
    await fs.mkdir(path.join(candidate, 'records'));
    await fs.writeFile(path.join(candidate, 'records', 'structure.md'), record.bytes);
    const before = await readTree(root);
    const result = await validateCandidate(root);
    expect(result.reviewDigest).toBeUndefined();
    expect(result.diagnostics).toContainEqual(expect.objectContaining({ code: 'CANDIDATE_RECORD_STRUCTURE_INVALID', message: expect.stringContaining('project.root.definition') }));
    expect(await readTree(root)).toEqual(before);
  });

  it.each([
    ['malformed source', 'not a Decision Record\n'],
    ['unsupported source version', 'version'],
    ['wrong formation context', 'context'],
  ])('rejects %s on the CLI without a usable digest', async (_reason, mutation) => {
    const { record, sourcePath } = await provenance();
    await fs.writeFile(sourcePath, mutation === 'version' ? record.bytes.toString('utf8').replace('schemaVersion: 5', 'schemaVersion: 3')
      : mutation === 'context' ? record.bytes.toString('utf8').replace('context: build', 'context: change')
      : mutation);
    const before = await readTree(root);
    const result = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(result.stderr).toBe('');
    expect(result.stdout).toContain('CANDIDATE_RECORD_');
    expect(await readTree(root)).toEqual(before);
  });

  it('compares a Candidate for the first Semantic Model against the empty baseline without writing it', async () => {
    const current = path.join(root, '.xirang', 'model');
    await fs.rm(current, { recursive: true });
    const result = await validateCandidate(root);
    expect(result.valid).toBe(true);
    expect(result.reviewDigest).toMatch(/^[a-f0-9]{64}$/);
    expect(result.comparison).toMatchObject({ baseline: 'current', diff: 'available' });
    expect(result.diff?.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: 'element-declaration', identity: 'project.root', operation: 'ADDED' }),
    ]));
    await expect(fs.lstat(current)).rejects.toMatchObject({ code: 'ENOENT' });
  });

  it('computes the real promotion diff from the current Semantic Model to Candidate', async () => {
    const current = path.join(root, '.xirang', 'model');
    await fs.writeFile(path.join(current, 'metamodel', 'obsolete.md'),
      '---\nentity: element-kind\nidentity: obsolete\ncontract: optional\n---\n');
    await fs.writeFile(path.join(current, 'elements', 'obsolete.md'),
      '---\nentity: element-declaration\nidentity: obsolete\nkind: obsolete\nparent: project.root\ntitle: Obsolete\ndefinition: Old\n---\n');
    await fs.writeFile(path.join(candidate, 'metamodel', 'capability.md'),
      '---\nentity: element-kind\nidentity: capability\ncontract: optional\n---\n');
    await fs.writeFile(path.join(candidate, 'elements', 'added.md'),
      '---\nentity: element-declaration\nidentity: added\nkind: capability\nparent: project.root\ntitle: Added\ndefinition: New\n---\n');
    const projectUnit = path.join(candidate, 'elements', 'project.root.md');
    await fs.writeFile(projectUnit, (await fs.readFile(projectUnit, 'utf8'))
      .replace('Candidate validation test project.', 'Changed candidate validation test project.'));

    const result = await validateCandidate(root);

    expect(result.valid).toBe(true);
    expect(result.comparison).toMatchObject({ baseline: 'current', diff: 'available' });
    const details = await runCLI(['candidate', 'check', '--comparison'], { cwd: root });
    expect(details.exitCode).toBe(0);
    for (const content of ['added', 'project.root', 'obsolete', 'ADDED', 'MODIFIED', 'REMOVED', 'Candidate validation test project.', 'Changed candidate validation test project.']) expect(details.stdout).toContain(content);
    expect(result.diff?.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: 'element-declaration', identity: 'added', operation: 'ADDED' }),
      expect.objectContaining({ kind: 'element-declaration', identity: 'project.root', operation: 'MODIFIED' }),
      expect.objectContaining({ kind: 'element-declaration', identity: 'obsolete', operation: 'REMOVED' }),
    ]));
  });

  it('rejects the retired --details option', async () => {
    const result = await runCLI(['candidate', 'check', '--details', '--json'], { cwd: root });
    expect(result.exitCode).toBe(1);
    expect(JSON.parse(result.stdout).diagnostics[0].code).toBe('ARGUMENT_INVALID');
  });

  it('presents the same directed Relationship in both public comparison formats', async () => {
    const relationship = { source: 'project.root', kind: 'invokes', target: 'cap' };
    await writeModel(candidate, {
      elementKinds: [{ identity: 'capability' }],
      elements: [{ identity: 'cap', parent: 'project.root' }],
      relationshipKinds: [{ identity: 'invokes' }], relationships: [relationship],
    });
    const args = ['candidate', 'check', '--comparison'];
    const json = await runCLI([...args, '--json'], { cwd: root });
    expect(JSON.parse(json.stdout).data.diff).toContainEqual({ entity: 'relationship', operation: 'ADDED', ...relationship });
    expect((await runCLI(args, { cwd: root })).stdout).toContain('project.root --invokes--> cap');
  });

  it('reports Section order changes in the promotion diff', async () => {
    const current = path.join(root, '.xirang', 'model', 'elements', 'project.root.md');
    const candidateUnit = path.join(candidate, 'elements', 'project.root.md');
    const declaration = [
      '---',
      'entity: element-declaration',
      'identity: project.root',
      'kind: project',
      'parent: null',
      'title: Project',
      'definition: Project intent',
      '---',
      '',
      '## Contract',
      '',
    ];
    const first = ['### Section: First', 'The project SHALL do first.', '', '#### First case', '- **WHEN** used', '- **THEN** first holds', ''];
    const second = ['### Section: Second', 'The project SHALL do second.', '', '#### Second case', '- **WHEN** used', '- **THEN** second holds', ''];
    await fs.writeFile(current, [...declaration, ...first, ...second].join('\n'));
    await fs.writeFile(candidateUnit, [...declaration, ...second, ...first].join('\n'));

    const result = await validateCandidate(root);

    expect(result.valid).toBe(true);
    expect(result.diff?.entries).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: 'section', identity: 'project.root#First', operation: 'MODIFIED' }),
      expect.objectContaining({ kind: 'section', identity: 'project.root#Second', operation: 'MODIFIED' }),
    ]));
  });

  it('reports an order change of examples as a Section body change', async () => {
    const current = path.join(root, '.xirang', 'model', 'elements', 'project.root.md');
    const candidateUnit = path.join(candidate, 'elements', 'project.root.md');
    const declaration = [
      '---',
      'entity: element-declaration',
      'identity: project.root',
      'kind: project',
      'parent: null',
      'title: Project',
      'definition: Project intent',
      '---',
      '',
      '## Contract',
      '',
      '### Section: Ordered',
      'The project SHALL preserve example order.',
      '',
    ];
    const one = ['#### One', '- **WHEN** first', '- **THEN** one holds', ''];
    const two = ['#### Two', '- **WHEN** second', '- **THEN** two holds', ''];
    await fs.writeFile(current, [...declaration, ...one, ...two].join('\n'));
    await fs.writeFile(candidateUnit, [...declaration, ...two, ...one].join('\n'));

    const result = await validateCandidate(root);
    const section = result.diff?.entries.find(entry => entry.identity === 'project.root#Ordered');

    expect(result.valid).toBe(true);
    expect(section).toMatchObject({ kind: 'section', operation: 'MODIFIED' });
    expect(section?.children).toEqual([expect.objectContaining({ kind: 'property', identity: 'project.root#Ordered.body', operation: 'MODIFIED' })]);
    expect(JSON.stringify(result.diff)).not.toContain('acceptance-case');

    const cli = await runCLI(['candidate', 'check', '--comparison', '--json'], { cwd: root });
    const entry = JSON.parse(cli.stdout).data.diff.find((item: { identity: string }) => item.identity === 'project.root#Ordered');
    expect(entry.target).toEqual({ title: 'Ordered', body: expect.stringContaining('#### Two\n- **WHEN** second\n- **THEN** two holds\n\n#### One') });
    expect(entry.before.body).toContain('#### One');
    expect(cli.stdout).not.toContain('acceptanceCases');
  });

  it('ignores unordered Kind list permutations in diff and fingerprint', async () => {
    const current = path.join(root, '.xirang', 'model');
    const projectKind = (children: string[]) => [
      '---', 'entity: element-kind', 'identity: project', 'contract: optional', 'root: true', 'children:',
      ...children.map(value => `  - ${value}`), '---', '',
    ].join('\n');
    const capabilityKind = (parents: string[], children: string[]) => [
      '---', 'entity: element-kind', 'identity: capability', 'contract: optional', 'parents:',
      ...parents.map(value => `  - ${value}`), 'children:', ...children.map(value => `  - ${value}`), '---', '',
    ].join('\n');
    const domainKind = ['---', 'entity: element-kind', 'identity: domain', 'contract: optional', 'parents:', '  - project', '---', ''].join('\n');
    const relationKind = (sourceKinds: string[], targetKinds: string[]) => [
      '---', 'entity: relationship-kind', 'identity: invokes', 'sourceKinds:',
      ...sourceKinds.map(value => `  - ${value}`), 'targetKinds:', ...targetKinds.map(value => `  - ${value}`), '---', '',
    ].join('\n');
    const element = ['---', 'entity: element-declaration', 'identity: cap', 'kind: capability', 'parent: project.root', 'title: Cap', 'definition: Cap', '---', ''].join('\n');
    const writes = [
      ['metamodel/project.md', projectKind(['capability', 'domain']), projectKind(['domain', 'capability', 'capability'])],
      ['metamodel/capability.md', capabilityKind(['project', 'domain'], ['project', 'domain']), capabilityKind(['domain', 'project', 'project'], ['domain', 'project', 'domain'])],
      ['metamodel/domain.md', domainKind, domainKind],
      ['metamodel/invokes.md', relationKind(['project', 'capability'], ['capability', 'project']), relationKind(['capability', 'project', 'project'], ['project', 'capability', 'capability'])],
      ['elements/cap.md', element, element],
    ] as const;
    for (const [relative, currentContent, candidateContent] of writes) {
      await fs.mkdir(path.dirname(path.join(current, relative)), { recursive: true });
      await fs.mkdir(path.dirname(path.join(candidate, relative)), { recursive: true });
      await fs.writeFile(path.join(current, relative), currentContent);
      await fs.writeFile(path.join(candidate, relative), candidateContent);
    }

    const result = await validateCandidate(root);
    const currentModel = await parseSemanticModel(current);
    const candidateModel = await parseSemanticModel(candidate);

    expect(result.valid).toBe(true);
    expect(result.diff?.summary.total).toBe(0);
    expect(semanticModelFingerprint(candidateModel.model)).toBe(semanticModelFingerprint(currentModel.model));
  });

  it('keeps the digest stable when the current Semantic Model comparison changes', async () => {
    const before = await validateCandidate(root);
    await fs.rm(path.join(root, '.xirang', 'model'), { recursive: true });
    const after = await validateCandidate(root);
    expect(after.diff!.summary.ADDED).toBeGreaterThan(before.diff!.summary.ADDED);
    expect(after.reviewDigest).toBe(before.reviewDigest);
  });

  it('changes the review digest for a valid edit to the Candidate baseline', async () => {
    const before = await validateCandidate(root);
    const metadataPath = path.join(candidate, 'candidate.yaml');
    const metadata = await fs.readFile(metadataPath, 'utf8');
    await fs.writeFile(metadataPath, metadata.replace('kind: current', 'kind: clean').replace('reference: .xirang', 'reference: null'));

    const after = await validateCandidate(root);

    expect(after.valid).toBe(true);
    expect(after.reviewDigest).not.toBe(before.reviewDigest);
  });

  it('reports metadata YAML positions without quoting input or parsing replacement bytes', async () => {
    const file = path.join(candidate, 'candidate.yaml');
    const prefix = 'key: 甲\n';
    await fs.writeFile(file, prefix + 'key: PRIVATE\n');
    const yaml = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    expect(JSON.parse(yaml.stdout).diagnostics).toMatchObject([{ scope: { file: 'candidate.yaml' }, code: 'CANDIDATE_METADATA_INVALID',
      location: { line: 2, column: 1, offset: Buffer.byteLength(prefix) } }]);
    expect(yaml.stderr).not.toContain('PRIVATE');
    await fs.appendFile(file, Buffer.from([65, 0xff]));
    const invalid = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    const { diagnostics } = JSON.parse(invalid.stdout);
    expect(diagnostics).toMatchObject([{ scope: { file: 'candidate.yaml', line: 3 }, code: 'UNIT_ENCODING_INVALID' }]);
    expect(diagnostics[0]).not.toHaveProperty('location');
  });

  it('rejects malformed or non-canonical lifecycle metadata', async () => {
    await fs.writeFile(path.join(candidate, 'candidate.yaml'), [
      'schemaVersion: 1',
      'createdAt: not-a-date',
      'baseline:',
      '  kind: invalid',
      '  reference: /absolute/source',
      'extra: true',
      '',
    ].join('\n'));

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toContainEqual(expect.objectContaining({
      code: 'CANDIDATE_METADATA_INVALID', path: 'candidate.yaml',
    }));
  });

  it('reports both sources when Candidate and current Semantic Model fail at the same path', async () => {
    const digest = (await validateCandidate(root)).reviewDigest!;
    const file = 'elements/project.root.md';
    await fs.writeFile(path.join(candidate, file), Buffer.from('---\n\xff\n---\n', 'latin1'));
    await fs.writeFile(path.join(root, '.xirang/model', file), Buffer.from('---\n# x\n\xfe\n---\n', 'latin1'));
    const result = await validateCandidate(root);
    expect(result.comparison).toEqual({ baseline: 'invalid', diff: 'unavailable', reason: 'current-model-invalid' });
    const errors = result.diagnostics.filter(item => item.code === 'UNIT_ENCODING_INVALID');
    expect(errors).toMatchObject([
      { path: file, line: 2, repair: { templatePath: expect.stringContaining('model.md') } },
      { path: file, source: 'current', line: 3, repair: { templatePath: expect.stringContaining('model.md') } },
    ]);
    const text = await runCLI(['candidate', 'check'], { cwd: root });
    const promotion = await promoteCandidate(root, digest).catch((error: Error) => error.message);
    for (const message of ['candidate:elements/project.root.md:2', 'current:elements/project.root.md:3', 'model.md']) {
      expect(text.stderr).toContain(message);
      expect(promotion).toContain(message);
    }
    expect(text.stderr + promotion).not.toContain('current:current:');
    await fs.copyFile(path.join(candidate, file), path.join(root, '.xirang/model', file));
    const same = await runCLI(['candidate', 'check', '--json'], { cwd: root });
    const duplicates = JSON.parse(same.stdout).diagnostics.filter((item: { code: string }) => item.code === 'UNIT_ENCODING_INVALID');
    expect(duplicates).toMatchObject([{ scope: { line: 2, kind: 'candidate' } }, { scope: { line: 2, kind: 'current' } }]);
  });

  it.each(['{entity: relationship-kind, identity: uses}', '"entity": relationship-kind\nidentity: uses'])(
    'selects the declared relationship kind template from %s', async header => {
      const unit = 'metamodel/uses.md';
      await fs.writeFile(path.join(candidate, unit), '---\n' + header + '\r\n---');
      const issues = (await validateCandidate(root)).diagnostics.filter(issue => issue.path === unit);
      expect(issues.map(issue => issue.code)).toEqual(['UNIT_FINAL_NEWLINE_INVALID', 'UNIT_LINE_ENDING_INVALID']);
      for (const issue of issues) expect(issue.repair?.templatePath).toContain('model-relationship-kind.md');
    },
  );

  it('retains file and line for model failures in Record and Candidate operations', async () => {
    const digest = (await validateCandidate(root)).reviewDigest!;
    const unit = 'elements/project.root.md';
    const damaged = Buffer.from('---\n\xff\n---\n', 'latin1');
    await fs.writeFile(path.join(candidate, unit), damaged);
    await expect(promoteCandidate(root, digest)).rejects.toThrow('elements/project.root.md:2');
    await fs.rm(candidate, { recursive: true });
    await fs.writeFile(path.join(root, '.xirang/model', unit), damaged);
    await expect(readRecordSemanticContext(root)).rejects.toThrow('elements/project.root.md:2');
    await expect(initializeCandidate(root, { kind: 'current' })).rejects.toThrow('elements/project.root.md:2');
  });

  it.each([
    ['UNIT_LINE_ENDING_INVALID', '\r\n'], ['UNIT_TRAILING_WHITESPACE_INVALID', '  \n'], ['UNIT_FINAL_NEWLINE_INVALID', ''],
    ['UNIT_BOM_UNSUPPORTED', '\uFEFF'], ['UNIT_NORMALIZATION_INVALID', 'e\u0301'],
  ])('repairs canonical model error %s with a canonical template', async (code, value) => {
    const file = path.join(candidate, 'elements/project.root.md');
    const source = await fs.readFile(file, 'utf8');
    const input = code === 'UNIT_BOM_UNSUPPORTED' ? value + source : code === 'UNIT_NORMALIZATION_INVALID' ? source.replace('validation', value) : source.trimEnd() + value;
    await fs.writeFile(file, input);
    const issue = (await validateCandidate(root)).diagnostics.find(item => item.code === code);
    expect(issue?.repair).toMatchObject({ agentPrompt: expect.any(String), templatePath: expect.any(String) });
    expect(inspectCanonicalText(await fs.readFile(issue!.repair!.templatePath))).toEqual([]);
    expect(await fs.readFile(file, 'utf8')).toBe(input);
  });

  it.each([
    ['UNIT_LINE_ENDING_INVALID', 'scope\r\n'], ['UNIT_TRAILING_WHITESPACE_INVALID', 'scope  \n'],
    ['UNIT_FINAL_NEWLINE_INVALID', 'scope'], ['UNIT_BOM_UNSUPPORTED', '\uFEFFscope\n'],
    ['UNIT_NORMALIZATION_INVALID', 'e\u0301\n'], ['UNIT_ENCODING_INVALID', 'scope\n\xff\n'],
  ])('retains build.md repair evidence for %s', async (code, source) => {
    const file = path.join(candidate, 'build.md');
    const bytes = Buffer.from(source, code === 'UNIT_ENCODING_INVALID' ? 'latin1' : 'utf8');
    await fs.writeFile(file, bytes);
    const issue = (await validateCandidate(root)).diagnostics.find(item => item.code === code);
    expect(issue?.repair).toMatchObject({ agentPrompt: expect.any(String), templatePath: expect.stringContaining('build.md') });
    expect(inspectCanonicalText(await fs.readFile(issue!.repair!.templatePath))).toEqual([]);
    if (code === 'UNIT_ENCODING_INVALID') {
      expect(issue?.line).toBe(2);
      expect(issue?.location).toBeUndefined();
      expect(issue?.repair).not.toHaveProperty('fragment');
    }
    expect(await fs.readFile(file)).toEqual(bytes);
  });

  it.each(['check', 'promote'])('preserves only reliable coordinates in Candidate %s text and JSON', async command => {
    await fs.writeFile(path.join(root, '.xirang/config.yaml'), 'extensions: []\n');
    const digest = (await validateCandidate(root)).reviewDigest!;
    const args = ['candidate', command, ...(command === 'promote' ? ['--digest', digest] : [])];
    for (const bytes of [Buffer.concat([Buffer.from('scope\n甲ABC'), Buffer.from([0xff, 10])]), Buffer.from('甲  \n')]) {
      await fs.writeFile(path.join(candidate, 'build.md'), bytes);
      const before = await readTree(root);
      const text = await runCLI(args, { cwd: root });
      const json = await runCLI([...args, '--json'], { cwd: root });
      expect([text.exitCode, json.exitCode]).toEqual([1, 1]);
      expect(await readTree(root)).toEqual(before);
      const { diagnostics } = JSON.parse(json.stdout);
      expect(diagnostics, json.stderr).toHaveLength(command === 'promote' ? 2 : 1);
      if (command === 'promote') expect(diagnostics[1]).toMatchObject({ code: 'CANDIDATE_PROMOTION_FAILED', cause: diagnostics[0].code, suggestion: expect.any(String) });
      const [issue] = diagnostics;
      if (bytes.includes(0xff)) {
        expect(issue).toMatchObject({ code: 'UNIT_ENCODING_INVALID', scope: { line: 2 } });
        expect(issue).not.toHaveProperty('location');
        expect(text.stderr).toContain('candidate:build.md:2: UNIT_ENCODING_INVALID');
      } else {
        expect(issue.location).toEqual({ line: 1, column: 2, offset: 3 });
        expect(text.stderr).toContain('candidate:build.md:1:2 (byte offset 3)');
      }
    }
  });

  it.each([
    ['scope\rnext', 'UNIT_FINAL_NEWLINE_INVALID', 2, 5, 10],
    ['scope\rnext  \n', 'UNIT_TRAILING_WHITESPACE_INVALID', 2, 5, 10],
    ['甲\r\nnext\re\u0301\n', 'UNIT_NORMALIZATION_INVALID', 3, 1, 10],
  ] as const)('locates canonical failures after bare CR in %j', async (source, code, line, column, offset) => {
    await fs.writeFile(path.join(candidate, 'build.md'), source);
    const issue = (await validateCandidate(root)).diagnostics.find(item => item.code === code);
    expect(issue).toMatchObject({ location: { line, column, offset }, repair: { templatePath: expect.stringContaining('build.md') } });
  });

  it.each([
    'scope\r\nnext\r', 'scope\r', 'scope\n\r\n\r', 'scope\n\n', '\r\r', 'scope\rnext', '',
  ])('retains final newline evidence across Candidate files for %j', async (source) => {
    const files = ['build.md', 'elements/project.root.md', 'metamodel/k.md', 'relationships/r.yaml'];
    for (const file of files) await fs.writeFile(path.join(candidate, file), source);
    const { diagnostics } = await validateCandidate(root);
    for (const file of files) {
      const issue = diagnostics.find(item => item.path === file && item.code === 'UNIT_FINAL_NEWLINE_INVALID');
      expect(issue?.repair, file).toMatchObject({ agentPrompt: expect.any(String), templatePath: expect.any(String) });
      if (source === 'scope\r\nnext\r') expect(issue?.location).toEqual({ line: 3, column: 1, offset: 12 });
    }
  });

  it('reports canonical text failures without modifying any observed bytes', async () => {
    await fs.writeFile(path.join(candidate, 'build.md'), Buffer.from('scope  \r\n'));
    const before = await readTree(candidate);

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.reviewDigest).toBeUndefined();
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({
        path: 'build.md', code: 'UNIT_LINE_ENDING_INVALID', location: { line: 1, column: 8, offset: 7 },
      }),
      expect.objectContaining({
        path: 'build.md', code: 'UNIT_TRAILING_WHITESPACE_INVALID', location: { line: 1, column: 6, offset: 5 },
      }),
    ]));
    expect(await readTree(candidate)).toEqual(before);
  });

  it('rejects a unit outside the three partitions', async () => {
    await fs.mkdir(path.join(candidate, 'architecture'), { recursive: true });
    await fs.writeFile(path.join(candidate, 'architecture', 'model.c4'), 'model {}\n');

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'CANDIDATE_FILE_UNEXPECTED', path: 'architecture/model.c4' }),
    ]));
  });

  it('rejects an Element whose parent is unknown', async () => {
    await fs.writeFile(path.join(candidate, 'elements', 'orphan.md'),
      '---\nentity: element-declaration\nidentity: orphan\nkind: project\nparent: ghost\ntitle: Orphan\ndefinition: S\n---\n');

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.diagnostics.map(item => item.code)).toContain('ELEMENT_PARENT_UNKNOWN');
  });

  it('accepts a Section of plain text and reports unresolved Kind constraint references', async () => {
    await fs.writeFile(path.join(candidate, 'metamodel', 'capability.md'),
      '---\nentity: element-kind\nidentity: capability\ncontract: optional\nparents:\n  - missing-kind\n---\n');
    await fs.writeFile(path.join(candidate, 'elements', 'capability.md'),
      '---\nentity: element-declaration\nidentity: capability\nkind: capability\nparent: project.root\ntitle: Capability\ndefinition: S\n---\n\n## Contract\n\n### Section: R\n\nBody.\n');

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.reviewDigest).toBeUndefined();
    expect(result.diagnostics.map(item => item.code)).toEqual(expect.arrayContaining([
      'KIND_REFERENCE_UNKNOWN',
    ]));
  });

  it('rejects an empty Section with the same rule as the current Semantic Model', async () => {
    await fs.writeFile(path.join(candidate, 'metamodel', 'capability.md'),
      '---\nentity: element-kind\nidentity: capability\ncontract: optional\n---\n');
    await fs.writeFile(path.join(candidate, 'elements', 'capability.md'),
      '---\nentity: element-declaration\nidentity: capability\nkind: capability\nparent: project.root\ntitle: Capability\ndefinition: S\n---\n\n## Contract\n\n### Section: Empty\n\n<!-- todo -->\n\n### Section: Code\n\n```text\nx\n```\n');

    const result = await validateCandidate(root);

    expect(result.diagnostics.filter(item => item.code === 'SECTION_EMPTY')).toEqual([
      expect.objectContaining({ path: 'elements/capability.md', identity: 'capability#Empty' }),
    ]);
    expect(result.valid).toBe(false);
  });

  it('keeps a misplaced entity valid while reporting a partition warning', async () => {
    await fs.rename(
      path.join(candidate, 'metamodel', 'project.md'),
      path.join(candidate, 'elements', 'project.md'),
    );

    const result = await validateCandidate(root);

    expect(result.valid).toBe(true);
    expect(result.reviewDigest).toMatch(/^[a-f0-9]{64}$/);
    expect(result.diagnostics).toContainEqual(expect.objectContaining({
      level: 'warning',
      code: 'UNIT_PARTITION_MISMATCH',
      path: 'elements/project.md',
      identity: 'project',
    }));
  });

  it('rejects Candidate source symlinks', async context => {
    if (process.platform === 'win32') return context.skip();
    await fs.symlink(path.join(candidate, 'build.md'), path.join(candidate, 'elements', 'linked.md'));

    const result = await validateCandidate(root);

    expect(result.valid).toBe(false);
    expect(result.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'CANDIDATE_SYMLINK_UNSUPPORTED', path: 'elements/linked.md' }),
    ]));
  });
});

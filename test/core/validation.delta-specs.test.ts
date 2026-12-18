import { afterEach, describe, expect, it } from 'vitest';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { Validator } from '../../src/core/validation/validator.js';
import { createSemanticDiff } from '../../src/core/semantic-diff.js';
import { emptySemanticModel, type AcceptanceCase, type SemanticModel } from '../../src/core/model/types.js';
import { writeChangeDelta } from '../helpers/model-fixture.js';

describe('complete target delta Specs', () => {
  let tempDir: string | undefined;

  afterEach(async () => {
    if (tempDir) await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('accepts canonical unlabeled AcceptanceCases as the complete MODIFIED target set', async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-delta-validation-'));
    const changeDir = await writeChangeDelta(tempDir, 'change', {
      'elements/auth.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: auth.id\nkind: capability\nparent: root\ntitle: Auth\ndefinition: Auth\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Login\nThe system SHALL support login.\n\n'
        + '#### Acceptance Case: Existing path\n- **WHEN** valid credentials are supplied\n- **THEN** login succeeds\n\n'
        + '#### Acceptance Case: MFA path\n- **WHEN** MFA is required\n- **THEN** a challenge is shown\n',
    });

    const report = await new Validator(true).validateChangeDeltaSpecs(changeDir);

    expect(report.issues.filter(issue => issue.level === 'ERROR')).toEqual([]);
  });

  it('reports notation issues at the Element delta unit path', async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-delta-validation-'));
    const changeDir = await writeChangeDelta(tempDir, 'change', {
      'elements/auth.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: auth.id\nkind: capability\nparent: root\ntitle: Auth\ndefinition: Auth\n---\n\n'
        + '## RENAMED Sections\n\n### Section: Login\nThe system SHALL support login.\n\n'
        + '#### Acceptance Case: Existing path\n- **WHEN** x\n- **THEN** y\n',
    });

    const report = await new Validator().validateChangeDeltaSpecs(changeDir);

    expect(report.issues).toContainEqual(
      { level: 'ERROR', code: 'UNSUPPORTED_OPERATION', path: path.posix.join('elements', 'auth.id.md'), line: 11, message: expect.any(String),
        repair: expect.objectContaining({ templatePath: expect.stringContaining('delta-element-declaration.md') }) },
    );
  });

  it('does not skip independent notation checks when supplied partial diagnostics', async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-delta-validation-'));
    const unit = (id: string) => `---\nentity: element-declaration\nidentity: ${id}\n---\n## RENAMED Sections\n`;
    const units = { 'elements/a.md': unit('a'), 'elements/b.md': unit('b') };
    const changeDir = await writeChangeDelta(tempDir, 'change', units);
    const validator = new Validator();
    const reportedDiagnostics = [{
      level: 'ERROR', code: 'UNSUPPORTED_OPERATION', path: 'elements/a.md', line: 5, source: 'delta', message: 'Reported',
    }] as const;
    for (const files of [undefined, new Map(Object.entries(units))]) {
      const report = await validator.validateChangeDeltaSpecs(changeDir, { files, reportedDiagnostics });
      expect(report.issues).toEqual([expect.objectContaining({ path: 'elements/b.md', line: 5 })]);
    }
  });

  it('derives AcceptanceCase add, modify, and remove operations from Formal versus Expected', () => {
    const model = (acceptanceCases: AcceptanceCase[]): SemanticModel => ({
      ...emptySemanticModel(),
      elements: [{
        declaration: { identity: 'auth.id', kind: 'capability', parent: 'root', title: 'Auth', definition: 'Auth' },
        sections: [{ name: 'Login', body: 'The system SHALL support login.', acceptanceCases }],
      }],
    });
    const formal = model([
      { name: 'Existing path', body: 'old body' },
      { name: 'Legacy path', body: 'legacy body' },
    ]);
    const target = model([
      { name: 'Existing path', body: 'new body' },
      { name: 'MFA path', body: 'mfa body' },
    ]);

    const diff = createSemanticDiff(formal, target, {
      change: 'change', valid: true, formalFingerprint: 'formal', changeFingerprint: 'change', diagnostics: [],
    });
    const section = diff.entries.find(entry => entry.kind === 'section');

    expect(section?.children).toEqual(expect.arrayContaining([
      expect.objectContaining({ kind: 'acceptance-case', identity: 'auth.id#Login#Existing path', operation: 'MODIFIED' }),
      expect.objectContaining({ kind: 'acceptance-case', identity: 'auth.id#Login#Legacy path', operation: 'REMOVED' }),
      expect.objectContaining({ kind: 'acceptance-case', identity: 'auth.id#Login#MFA path', operation: 'ADDED' }),
    ]));
  });
});

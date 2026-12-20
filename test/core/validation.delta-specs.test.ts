import { afterEach, describe, expect, it } from 'vitest';
import { promises as fs } from 'fs';
import os from 'os';
import path from 'path';
import { Validator } from '../../src/core/validation/validator.js';
import { createSemanticDiff } from '../../src/core/semantic-diff.js';
import { emptySemanticModel, type SemanticModel } from '../../src/core/model/types.js';
import { writeChangeDelta } from '../helpers/model-fixture.js';

describe('complete target delta Specs', () => {
  let tempDir: string | undefined;

  afterEach(async () => {
    if (tempDir) await fs.rm(tempDir, { recursive: true, force: true });
  });

  it('accepts examples written as plain headings in a MODIFIED Section', async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-delta-validation-'));
    const changeDir = await writeChangeDelta(tempDir, 'change', {
      'elements/auth.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: auth.id\nkind: capability\nparent: root\ntitle: Auth\ndefinition: Auth\n---\n\n'
        + '## MODIFIED Sections\n\n### Section: Login\nThe system SHALL support login.\n\n'
        + '#### Existing path\n- **WHEN** valid credentials are supplied\n- **THEN** login succeeds\n\n'
        + '#### MFA path\n- **WHEN** MFA is required\n- **THEN** a challenge is shown\n',
    });

    const report = await new Validator(true).validateChangeDeltaSpecs(changeDir);

    expect(report.issues.filter(issue => issue.level === 'error')).toEqual([]);
  });

  it('reports notation issues at the Element delta unit path', async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'xirang-delta-validation-'));
    const changeDir = await writeChangeDelta(tempDir, 'change', {
      'elements/auth.id.md': '---\noperation: MODIFIED\nentity: element-declaration\nidentity: auth.id\nkind: capability\nparent: root\ntitle: Auth\ndefinition: Auth\n---\n\n'
        + '## RENAMED Sections\n\n### Section: Login\nThe system SHALL support login.\n\n'
        + '#### Existing path\n- **WHEN** x\n- **THEN** y\n',
    });

    const report = await new Validator().validateChangeDeltaSpecs(changeDir);

    expect(report.issues).toContainEqual(
      { level: 'error', code: 'DELTA_OPERATION_UNSUPPORTED', path: path.posix.join('elements', 'auth.id.md'), line: 11, message: expect.any(String),
        suggestion: expect.stringContaining('`## REMOVED Sections`'),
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
      level: 'error', code: 'DELTA_OPERATION_UNSUPPORTED', path: 'elements/a.md', line: 5, source: 'delta', message: 'Reported',
    }] as const;
    for (const files of [undefined, new Map(Object.entries(units))]) {
      const report = await validator.validateChangeDeltaSpecs(changeDir, { files, reportedDiagnostics });
      expect(report.issues).toEqual([expect.objectContaining({ path: 'elements/b.md', line: 5 })]);
    }
  });

  it('reports example changes as a Section-level body change, not as separate entries', () => {
    const model = (examples: string): SemanticModel => ({
      ...emptySemanticModel(),
      elements: [{
        declaration: { identity: 'auth.id', kind: 'capability', parent: 'root', title: 'Auth', definition: 'Auth' },
        sections: [{ name: 'Login', body: `The system SHALL support login.\n\n${examples}` }],
      }],
    });
    const current = model('#### Existing path\n\nold body\n\n#### Legacy path\n\nlegacy body');
    const target = model('#### Existing path\n\nnew body\n\n#### MFA path\n\nmfa body');

    const diff = createSemanticDiff(current, target, {
      change: 'change', valid: true, semanticModelFingerprint: 'current', changeFingerprint: 'change', diagnostics: [],
    });
    const section = diff.entries.find(entry => entry.kind === 'section');

    expect(section).toMatchObject({ operation: 'MODIFIED', identity: 'auth.id#Login' });
    expect(section?.children).toEqual([
      expect.objectContaining({ kind: 'property', identity: 'auth.id#Login.body', operation: 'MODIFIED' }),
    ]);
    expect(JSON.stringify(diff)).not.toContain('acceptance-case');
  });
});

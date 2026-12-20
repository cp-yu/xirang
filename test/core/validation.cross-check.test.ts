import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import path from 'path';
import { compileChange } from '../../src/core/change-compiler.js';
import { Validator } from '../../src/core/validation/validator.js';
import { minimalModel, writeChangeDelta, writeProjectModel } from '../helpers/model-fixture.js';

const CONTRACT = '## Contract\n\n### Section: Login\nThe system SHALL support login.\n\n#### Existing path\n- **WHEN** credentials are valid\n- **THEN** login succeeds';

function deltaUnit(operation: string, body: string): string {
  return `---\noperation: ${operation}\nentity: element-declaration\nidentity: auth.id\nkind: capability\nparent: root\ntitle: Auth\ndefinition: Auth\n---\n\n${body}`;
}

/**
 * Section identity preconditions are resolved against the current Semantic Model by `applySemanticDelta`;
 * the Validator only checks the notation carried by the change's Element units.
 */
describe('Section delta cross-check against the Semantic Model', () => {
  const testDir = path.join(process.cwd(), 'test-cross-check-tmp');

  beforeEach(async () => {
    await writeProjectModel(testDir, minimalModel({
      elements: [{ identity: 'auth.id', parent: 'root', title: 'Auth', definition: 'Auth', sections: CONTRACT }],
    }));
  });

  afterEach(async () => {
    await fs.rm(testDir, { recursive: true, force: true });
  });

  it('reports MODIFIED on a Section that does not exist', async () => {
    await writeChangeDelta(testDir, 'test-change', {
      'elements/auth.id.md': deltaUnit('MODIFIED',
        '## MODIFIED Sections\n\n### Section: Ghost\nThe system SHALL do nothing.\n\n#### S\n- **WHEN** x\n- **THEN** y\n'),
    });

    const compiled = await compileChange(testDir, 'test-change');

    expect(compiled.valid).toBe(false);
    expect(compiled.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({
        code: 'DELTA_MODIFIED_TARGET_MISSING',
        identity: 'auth.id#Ghost',
        path: 'elements/auth.id.md',
      }),
    ]));
  });

  it('reports ADDED on a Section that already exists', async () => {
    await writeChangeDelta(testDir, 'test-change', {
      'elements/auth.id.md': deltaUnit('MODIFIED',
        '## ADDED Sections\n\n### Section: Login\nThe system SHALL support login.\n\n#### S\n- **WHEN** x\n- **THEN** y\n'),
    });

    const compiled = await compileChange(testDir, 'test-change');

    expect(compiled.valid).toBe(false);
    expect(compiled.diagnostics.map(item => item.code)).toContain('DELTA_ADDED_TARGET_EXISTS');
  });

  it('reports REMOVED on a Section that does not exist', async () => {
    await writeChangeDelta(testDir, 'test-change', {
      'elements/auth.id.md': deltaUnit('MODIFIED', '## REMOVED Sections\n\n### Section: Ghost\n'),
    });

    const compiled = await compileChange(testDir, 'test-change');

    expect(compiled.valid).toBe(false);
    expect(compiled.diagnostics.map(item => item.code)).toContain('DELTA_REMOVED_TARGET_MISSING');
  });

  it('reports a Section whose host Element does not exist', async () => {
    await writeChangeDelta(testDir, 'test-change', {
      'elements/ghost.md': '---\nentity: element-declaration\nidentity: ghost.id\n---\n\n'
        + '## ADDED Sections\n\n### Section: New\nThe system SHALL do it.\n\n#### S\n- **WHEN** x\n- **THEN** y\n',
    });

    const compiled = await compileChange(testDir, 'test-change');

    expect(compiled.valid).toBe(false);
    expect(compiled.diagnostics).toEqual(expect.arrayContaining([
      expect.objectContaining({ code: 'DELTA_ADDED_TARGET_MISSING', identity: 'ghost.id#New' }),
    ]));
  });

  it('accepts a MODIFIED Section that restates its complete target set', async () => {
    const changeDir = await writeChangeDelta(testDir, 'test-change', {
      'elements/auth.id.md': deltaUnit('MODIFIED',
        '## MODIFIED Sections\n\n### Section: Login\nThe system SHALL support login with MFA.\n\n#### MFA path\n- **WHEN** MFA is required\n- **THEN** a challenge is shown\n'),
    });

    const compiled = await compileChange(testDir, 'test-change');
    const report = await new Validator(true).validateChangeDeltaSpecs(changeDir);

    expect(compiled.diagnostics).toEqual([]);
    expect(compiled.valid).toBe(true);
    expect(report.issues.filter(issue => issue.level === 'error')).toEqual([]);
    expect(compiled.target!.elements.find(item => item.declaration.identity === 'auth.id')!.sections[0].body)
      .toBe('The system SHALL support login with MFA.\n\n#### MFA path\n- **WHEN** MFA is required\n- **THEN** a challenge is shown');
  });

  it('rejects RENAMED Sections before any identity resolution', async () => {
    const changeDir = await writeChangeDelta(testDir, 'test-change', {
      'elements/auth.id.md': deltaUnit('MODIFIED', '## RENAMED Sections\n\n- FROM: `### Section: Login`\n- TO: `### Section: Sign in`\n'),
    });

    const report = await new Validator().validateChangeDeltaSpecs(changeDir);

    expect(report.valid).toBe(false);
    expect(report.issues).toEqual(expect.arrayContaining([
      expect.objectContaining({
        path: 'elements/auth.id.md',
        message: expect.stringContaining('Unsupported Section operation heading `## RENAMED Sections`'),
      }),
    ]));
  });
});

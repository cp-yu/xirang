import { projectReferenceRoutes } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getApplyChangeSkillTemplate } from '../../../src/core/templates/workflows/apply-change.js';
import { getArchiveChangeSkillTemplate } from '../../../src/core/templates/workflows/archive-change.js';

function archiveGuidance() {
  const template = getArchiveChangeSkillTemplate();
  return template.instructions.replace(/^(?:2|5–6)\. \*\*[^\n]+\*\*\n[^\n]*$/gm, branch => {
    const routes = projectReferenceRoutes(branch);
    expect(routes).toHaveLength(1);
    const reference = template.referenceFiles?.find(file => `.xirang/${file.path}` === routes[0]);
    expect(reference, `unresolved Archive route: ${routes[0]}`).toBeDefined();
    return reference!.content;
  });
}

describe('archive change workflow template', () => {
  it('shows only the current mutually exclusive archive commands', () => {
    const instructions = archiveGuidance();
    for (const command of ['`xirang archive "<change-name>" --json`', '`xirang archive "<change-name>" --quick --json`', '`xirang archive "<change-name>" --abandon --json`']) {
      expect(instructions).toContain(command);
    }
    for (const retired of ['`xirang sync', '--no-sync', '--no-validate', '--no-verify']) expect(instructions).not.toContain(retired);
  });

  it('does not project Apply-only Quality references into Archive', () => {
    const applyOnly = getApplyChangeSkillTemplate().referenceFiles!.filter(({ path }) => /^references\/quality\//.test(path));
    expect(applyOnly.length).toBeGreaterThan(0);
    const archive = getArchiveChangeSkillTemplate();
    for (const { path, content } of archive.referenceFiles ?? []) {
      expect(applyOnly.map(file => file.path)).not.toContain(path);
      expect(applyOnly.map(file => file.content)).not.toContain(content);
    }
  });

});

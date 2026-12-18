import { projectReferenceRoutes, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getApplyChangeSkillTemplate } from '../../../src/core/templates/workflows/apply-change.js';
import { getArchiveChangeSkillTemplate } from '../../../src/core/templates/workflows/archive-change.js';

describe('archive change workflow template', () => {
  it('shows only the current mutually exclusive archive commands', () => {
    const archive = getArchiveChangeSkillTemplate();
    expect(projectReferenceRoutes(archive.instructions)).toContain('.xirang/references/archive/abandon.md');
    const instructions = [archive.instructions, ...archive.referenceFiles!.map(file => file.content)].join('\n');
    expect(workflowReference(archive, 'archive/abandon')).toContain('--abandon');

    for (const retired of ['`xirang sync', '--quick', '--no-sync', '--no-validate', '--no-verify']) expect(instructions).not.toContain(retired);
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

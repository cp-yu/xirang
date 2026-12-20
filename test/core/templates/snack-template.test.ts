import { phaseReferenceMentions, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getSnackSkillTemplate } from '../../../src/core/templates/skill-templates.js';

describe('snack template', () => {
  const skill = getSnackSkillTemplate();

  it('links to reconciliation from the stage skill and ships the reference', () => {
    expect(phaseReferenceMentions(skill, 'snack/reconcile').map(route => route.source)).toEqual(['stage skill']);
    expect(workflowReference(skill, 'snack/reconcile')).toBeTruthy();
  });
});

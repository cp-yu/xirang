import { commonReference } from '../../helpers/common-guidance.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { describe, expect, it } from 'vitest';

import { getApplyChangeSkillTemplate } from '../../../src/core/templates/workflows/apply-change.js';
import { getArchiveChangeSkillTemplate } from '../../../src/core/templates/workflows/archive-change.js';
import { getBuildSkillTemplate } from '../../../src/core/templates/workflows/build.js';
import { getExploreSkillTemplate } from '../../../src/core/templates/workflows/explore.js';
import { getOptimizerSubagentTemplate } from '../../../src/core/templates/workflows/optimizer.js';
import { getXirangProposeSkillTemplate } from '../../../src/core/templates/workflows/propose.js';
import { getReviewerSubagentTemplate } from '../../../src/core/templates/workflows/reviewer.js';
import { getSnackSkillTemplate } from '../../../src/core/templates/workflows/snack.js';

function activeGuidance(): string[] {
  const templates = [
    getExploreSkillTemplate(),
    getXirangProposeSkillTemplate(),
    getApplyChangeSkillTemplate(),
    getSnackSkillTemplate(),
    getReviewerSubagentTemplate(),
    getOptimizerSubagentTemplate(),
  ];

  return templates.map((template) => [
    'instructions' in template ? template.instructions : template.prompt,
    ...('referenceFiles' in template ? template.referenceFiles?.map(reference => reference.content) ?? [] : []),
  ].join('\n'));
}

describe('generated Xirang Semantic Model guidance', () => {
  it('reuses one shared context across relevant workflow surfaces', () => {
    for (const guidance of activeGuidance()) {
      expect(guidance).toContain('model/context.md');
      expect(guidance).not.toContain(commonReference('model/context'));
    }
  });

  it('routes hierarchy formation to the configured method and shares framework rules once', () => {
    const structural = [
      getBuildSkillTemplate(),
      getExploreSkillTemplate(),
      getXirangProposeSkillTemplate(),
      getSnackSkillTemplate(),
    ];
    const common = getCommonSkillTemplate();
    const methods = common.referenceFiles?.find(file => file.path === 'references/model/decomposition.md')?.content ?? '';
    const createGuide = common.referenceFiles?.find(file => file.path === 'references/model/decomposition-authoring.md')?.content ?? '';

    for (const template of structural) {
      expect(template.instructions).toContain('xirang config project --read decomposition');
      expect(template.instructions).not.toContain('xirang-decomposition-use.md');
      expect(template.instructions).not.toContain(methods);
    }
    expect(createGuide).toContain('.xirang/references/model/authoring.md');
  });

  it('loads business-specification authoring rules only in formation workflows', () => {
    const reference = '.xirang/references/model/business-specification.md';
    for (const template of [getBuildSkillTemplate(), getExploreSkillTemplate(), getXirangProposeSkillTemplate(), getSnackSkillTemplate()]) {
      expect(template.instructions).toContain(reference);
      expect(template.instructions).toContain('contractFormat: business-specification');
    }
    for (const guidance of [getApplyChangeSkillTemplate().instructions, getArchiveChangeSkillTemplate().instructions, getReviewerSubagentTemplate().prompt, getOptimizerSubagentTemplate().prompt]) {
      expect(guidance).not.toContain(reference);
    }
  });

  it('contains no active legacy identity, binding, ownership, or graph guidance', () => {
    const combined = activeGuidance().join('\n');

    for (const token of [
      'capabilityId',
      'metadata.specs',
      'capabilities: []',
      '`capabilities` string array',
      'domain_name.capability_name',
      'opsx-delta',
    ]) {
      expect(combined).not.toContain(token);
    }
  });
});

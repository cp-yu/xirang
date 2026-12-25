import { phaseReferenceMentions, projectReferenceRoutes, workflowReference } from '../../helpers/common-guidance.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { describe, expect, it } from 'vitest';

import { getApplyChangeSkillTemplate } from '../../../src/core/templates/workflows/apply-change.js';

describe('apply change workflow template', () => {
  it.each([
    ['apply/self-review', 'apply.self-review.before'],
    ['quality/optimization', 'opt.before'],
    ['apply/output', 'apply.after'],
  ])('projects the hook once in %s', (reference, hook) => {
    const template = getApplyChangeSkillTemplate();
    const instruction = 'xirang hooks --read ' + hook;
    expect(workflowReference(template, reference)).toContain(instruction);
    const all = [template.instructions, ...template.referenceFiles!.map(file => file.content)].join('\n');
    expect(all.split(instruction)).toHaveLength(2);
    for (const retired of ['quality seal', 'seal.before', 'wording-clarification', '--implementation-first', 'full-change', '--begin']) {
      expect(all).not.toContain(retired);
    }
  });

  it('routes policy reads to their own decision points', () => {
    const template = getApplyChangeSkillTemplate();
    for (const [name, field] of [['review-findings', 'correctionReview'], ['optimization', 'optimizationReview']]) {
      const command = 'xirang config project --read ' + field;
      expect(template.referenceFiles!.filter(file => file.content.includes(command)).map(file => file.path))
        .toEqual([`references/quality/${name}.md`]);
      expect(getCommonSkillTemplate().instructions).not.toContain(command);
      expect(template.instructions).not.toContain(command);
    }
  });

  it('provides shared coding guidance at Apply entry', () => {
    expect(projectReferenceRoutes(getApplyChangeSkillTemplate().instructions)).toContain('.xirang/references/implementation/coding.md');
  });

  it.each(['apply/implementation', 'apply/self-review', 'quality/review-findings'])('routes failures found in %s to the correction reference', source => {
    expect(projectReferenceRoutes(workflowReference(getApplyChangeSkillTemplate(), source))).toContain('.xirang/references/apply/correction.md');
  });

  it('routes corrections back to the implementation reference', () => {
    expect(projectReferenceRoutes(workflowReference(getApplyChangeSkillTemplate(), 'apply/correction'))).toContain('.xirang/references/apply/implementation.md');
  });

  it('routes to self-review from the stage flow and from every Review delegation', () => {
    const apply = getApplyChangeSkillTemplate();
    for (const text of [apply.instructions, workflowReference(apply, 'quality/review')]) {
      expect(projectReferenceRoutes(text)).toContain('.xirang/references/apply/self-review.md');
    }
  });

  it('routes design exploration to the shared return reference', () => {
    expect(projectReferenceRoutes(getApplyChangeSkillTemplate().instructions)).toContain('.xirang/references/explore/return.md');
  });

  it('delivers target model navigation from Apply', () => {
    const apply = getApplyChangeSkillTemplate();
    expect(projectReferenceRoutes(apply.instructions)).toContain('.xirang/references/model/expected.md');
    expect(workflowReference(apply, 'model/expected')).toContain('xirang expected <change>');
  });

  it('projects model navigation commands and paths', () => {
    const preparation = getApplyChangeSkillTemplate().instructions + '\n' + getCommonSkillTemplate().referenceFiles!.find(file => file.path === 'references/model/context.md')!.content;
    expect(preparation).toContain('xirang arch query');
    expect(preparation).not.toContain('project.xirang.code-map.yaml');
  });

  it('links the output reference only from the stage skill', () => {
    const apply = getApplyChangeSkillTemplate();
    expect(phaseReferenceMentions(apply, 'apply/output').map(({ source }) => source)).toEqual(['stage skill']);
  });

  it('includes the shared Review reference among early Review routes', () => {
    const earlyReview = workflowReference(getApplyChangeSkillTemplate(), 'apply/implementation');
    expect(projectReferenceRoutes(earlyReview)).toContain('.xirang/references/quality/review.md');
  });

  it('projects bounded model query commands', () => {
    const preparation = getApplyChangeSkillTemplate().instructions + '\n' + getCommonSkillTemplate().referenceFiles!.find(file => file.path === 'references/model/context.md')!.content;

    expect(preparation).toContain('--contract');
    expect(preparation).not.toMatch(/arch query[^\n]*(--relations|--depth)/);
  });
});

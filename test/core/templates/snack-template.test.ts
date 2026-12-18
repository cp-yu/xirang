import { phaseReferenceMentions, withCommonGuidance, withPhaseGuidance, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getSnackSkillTemplate } from '../../../src/core/templates/skill-templates.js';

describe('snack template', () => {
  const skill = getSnackSkillTemplate();
  const reconcile = workflowReference(skill, 'snack/reconcile');
  const instructions = withCommonGuidance(withPhaseGuidance(skill, 'snack/reconcile')).instructions;

  it('links to reconciliation and projects the baseline handoff protocol', () => {
    expect(phaseReferenceMentions(skill, 'snack/reconcile').map(route => route.source)).toEqual(['stage skill']);
    for (const token of ['`xirang quality baseline "<change-name>" --base <commit>`', '--exchange-root <sourceRoot>', '--include-dirty', '`xirang-archive-change`', '`xirang-apply-change`', '`xirang-snack`']) {
      expect(reconcile).toContain(token);
    }
    for (const token of ['--quick', '`xirang sync', '--no-verify']) expect(reconcile).not.toContain(token);
  });

  it('projects evidence and structural query commands', () => {
    for (const token of ['git diff --cached', 'git diff HEAD', 'xirang config project --read decomposition']) {
      expect(instructions).toContain(token);
    }
    expect(instructions).not.toContain('project.xirang.code-map.yaml');
    expect(instructions).not.toContain('xirang-decomposition-use.md');
  });

  it('projects complete task and preview protocols without retired formation markers', () => {
    expect(reconcile).toContain('## Goals: none');
    expect(reconcile).toContain('xirang validate --change "<name>" --preview');
    for (const retired of [
      'formation: implementation-first', '[INFERRED FROM CODE]', '[REVIEW NEEDED]',
      '## Source Impact', 'architecture-delta', 'specs/<capability>/spec.md', '`## Capabilities`',
    ]) expect(instructions).not.toContain(retired);
  });

  it('excludes retired preview and case label protocols', () => {
    expect(instructions).not.toContain('xirang diff --change "<name>" --write');
    expect(instructions).not.toContain('`.xirang/changes/<name>/effective-change.md`');
    expect(instructions).not.toContain('xirang acceptanceCase-labels');
    expect(instructions).not.toContain('#### Acceptance Case: [ADDED]');
    expect(instructions).not.toContain('#### Acceptance Case: [MODIFIED]');
    expect(instructions).not.toContain('#### Acceptance Case: [REMOVED]');
  });
});

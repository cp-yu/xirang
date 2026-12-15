import { phaseReferenceMentions, withCommonGuidance, withPhaseGuidance, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getSnackSkillTemplate } from '../../../src/core/templates/skill-templates.js';

describe('snack template', () => {
  const skill = getSnackSkillTemplate();
  const reconcile = workflowReference(skill, 'snack/reconcile');
  const instructions = withCommonGuidance(withPhaseGuidance(skill, 'snack/reconcile')).instructions;

  it('links to reconciliation and projects the baseline handoff protocol', () => {
    expect(phaseReferenceMentions(skill, 'snack/reconcile').map(route => route.source)).toEqual(['stage skill']);
    for (const token of ['.xirang.yaml', 'formation: implementation-first', '`xirang quality baseline "<change-name>" --base <commit>`', '--exchange-root <sourceRoot>', '--include-dirty', '`xirang-archive-change`', '`xirang-apply-change`', '`xirang-snack`']) {
      expect(reconcile).toContain(token);
    }
    for (const token of ['--quick', '`xirang sync', '--no-verify']) expect(reconcile).not.toContain(token);
  });

  it('projects evidence and structural query commands', () => {
    for (const token of ['git diff --cached', 'git diff HEAD', 'xirang config project --read decomposition', 'xirang arch query <selected-identities...> --contract --json']) {
      expect(instructions).toContain(token);
    }
    expect(instructions).not.toContain('project.xirang.code-map.yaml');
    expect(instructions).not.toContain('xirang-decomposition-use.md');
  });

  it('projects the artifact protocol and registered partitions', () => {
    for (const token of ['proposal.md', 'design.md', '{metamodel,elements,relationships,views}/', '`## Source Impact`', 'Behavior Source', 'Architecture Source', '## ADDED Sections', '## MODIFIED Sections', '[REVIEW NEEDED]']) {
      expect(instructions).toContain(token);
    }
    for (const retired of ['architecture-delta', 'specs/<capability>/spec.md', '`## Capabilities`']) expect(instructions).not.toContain(retired);
  });

  it('finishes reconciliation after validation without writing a presentation artifact', () => {
    const validationIndex = instructions.indexOf('Run `xirang validate --change "<name>" --preview --json`');
    expect(validationIndex).toBeGreaterThanOrEqual(0);
    expect(instructions).not.toContain('xirang diff --change "<name>" --write');
    expect(instructions).not.toContain('`.xirang/changes/<name>/effective-change.md`');
    expect(instructions).not.toContain('effective-change report');
    expect(instructions).not.toContain('xirang acceptanceCase-labels');
    expect(instructions).not.toContain('#### Acceptance Case: [ADDED] <title>');
    expect(instructions).not.toContain('#### Acceptance Case: [MODIFIED] <title>');
    expect(instructions).not.toContain('#### Acceptance Case: [REMOVED] <title>');
  });
});

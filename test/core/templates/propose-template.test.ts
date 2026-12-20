import { guidancePlaceholders } from '../../../src/core/templates/guidance-templates.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { phaseReferenceMentions, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import { getXirangProposeSkillTemplate } from '../../../src/core/templates/workflows/propose.js';

describe('Propose Review', () => {
  it('delivers the revision, drafting and closing routes at the Propose entry', () => {
    const skill = getXirangProposeSkillTemplate();
    for (const phase of ['propose/revision', 'propose/drafting', 'propose/closing']) {
      expect(phaseReferenceMentions(skill, phase).map(route => route.source)).toEqual(['stage skill']);
      expect(workflowReference(skill, phase)).toBeTruthy();
    }
  });

  it('delivers target reading through a separate Propose dependency', () => {
    const skill = getXirangProposeSkillTemplate();
    const path = 'references/model/expected.md';
    const target = skill.referenceDependencies?.find(file => file.path === path);
    expect(skill.instructions).toContain(`.xirang/${path}`);
    expect(target?.content).toBeTruthy();
  });

  it.each(['propose/revision', 'propose/closing'] as const)(
    'projects the same plan checks and validation policy in %s', phase => {
      const body = workflowReference(getXirangProposeSkillTemplate(), phase);
      for (const name of ['propose-plan-check', 'propose-validation-outcome'] as const) {
        const rule = guidancePlaceholders[name]().body;
        expect(body.split(rule)).toHaveLength(2);
      }
    },
  );

  it('links to tasks guidance and delivers its grammar through that reference', () => {
    const skill = getXirangProposeSkillTemplate();
    for (const phase of ['propose/revision', 'propose/closing']) {
      expect(workflowReference(skill, phase)).toContain('.xirang/references/artifacts/tasks.md');
    }
    const tasks = workflowReference(getCommonSkillTemplate(), 'artifacts/tasks');
    for (const token of ['## Goals', '## Goals: none', 'G<n>', '## Required Corrections', 'R<n>', 'Proposal:', 'Design:', 'Contract:', 'Skip:', 'Verify:']) {
      expect(tasks).toContain(token);
    }
    expect(tasks).not.toContain('formation: implementation-first');
  });

  it('routes configuration edits to the dedicated current reference', () => {
    const common = getCommonSkillTemplate();
    const edit = common.referenceFiles?.find(file => file.path === 'references/configuration/edit.md');
    expect(edit).toBeDefined();
    expect(common.instructions).toContain('references/configuration/edit.md');
    expect(common.instructions).not.toContain(edit!.content);
  });

});

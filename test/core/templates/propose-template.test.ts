import { guidancePlaceholders } from '../../../src/core/templates/guidance-templates.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { phaseReferenceMentions, withCommonGuidance, withPhaseGuidance, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';

import {
  getXirangProposeSkillTemplate,
} from '../../../src/core/templates/workflows/propose.js';

describe('propose template post-validation flow', () => {
  it('delivers the revision, drafting and closing routes at the Propose entry', () => {
    const skill = getXirangProposeSkillTemplate();
    for (const phase of ['propose/revision', 'propose/drafting', 'propose/closing']) {
      expect(phaseReferenceMentions(skill, phase).map(route => route.source)).toEqual(['stage skill']);
      expect(workflowReference(skill, phase)).toBeTruthy();
    }
  });

  it('authors and validates four-partition Semantic Delta units', () => {
    const instructions = withCommonGuidance(withPhaseGuidance(getXirangProposeSkillTemplate(), 'propose/drafting', 'propose/closing')).instructions;
    expect(instructions).toContain('.xirang/changes/<name>/elements/<identity>.md');
    expect(instructions).toContain('relationships/<relationship kind identity>.yaml');
    expect(instructions).toContain('metamodel/<kind identity>.md');
    expect(instructions).toContain('views/<view identity>.md');
    expect(instructions).toContain('`relationships/` has no `MODIFIED`');
    expect(instructions).toContain('xirang arch validate --change "<name>" --json');
    for (const retired of [
      'architecture-delta',
      '-[invokes]->',
      'arch validate --delta',
      '.xirang/specs',
      'spec-id',
      'elementId',
      'list --specs',
    ]) {
      expect(instructions).not.toContain(retired);
    }
  });

  it('navigates the formal Semantic Model before authoring', () => {
    const instructions = withCommonGuidance(withPhaseGuidance(getXirangProposeSkillTemplate(), 'propose/drafting', 'propose/closing')).instructions;
    expect(instructions).toContain('.xirang/model/{metamodel,elements,relationships,views}/');
    expect(instructions).toContain('xirang arch search <query> --limit <n>');
    expect(instructions).toContain('xirang arch impact <identity> --depth <n> --json');
    expect(instructions).toContain('xirang arch query <identity> --json');
    expect(instructions).toContain('--contract');
    expect(instructions).not.toMatch(/arch query[^\n]*(--relations|--depth)/);
    expect(instructions).not.toContain('.xirang/architecture/');
    expect(instructions).not.toContain('.xirang/project.xirang.yaml');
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

  it('projects validation commands for both revision paths', () => {
    const skill = getXirangProposeSkillTemplate();
    expect(workflowReference(skill, 'propose/revision')).toContain('xirang validate --change "<name>" --json');
    expect(workflowReference(skill, 'propose/closing')).toContain('xirang validate --change "<name>" --preview --json');
    expect(workflowReference(skill, 'propose/closing')).toContain('xirang record list --json');
  });

  it('links to tasks guidance and delivers its grammar through that reference', () => {
    const skill = getXirangProposeSkillTemplate();
    for (const phase of ['propose/drafting', 'propose/revision', 'propose/closing']) {
      expect(workflowReference(skill, phase)).toContain('.xirang/references/artifacts/tasks.md');
    }
    const tasks = workflowReference(getCommonSkillTemplate(), 'artifacts/tasks');
    for (const token of ['## Goals', 'G<n>', '## Required Corrections', 'R<n>', 'formation: implementation-first', 'Skip:', 'Verify:']) {
      expect(tasks).toContain(token);
    }
  });

  it('projects the combined preview without retired write operations', () => {
    const body = withCommonGuidance(withPhaseGuidance(getXirangProposeSkillTemplate(), 'propose/drafting', 'propose/closing')).instructions;
    expect(body.match(/xirang validate --change "<name>" --preview --json/g)).toHaveLength(1);
    expect(body).toContain('xirang config project --read decomposition');
    expect(body).toContain('Do NOT archive the Change or write the formal model');
    for (const retired of ['--artifacts specs', '--artifacts opsx-delta', 'xirang check-delta', 'xirang rename', 'propose.smartRouting', 'propose.requireExplore', 'xirang spec list']) {
      expect(body).not.toContain(retired);
    }
    expect(body).not.toContain('xirang diff --change "<name>" --write');
    expect(body).not.toContain('.xirang/changes/<name>/effective-change.md');
    expect(body).not.toContain('effective-change report');
    expect(body).not.toContain('xirang acceptanceCase-labels');
    expect(body).not.toContain('#### Acceptance Case: [ADDED] <title>');
    expect(body).not.toContain('#### Acceptance Case: [MODIFIED] <title>');
    expect(body).not.toContain('#### Acceptance Case: [REMOVED] <title>');
  });

  it('routes configuration edits to the dedicated current reference', () => {
    const common = getCommonSkillTemplate();
    const edit = common.referenceFiles?.find(file => file.path === 'references/configuration/edit.md');
    expect(edit).toBeDefined();
    expect(edit!.content).not.toContain('configVersion');
    expect(common.instructions).toContain('references/configuration/edit.md');
    expect(common.instructions).not.toContain(edit!.content);
  });

});

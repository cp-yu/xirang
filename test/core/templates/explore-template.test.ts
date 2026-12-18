import { phaseReferenceMentions, withCommonGuidance } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { getExploreSkillTemplate } from '../../../src/core/templates/skill-templates.js';

describe('explore template integration', () => {
  const explore = getExploreSkillTemplate();
  const skill = withCommonGuidance(explore);
  const template = skill.instructions;
  const reference = skill.referenceFiles!.find(file => file.path === 'references/explore/summary.md')!.content;

  it('links the Summary gate only from the Explore skill', () => {
    expect(phaseReferenceMentions(explore, 'explore/summary').map(route => route.source)).toEqual(['stage skill']);
  });

  it('includes the shared model and decomposition commands', () => {
    for (const command of [
      'xirang arch outline --format markdown',
      'xirang config project --read decomposition',
    ]) expect(template).toContain(command);
    expect(template).not.toContain('xirang-decomposition-use.md');
    expect(template).toContain('--contract');
    expect(template).not.toMatch(/arch query[^\n]*(--relations|--depth)/);
  });

  it('connects the workflow to its generated references and logical roles', () => {
    for (const name of ['explore/summary', 'records/use', 'records/write']) {
      expect(template).toContain(`.xirang/references/${name}.md`);
      expect(skill.referenceFiles).toContainEqual(expect.objectContaining({ path: `references/${name}.md`, content: expect.any(String) }));
    }
    expect(template).toContain('`xirang-experimenter`');
    expect(reference.match(/[\w-]+/g)).toContain('xirang-propose');
    expect(reference).not.toContain('/xirang:propose');
    expect(reference).not.toContain('$xirang-propose');
  });

  it('does not reintroduce retired delegation, protocol tokens or model paths', () => {
    for (const retired of [
      'xirang-impact-sweeper', 'opsx-impact-sweeper', 'termMappings',
      'terminologyObservations', 'optionalChangeName', 'knownUserTerms',
      'architecture-delta', '.xirang/architecture/', '.xirang/project.xirang.yaml',
    ]) expect(template + reference).not.toContain(retired);
  });

  it('renders references without unresolved template variables', () => {
    for (const file of skill.referenceFiles!) {
      expect(file.content).not.toMatch(/\$\{[^}]+\}/);
    }
  });
});

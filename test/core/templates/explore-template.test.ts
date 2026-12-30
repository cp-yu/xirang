import { phaseReferenceMentions, projectReferenceRoutes, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { getApplyChangeSkillTemplate, getExploreSkillTemplate, getXirangProposeSkillTemplate } from '../../../src/core/templates/skill-templates.js';
import { guidancePlaceholders } from '../../../src/core/templates/guidance-templates.js';
import { collectSharedReferenceFiles } from '../../../src/core/templates/sync-engine.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { getExperimenterSubagentTemplate } from '../../../src/core/templates/workflows/experimenter.js';

describe('explore template integration', () => {
  const explore = getExploreSkillTemplate();
  const propose = getXirangProposeSkillTemplate();
  const common = getCommonSkillTemplate();
  const summary = workflowReference(explore, 'explore/summary');

  it('links the Summary gate only from the Explore skill', () => {
    expect(phaseReferenceMentions(explore, 'explore/summary').map(route => route.source)).toEqual(['stage skill']);
  });

  it('includes the shared model and decomposition commands', () => {
    expect(projectReferenceRoutes(explore.instructions)).toContain('.xirang/references/model/context.md');
    expect(explore.instructions).toContain('xirang config project --read decomposition');
    expect(explore.instructions).not.toContain('xirang-decomposition-use.md');
  });

  it('connects the Explore entry to its references and the Summary to Propose', () => {
    const available = collectSharedReferenceFiles([
      { workflowId: 'common', template: common },
      { workflowId: 'explore', template: explore },
    ]).map(file => file.fileName);
    const routes = projectReferenceRoutes(explore.instructions);
    for (const name of ['explore/summary.md', 'records/use.md', 'records/write.md']) {
      expect(routes).toContain(`.xirang/references/${name}`);
      expect(available).toContain(name);
    }
    expect(explore.instructions).toContain('`xirang-experimenter`');
    expect(summary.match(/[\w-]+/g)).toContain('xirang-propose');
    expect(summary).not.toContain('/xirang:propose');
    expect(summary).not.toContain('$xirang-propose');
  });

  it.each([
    ['apply', getApplyChangeSkillTemplate],
    ['propose', getXirangProposeSkillTemplate],
  ] as const)('delivers the Explore return route and its dependencies from %s', (workflowId, createTemplate) => {
    const stage = createTemplate();
    const references = collectSharedReferenceFiles([
      { workflowId: 'common', template: common },
      { workflowId, template: stage },
    ]);
    expect(projectReferenceRoutes(stage.instructions)).toContain('.xirang/references/explore/return.md');
    const returned = references.find(file => file.fileName === 'explore/return.md');
    expect(returned).toBeDefined();
    expect(returned!.content.split(guidancePlaceholders['explore-model-basis']().body)).toHaveLength(2);
    const available = references.map(file => `.xirang/references/${file.fileName}`);
    for (const route of projectReferenceRoutes(returned!.content)) expect(available).toContain(route);
    expect(available).not.toContain('.xirang/references/explore/summary.md');
  });

  it.each([
    ['the Explore skill', 'explore-model-basis', explore.instructions],
    ['the Propose skill', 'explore-model-basis', propose.instructions],
    ['the Explore skill', 'solution-evidence', explore.instructions],
    ['the Propose skill', 'solution-evidence', propose.instructions],
    ['the return to Explore', 'solution-evidence', propose.referenceDependencies?.find(file => file.path === 'references/explore/return.md')?.content ?? ''],
    ['the Design Summary', 'assumption-disclosure', summary],
    ['the experiment guidance', 'experiment-method', explore.referenceDependencies?.find(file => file.path === 'references/experiments/routing.md')?.content ?? ''],
    ['the Experimenter', 'experiment-method', getExperimenterSubagentTemplate().prompt],
  ] as const)('expands %s with one copy of %s', (_surface, name, body) => {
    expect(body.split(guidancePlaceholders[name]().body)).toHaveLength(2);
  });

  it('does not reintroduce retired delegation, protocol tokens or model paths', () => {
    for (const retired of [
      'xirang-impact-sweeper', 'opsx-impact-sweeper', 'termMappings',
      'terminologyObservations', 'optionalChangeName', 'knownUserTerms',
      'architecture-delta', '.xirang/architecture/', '.xirang/project.xirang.yaml',
    ]) expect(explore.instructions + summary).not.toContain(retired);
  });
});

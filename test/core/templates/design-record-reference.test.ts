import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { guidanceSurfaces, projectReferenceRoutes } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { getBuildSkillTemplate, getExploreSkillTemplate, getXirangProposeSkillTemplate } from '../../../src/core/templates/skill-templates.js';
import { collectSharedReferenceFiles } from '../../../src/core/templates/sync-engine.js';

describe('Decision Recording reference projection', () => {
  const records = getCommonSkillTemplate().referenceFiles?.map(file => file.path)
    .filter(name => name.startsWith('references/records/'));

  it('delivers the shared Record protocols once', () => {
    expect(records?.sort()).toEqual(['references/records/compile.md', 'references/records/use.md', 'references/records/write.md']);
  });

  it('keeps stage routes reachable and excludes retired Record protocols', () => {
    for (const stage of [getBuildSkillTemplate(), getExploreSkillTemplate(), getXirangProposeSkillTemplate()]) {
      const files = collectSharedReferenceFiles([{ workflowId: 'common', template: getCommonSkillTemplate() },
        { workflowId: stage.name, template: stage }]).map(file => file.fileName);
      const routes = new Set<string>();
      for (const body of guidanceSurfaces(stage).values()) {
        expect(body).not.toMatch(/records\/coverage\.md|xirang record coverage|record-source\.md|record-coverage\.json/);
        for (const route of projectReferenceRoutes(body)) {
          if (route.startsWith('.xirang/references/records/')) routes.add(route.slice('.xirang/references/'.length));
        }
      }
      expect(routes.has('records/compile.md')).toBe(stage.name !== 'xirang-explore');
      expect(routes.has('records/use.md')).toBe(true);
      expect(routes.has('records/write.md')).toBe(true);
      for (const route of routes) expect(files).toContain(route);
    }
  });
});

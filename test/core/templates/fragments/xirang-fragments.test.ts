import { commonReference, workflowReference } from '../../../helpers/common-guidance.js';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import {
  getApplyChangeSkillTemplate,
  getArchiveChangeSkillTemplate,
  getBuildSkillTemplate,
  getExploreSkillTemplate,
  getSnackSkillTemplate,
  getXirangProposeSkillTemplate,
} from '../../../../src/core/templates/skill-templates.js';
import { getInternalSubagentTemplates } from '../../../../src/core/shared/subagent-generation.js';
import { guidancePlaceholders } from '../../../../src/core/templates/guidance-templates.js';
import { getCommonSkillTemplate } from '../../../../src/core/templates/workflows/common.js';


const modelContext = commonReference('model/context');

const RETIRED_QUALITY_TOKENS = [
  'xirang verify',
  'verify phase1',
  'verify phase2',
  '--type=',
  'PENDING_VERIFICATION',
  'NO_OPTIMIZATION_NEEDED',
  'affectedFileHashes',
  'optRetries',
  'failedDirections',
  'masterChallenge',
];

describe('shared Change formation fragments', () => {
  it('projects impact analysis and artifact guidance once per applicable route', () => {
    const propose = getXirangProposeSkillTemplate();
    const snack = getSnackSkillTemplate();
    const drafting = workflowReference(propose, 'propose/drafting');
    const impact = guidancePlaceholders['change-impact-analysis']().body;
    const writing = guidancePlaceholders['artifact-write-entry']().body;
    for (const body of [drafting, snack.instructions]) {
      expect(body.split(impact)).toHaveLength(2);
    }
    for (const body of [drafting, workflowReference(propose, 'propose/revision'), workflowReference(snack, 'snack/reconcile')]) {
      expect(body.split(writing)).toHaveLength(2);
    }
  });
});

describe('current CLI documentation', () => {

  it('keeps every active surface free of retired quality tokens', () => {
    const activeSurfaces = {
      'docs/cli.md': readFileSync(path.join(process.cwd(), 'docs', 'cli.md'), 'utf8'),
      'docs/xirang.md': readFileSync(path.join(process.cwd(), 'docs', 'xirang.md'), 'utf8'),
      'docs/getting-started.md': readFileSync(
        path.join(process.cwd(), 'docs', 'getting-started.md'),
        'utf8'
      ),
      ...Object.fromEntries(
        [
          getApplyChangeSkillTemplate,
          getArchiveChangeSkillTemplate,
          getExploreSkillTemplate,
          getXirangProposeSkillTemplate,
          getBuildSkillTemplate,
          getSnackSkillTemplate,
        ].map((createTemplate) => {
          const template = createTemplate();
          return [
            `skill:${template.name}`,
            JSON.stringify(template),
          ];
        })
      ),
      ...Object.fromEntries(
        getInternalSubagentTemplates().map((template) => [
          `agent:${template.name}`,
          JSON.stringify(template),
        ])
      ),
    };

    for (const [surface, content] of Object.entries(activeSurfaces)) {
      for (const token of RETIRED_QUALITY_TOKENS) {
        expect(content, `${surface} still references ${token}`).not.toContain(token);
      }
    }
  });
});

describe('quality gate shared fragments', () => {
  it('exports non-empty strings', () => {
    for (const fragment of [
      getApplyChangeSkillTemplate().referenceFiles!.find(file => file.path === 'references/quality/cli.md')!.content,
    ]) {
      expect(fragment).toBeTypeOf('string');
      expect(fragment.length).toBeGreaterThan(0);
    }
  });
});

describe('Xirang shared context fragment', () => {
  it('renders the public model navigation commands', () => {
    for (const command of [
      'xirang arch outline --format markdown',
      'arch search <query> --limit <n>',
    ]) {
      expect(modelContext).toContain(command);
    }
  });

  it('does not reintroduce retired public CLI or Browser forms', () => {
    for (const token of [
      'xirang change show',
      'xirang change list',
      'xirang change validate',
      '--specs',
      '--type spec',
      '/__xirang/spec',
    ]) {
      expect(modelContext).not.toContain(token);
    }
  });

  it('does not prescribe legacy identity, bindings, hierarchy, or storage layout', () => {
    for (const token of [
      'capabilityId',
      'elementId',
      'metadata.specs',
      'capabilities: []',
      'domain_name.capability_name',
      'opsx-delta',
      '.xirang/architecture/',
      '.xirang/specs',
      'list --specs',
    ]) {
      expect(modelContext).not.toContain(token);
    }
  });
});


describe('默认语义精化路由', () => {
  it('结构形成入口渲染配置查询，不投影旧 reference', () => {
    const common = getCommonSkillTemplate();
    for (const template of [getBuildSkillTemplate(), getExploreSkillTemplate(), getXirangProposeSkillTemplate(), getSnackSkillTemplate()]) {
      expect(template.instructions).toContain('xirang config project --read decomposition');
      expect(template.instructions).not.toContain('xirang-decomposition-use.md');
    }
    expect(common.referenceFiles?.map(file => file.path)).not.toContain('references/decomposition-use.md');
  });
});

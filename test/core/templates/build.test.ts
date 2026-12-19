import { projectReferenceRoutes, workflowReference } from '../../helpers/common-guidance.js';
import { describe, expect, it } from 'vitest';
import { getBuildSkillTemplate } from '../../../src/core/templates/workflows/build.js';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';

describe('xirang-build workflow', () => {
  const build = getBuildSkillTemplate();
  const authoring = workflowReference(build, 'build/authoring');
  const review = workflowReference(build, 'build/review');
  const promotion = workflowReference(build, 'build/promotion');

  it('links the Build phases from the entry and each other', () => {
    for (const [content, phases] of [
      [build.instructions, ['authoring', 'review', 'promotion']],
      [authoring, ['review']],
      [review, ['authoring', 'promotion']],
      [promotion, ['review']],
    ] as const) {
      const routes = projectReferenceRoutes(content).filter(route => route.startsWith('.xirang/references/build/'));
      expect(new Set(routes)).toEqual(new Set(phases.map(phase => `.xirang/references/build/${phase}.md`)));
    }
  });

  it('keeps the shared Build prerequisites free of phase-specific routes', () => {
    const common = getCommonSkillTemplate();
    const isSharedReference = (file: { path: string }) => !file.path.startsWith('references/build/');
    for (const text of [common.instructions, ...(common.referenceFiles ?? []).map(file => file.content),
      ...(build.referenceFiles ?? []).filter(isSharedReference).map(file => file.content)]) {
      expect(text).not.toMatch(/\bbuild\/(?:authoring|review|promotion)\.md\b/i);
    }
  });

  it('projects the Candidate commands, partitions and reviewed snapshot paths', () => {
    for (const option of ['--from current', '--from clean', '--from-path <path>']) {
      expect(build.instructions).toContain(`xirang candidate init ${option}`);
    }
    expect(build.instructions).toContain('.xirang/candidate/build.md');
    expect(authoring).toContain('.xirang/candidate/{metamodel,elements,relationships,views}/');
    expect(review).toContain('xirang candidate check --details');
    expect(promotion).toContain('xirang candidate check --json');
    expect(promotion).toContain('xirang candidate promote --digest <reviewDigest>');
    for (const surface of [review, promotion]) expect(surface).toContain('records/<filename>');
  });

  it('projects the independent Build review response schema', () => {
    const schema = review.match(/```json\s+([\s\S]*?)```/)?.[1];
    expect(JSON.parse(schema!)).toEqual({
      result: 'PASS | FAIL',
      findings: [{
        severity: 'BLOCKER | HIGH',
        identity: expect.any(String),
        issue: expect.any(String),
        authorityEvidence: [expect.any(String)],
        correction: expect.any(String),
      }],
      coverage: { metamodel: true, elements: true, relationships: true, views: true, build: true, authority: true },
    });
  });
});

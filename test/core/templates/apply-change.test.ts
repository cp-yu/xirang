import { phaseReferenceMentions, projectReferenceRoutes, workflowReference } from '../../helpers/common-guidance.js';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { getCommonSkillTemplate } from '../../../src/core/templates/workflows/common.js';
import { describe, expect, it } from 'vitest';

import { getApplyChangeSkillTemplate } from '../../../src/core/templates/workflows/apply-change.js';

const applyReference = (path: string) => {
  const reference = getApplyChangeSkillTemplate().referenceFiles?.find((file) => file.path === path);
  expect(reference).toBeDefined();
  return reference?.content ?? '';
};

describe('apply change workflow template', () => {
  it.each(['quality/optimization', 'quality/seal'])('declares a single direct read route for %s', name => {
    const routes = projectReferenceRoutes(getApplyChangeSkillTemplate().instructions);
    expect(routes.filter(route => route === `.xirang/references/${name}.md`)).toHaveLength(1);
  });

  it('makes repeated-failure guidance reachable from implementation and Review findings only', () => {
    const routes = phaseReferenceMentions(getApplyChangeSkillTemplate(), 'apply/repeated-failure');
    expect(routes.map(({ source }) => source)).toEqual([
      'references/apply/implementation.md', 'references/quality/review-findings.md',
    ]);
  });

  it('keeps the Seal-only path independent of Review and Opt guidance', () => {
    const seal = workflowReference(getApplyChangeSkillTemplate(), 'quality/seal');
    expect(projectReferenceRoutes(seal)).toEqual([
      '.xirang/references/quality/review-findings.md', '.xirang/references/quality/wording-clarification.md',
    ]);
    expect(seal).not.toMatch(/\bquality\/(?:review|optimization)\.md\b/i);
  });

  it('reaches retirement guidance when Apply enters directly at Review', () => {
    const review = workflowReference(getApplyChangeSkillTemplate(), 'quality/review');
    expect(projectReferenceRoutes(review)).toContain('.xirang/references/apply/implementation.md');
    const implementation = workflowReference(getApplyChangeSkillTemplate(), 'apply/implementation');
    expect(projectReferenceRoutes(implementation)).toContain('.xirang/references/implementation/code-retirement.md');
  });

  it('links early partial Review to the findings reference', () => {
    const partial = workflowReference(getApplyChangeSkillTemplate(), 'apply/partial-review');
    expect(projectReferenceRoutes(partial)).toContain('.xirang/references/quality/review-findings.md');
  });

  it('keeps the generated apply reference set complete', () => {
    const references = getApplyChangeSkillTemplate().referenceFiles ?? [];
    expect(references).toHaveLength(21);
    for (const reference of references) {
      expect(reference.content.length).toBeGreaterThan(0);
    }
  });

  it('links Apply preparation to the managed design revision reference', () => {
    expect(projectReferenceRoutes(getApplyChangeSkillTemplate().instructions)).toContain('.xirang/references/apply/design-revision.md');
  });

  it('renders the Git commands used in Worktree Record transfer', () => {
    const handoff = applyReference('references/apply/isolation-worktree.md');
    expect(handoff).toContain('git show :<path>');
    expect(handoff).toContain('git restore --source=<baseCommit> --staged --worktree -- <path>');
    expect(handoff).toContain('git write-tree');
    expect(handoff).toContain('git checkout-index -- <Record-paths>');
  });

  it('routes recovery through impact discovery before batch semantic reads', () => {
    const preparation = getApplyChangeSkillTemplate().instructions + '\n' + getCommonSkillTemplate().referenceFiles!.find(file => file.path === 'references/model/context.md')!.content;
    const impactIndex = preparation.indexOf('xirang arch impact <identity> --depth <n> --json');
    const queryIndex = preparation.indexOf('xirang arch query <identity> --json');

    expect(impactIndex).toBeGreaterThan(-1);
    expect(queryIndex).toBeGreaterThan(impactIndex);
  });

  it('keeps the Xirang philosophy in the skill surface', () => {
    expect(getApplyChangeSkillTemplate().instructions).toContain('xirang-common');
  });

  it('projects model navigation commands and paths', () => {
    const preparation = getApplyChangeSkillTemplate().instructions + '\n' + getCommonSkillTemplate().referenceFiles!.find(file => file.path === 'references/model/context.md')!.content;
    expect(preparation).toContain('xirang arch query');
    expect(preparation).toContain('.xirang/model/{metamodel,elements,relationships,views}/');
    expect(preparation).not.toContain('project.xirang.code-map.yaml');
  });

  it('keeps one reference file per apply workflow step and one per isolation method', () => {
    const template = getApplyChangeSkillTemplate();

    expect(template.referenceFiles?.map((file) => file.path)).toEqual([
      'references/apply/isolation-branch.md',
      'references/apply/isolation-worktree.md',
      'references/apply/isolation-current-branch.md',
      'references/apply/design-revision.md',
      'references/apply/partial-review.md',
      'references/implementation/coding.md',
      'references/experiments/routing.md',
      'references/apply/implementation.md',
      'references/apply/repeated-failure.md',
      'references/apply/output.md',
      'references/quality/review.md',
      'references/quality/correction-review.md',
      'references/quality/review-findings.md',
      'references/quality/optimization.md',
      'references/quality/optimization-failure.md',
      'references/quality/wording-clarification.md',
      'references/quality/seal.md',
      'references/quality/cli.md',
      'references/quality/recovery.md',
      'references/debugging/diagnosis.md',
      'references/implementation/code-retirement.md',
    ]);

    for (const reference of template.referenceFiles?.filter((file) => !file.path.includes('apply-step-2-')) ?? []) {
      const sharedPath = `.xirang/${reference.path}`;

      expect([template.instructions, ...template.referenceFiles!.map(file => file.content)].join('\n')).toContain(sharedPath);
    }
  });

  it('does not project retired Review kind or command tokens', () => {
    const review = applyReference('references/quality/review.md');
    expect(review).not.toContain('supplemental');
    expect(review).not.toContain('--begin');
  });

  it('routes wording recovery using one authoritative next-action table', () => {
    const reference = applyReference('references/quality/wording-clarification.md');
    const { children } = unified().use(remarkParse).use(remarkGfm).parse(reference);
    const start = children.findIndex(node => node.type === 'heading' &&
      node.children.some(inline => inline.type === 'inlineCode' && inline.value === 'wording-clarification'));
    const end = children.findIndex((node, index) => index > start && node.type === 'heading');
    expect(start).toBeGreaterThanOrEqual(0);
    const tables = children.slice(start + 1, end < 0 ? undefined : end).filter(node => node.type === 'table');
    expect(tables).toHaveLength(1);
    const [table] = tables;
    const [header, ...rows] = table.children.map(row => row.children.map(cell => cell.children.map(inline =>
      'value' in inline ? inline.value : '').join('').trim()));
    const inputs = ['stage', 'commitmentsChanged', 'verifiedForIntendedState', 'effectiveClarification', 'optRecorded'];
    expect(header).toHaveLength(inputs.length + 1);
    expect(header).toEqual(expect.arrayContaining(inputs));
    const columns = inputs.map(input => header.indexOf(input));
    const actionColumn = header.findIndex(column => !inputs.includes(column));

    const route = (stage: 'opt' | 'seal', changed: boolean, verified: boolean, recorded: boolean, opt: boolean) => {
      const facts = [stage, changed, verified, recorded, opt].map(String);
      const applicable = rows.filter(row => facts.every((fact, i) => row[columns[i]] === '*' || row[columns[i]] === fact));
      expect(applicable, JSON.stringify(facts)).toHaveLength(1);
      return applicable[0][actionColumn];
    };
    expect(route('opt', false, true, false, false)).toBe('record-clarification(A,B)');
    expect(route('opt', false, true, true, false)).toBe('opt(mode=inspection, baseCommit=B)');
    expect(route('opt', false, true, true, true)).toBe('resume-existing-opt');
    expect(route('seal', false, true, true, false)).toBe('return-to-step-4');
    expect(route('seal', false, true, true, true)).toBe('seal(B)');
    for (const stage of ['opt', 'seal'] as const) {
      expect(route(stage, false, false, false, false)).toBe('verify(B)');
      expect(route(stage, false, false, true, stage === 'seal')).toBe('verify(B)');
      expect(route(stage, true, true, true, stage === 'seal')).toBe('full-change-review(B)');
      expect(route(stage, false, true, false, true)).toBe('full-change-review(B)');
    }
  });

  it('routes isolation without loading mutually exclusive method references', () => {
    const apply = getApplyChangeSkillTemplate();
    const instructions = apply.instructions;

    const routes = instructions.split('\n').flatMap(line => {
      const paths = projectReferenceRoutes(line).filter(path => path.startsWith('.xirang/references/apply/isolation-'));
      return paths.map(path => [line.match(/^\s*-\s*([^:]+):/)?.[1], path]);
    });
    expect(routes).toEqual([
      ['branch', '.xirang/references/apply/isolation-branch.md'],
      ['worktree', '.xirang/references/apply/isolation-worktree.md'],
      ['none/current branch', '.xirang/references/apply/isolation-current-branch.md'],
    ]);
    for (const method of ['branch', 'worktree', 'current-branch']) {
      expect(phaseReferenceMentions(apply, `apply/isolation-${method}`)).toEqual([{
        source: 'stage skill', clause: expect.any(String),
      }]);
    }
  });

  it('routes Apply to the shared test quality reference', () => {
    const instructions = getApplyChangeSkillTemplate().instructions;

    expect(instructions).toContain('testing/test-quality.md');
  });

  it('links the output reference only from the stage skill', () => {
    const apply = getApplyChangeSkillTemplate();
    const output = expect.stringContaining('.xirang/references/apply/output.md');
    expect(phaseReferenceMentions(apply, 'apply/output')).toEqual([{ source: 'stage skill', clause: output }]);
  });

  it('includes the shared Review reference among early Review routes', () => {
    const earlyReview = applyReference('references/apply/partial-review.md');
    expect(projectReferenceRoutes(earlyReview)).toContain('.xirang/references/quality/review.md');
  });

  it('projects bounded model query commands', () => {
    const preparation = getApplyChangeSkillTemplate().instructions + '\n' + getCommonSkillTemplate().referenceFiles!.find(file => file.path === 'references/model/context.md')!.content;

    expect(preparation).toContain('xirang arch impact <identity> --depth <n> --json');
    expect(preparation).toContain('xirang arch query <identity> --json');
    expect(preparation).toContain('--contract');
    expect(preparation).not.toMatch(/arch query[^\n]*(--relations|--depth)/);
  });

  it('renders both Required Correction type tokens in implementation guidance', () => {
    const apply = getApplyChangeSkillTemplate();
    const discipline = workflowReference(apply, 'apply/implementation');

    for (const correctionType of ['`[code_fix]`', '`[artifact_fix]`']) {
      expect(discipline).toContain(correctionType);
    }
  });
});

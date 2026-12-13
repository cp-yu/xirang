import { describe, expect, it } from 'vitest';
import { commandSchemas, reviewerOpinionSchema } from '../../src/core/quality/command-schema.js';
import { z } from 'zod';
import { markdownCodeBlocks } from '../helpers/markdown-script.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

const evidence = { result: 'PASS', summary: 'Reviewed fixture implementation.', findings: [] };
const review = { ...evidence, scope: { dimensions: ['correctness'] }, reviewContext: {
  change: 'demo', projectRoot: '/project', baseCommit: 'b'.repeat(40), commit: 'a'.repeat(40),
  reviewKind: 'full-change', earlyPartial: false,
} };

describe('reviewer output schema binding', () => {
  it('embeds only the formal runtime schema', () => {
    const prompt = getReviewerSubagentTemplate().prompt;
    const schemas = markdownCodeBlocks(prompt, 'json').map(value => JSON.parse(value));
    const formal = z.toJSONSchema(reviewerOpinionSchema, { io: 'input' });
    expect(schemas).toEqual([formal]);
    expect(commandSchemas.review.safeParse({ ...review, reviewContext: { ...review.reviewContext, reviewKind: 'partial' } }).success).toBe(false);
  });

  it('requires a subject for incremental reviews without early goals', () => {
    const reviewContext = { ...review.reviewContext, reviewKind: 'incremental' };
    for (const schema of [commandSchemas.review, reviewerOpinionSchema]) {
      const input = { ...review, reviewContext };
      expect(schema.safeParse(input).success).toBe(false);
      expect(schema.safeParse({ ...input, scope: { ...review.scope, subject: ' ' } }).success).toBe(false);
      expect(schema.safeParse({ ...input, scope: { ...review.scope, subject: 'Corrections on abc' } }).success).toBe(true);
      expect(schema.safeParse({ ...review, reviewContext: { ...reviewContext, earlyPartial: true, goals: ['G1'] } }).success).toBe(true);
    }
  });

  it('accepts strict Reviewer opinions and reserves clarification for the CLI', () => {
    expect(reviewerOpinionSchema.parse(review)).toEqual(review);
    expect(commandSchemas.review.parse(review)).toEqual(review);
    expect(reviewerOpinionSchema.safeParse({ ...review, gitDiffSummary: 'not allowed' }).success).toBe(false);
    const clarification = { ...evidence, commit: 'a'.repeat(40), reviewKind: 'clarification', basedOn: 'b'.repeat(40) };
    expect(commandSchemas.review.parse(clarification)).toEqual(clarification);
    expect(reviewerOpinionSchema.safeParse(clarification).success).toBe(false);
  });
});

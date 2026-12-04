import { describe, expect, it } from 'vitest';
import { commandSchemas, reviewerOpinionSchema } from '../../src/core/quality/command-schema.js';
import { z } from 'zod';
import { markdownCodeBlocks } from '../helpers/markdown-script.js';
import { getReviewerSubagentTemplate } from '../../src/core/templates/workflows/reviewer.js';

const review = { reviewKind: 'full-change', commit: 'a'.repeat(40), result: 'PASS', summary: 'Reviewed fixture implementation.', findings: [] };

describe('reviewer output schema binding', () => {
  it('embeds only the formal runtime schema', () => {
    const prompt = getReviewerSubagentTemplate().prompt;
    const schemas = markdownCodeBlocks(prompt, 'json').map(value => JSON.parse(value));
    const formal = z.toJSONSchema(reviewerOpinionSchema, { io: 'input' });
    expect(schemas).toEqual([formal]);
    expect(commandSchemas.review.safeParse({ ...review, reviewKind: 'partial' }).success).toBe(false);
  });

  it('accepts strict Reviewer opinions and reserves clarification for the CLI', () => {
    expect(reviewerOpinionSchema.parse(review)).toEqual(review);
    expect(commandSchemas.review.parse(review)).toEqual(review);
    expect(reviewerOpinionSchema.safeParse({ ...review, gitDiffSummary: 'not allowed' }).success).toBe(false);
    const clarification = { ...review, reviewKind: 'clarification', basedOn: 'b'.repeat(40) };
    expect(commandSchemas.review.parse(clarification)).toEqual(clarification);
    expect(reviewerOpinionSchema.safeParse(clarification).success).toBe(false);
  });
});

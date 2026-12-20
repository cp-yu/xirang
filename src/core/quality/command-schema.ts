import path from 'node:path';
import { z } from 'zod';

export const QUALITY_SCHEMA_VERSION = 8;
export const text = z.string().regex(/\S/, 'Expected non-empty text.');
export const assignmentId = z.int().positive();
export const commitId = z.string().regex(/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/);
const absolute = text.refine(value => path.posix.isAbsolute(value) || path.win32.isAbsolute(value));
const instanceId = z.string().regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
export const baselineSchema = z.strictObject({ baseCommit: commitId, branchName: text, checkoutRoot: absolute });
export type Baseline = z.infer<typeof baselineSchema>;

const implementationGoalIds = z.array(z.string().regex(/^G(?:0|[1-9]\d*)$/)).min(1);
const references = z.array(assignmentId).min(1);
const review = z.strictObject({
  references: references.optional(),
  evidence: z.array(z.strictObject({ path: text, commit: commitId, description: text })).optional(),
  gaps: z.array(text).optional(),
});
const full = review.extend({ reviewKind: z.literal('full') });
const fullReviewAssignment = z.discriminatedUnion('scope', [
  full.extend({ scope: z.literal('change') }),
  full.extend({ scope: z.literal('group'), goals: z.array(text).min(1) }),
  full.extend({ scope: z.literal('overall'), references }),
]);
const otherReviewAssignments = [
  review.extend({ reviewKind: z.literal('early-partial'), goals: implementationGoalIds }),
  review.extend({ reviewKind: z.literal('follow-up'), subject: text, basis: text }),
] as const;
export const reviewAssignment = z.discriminatedUnion('reviewKind', [fullReviewAssignment, ...otherReviewAssignments]);
export const reviewAssignmentDiscriminators = {
  reviewKind: [full, ...otherReviewAssignments].map(option => option.shape.reviewKind.value),
  scope: fullReviewAssignment.options.map(option => option.shape.scope.value),
};
export const optAssignment = z.strictObject({ readOnly: z.boolean(), scope: text.optional(), constraints: text.optional() });
export const assignments = { review: reviewAssignment, opt: optAssignment };
export type Role = keyof typeof assignments;
export type ReviewAssignment = z.infer<typeof reviewAssignment>;

const context = z.strictObject({ assignmentId, change: text, changeInstanceId: instanceId, projectRoot: absolute, checkoutRoot: absolute, baseline: baselineSchema, commit: commitId });
export const reviewContextSchema = context.extend({ role: z.literal('review'), assignment: reviewAssignment });
export const optContextSchema = context.extend({ role: z.literal('opt'), assignment: optAssignment });
export const contextSchema = z.discriminatedUnion('role', [reviewContextSchema, optContextSchema]);
export type Context = z.infer<typeof contextSchema>;
export type ReviewContext = z.infer<typeof reviewContextSchema>;
export type OptContext = z.infer<typeof optContextSchema>;

const targets = z.array(z.strictObject({
  target: text, completeness: text, correctness: text, coherence: text, risk: text,
  evidence: text, recommendation: text, notes: text.optional(),
})).min(1);
const overall = z.strictObject({ conclusion: text, recommendation: text });
export const reviewOpinions = {
  change: z.strictObject({ targets, overall }),
  group: z.strictObject({ targets }),
  overall: z.strictObject({ overall }),
  'follow-up': z.strictObject({ followUp: overall.extend({ subject: text }) }),
};
export const optOpinions = {
  improve: z.strictObject({
    changes: z.array(z.strictObject({ commit: commitId, improvement: text, benefit: text, files: z.array(text).min(1), impact: text })),
    verification: text, recommendation: text, attempts: z.array(text).optional(), unresolved: z.array(text).optional(),
  }),
  inspect: z.strictObject({ opportunities: z.array(text), recommendation: text }),
};
export const reviewerOpinionSchema = z.union(Object.values(reviewOpinions));
export const optOpinionSchema = z.union(Object.values(optOpinions));
export function reviewDelivery(assignment: ReviewAssignment) {
  if (assignment.reviewKind === 'full') return reviewOpinions[assignment.scope];
  return assignment.reviewKind === 'early-partial' ? reviewOpinions.group : reviewOpinions['follow-up'];
}
export function optDelivery(assignment: OptContext['assignment']) {
  return assignment.readOnly ? optOpinions.inspect : optOpinions.improve;
}

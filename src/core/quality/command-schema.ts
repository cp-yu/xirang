import { z } from 'zod';

export const QUALITY_SCHEMA_VERSION = 6;

const text = z.string().min(1).regex(/\S/);
const findings = z.array(text);

export const reviewKindSchema = z.enum(['full-change', 'incremental']);

const checkoutContext = z.object({ change: text, projectRoot: text, baseCommit: text, commit: text }).strict();
export const reviewContextSchema = checkoutContext.extend({
  reviewKind: reviewKindSchema,
  earlyPartial: z.boolean(),
  implementationFirst: z.literal(true).optional(),
  goals: z.array(text).min(1).optional(),
}).superRefine((context, ctx) => {
  if (context.earlyPartial && context.implementationFirst) {
    ctx.addIssue({ code: 'custom', path: ['implementationFirst'], message: 'Early partial Review requires tasks.' });
  }
  if (context.earlyPartial && context.reviewKind !== 'incremental') {
    ctx.addIssue({ code: 'custom', path: ['reviewKind'], message: 'Early partial Review requires incremental.' });
  }
  if (context.earlyPartial !== (context.goals !== undefined)) {
    ctx.addIssue({ code: 'custom', path: ['goals'], message: 'Supply goals exactly for early partial Review.' });
  }
});
export const optContextSchema = checkoutContext.extend({ reviewedCommit: text });
export type ReviewContext = z.infer<typeof reviewContextSchema>;
export type OptContext = z.infer<typeof optContextSchema>;

export const reviewerOpinionSchema = z.object({
  reviewContext: reviewContextSchema,
  scope: z.object({ dimensions: z.array(text).min(1), subject: text.optional() }).strict(),
  result: z.enum(['PASS', 'FAIL']),
  summary: text,
  findings,
}).strict().superRefine(({ reviewContext, scope }, ctx) => {
  if (reviewContext.reviewKind === 'incremental' && !reviewContext.earlyPartial && scope.subject === undefined) {
    ctx.addIssue({ code: 'custom', path: ['scope', 'subject'], message: 'Specify the subject of the incremental Review.' });
  }
}).meta({
  // JSON Schema cannot infer the cross-field condition from superRefine.
  if: { properties: { reviewContext: { properties: { reviewKind: { const: 'incremental' }, earlyPartial: { const: false } } } } },
  then: { properties: { scope: { required: ['subject'] } } },
});

export const clarificationSchema = z.object({
  reviewKind: z.literal('clarification'),
  commit: text,
  basedOn: text,
  result: z.literal('PASS'),
  summary: text,
  findings,
}).strict();

export const reviewSchema = z.union([reviewerOpinionSchema, clarificationSchema]);

export const optOpinionSchema = z.object({ baseCommit: text, resultCommit: text, summary: text, findings }).strict();
export const optSchema = z.discriminatedUnion('disposition', [
  z.object({ disposition: z.literal('not_performed'), reviewedCommit: text, reason: text }).strict(),
  z.object({
    disposition: z.literal('delivered'),
    reviewedCommit: text,
    opinions: z.array(optOpinionSchema).min(1),
  }).strict(),
]);

export const sealSchema = z.object({
  commit: text,
  canRun: z.boolean(),
  testsExpectedToPass: z.boolean(),
  testScope: text,
  assessment: text,
}).strict();

// Syntax accepts booleans; the Seal gate separately requires affirmative assertions.
export const affirmativeSealSchema = sealSchema.extend({
  canRun: z.literal(true), testsExpectedToPass: z.literal(true),
});

export const qualityOptionMetadata = {
  input: { flags: '--input <json>', label: 'JSON payload' },
  from: { flags: '--from <file>', label: 'JSON file' },
  json: { flags: '--json', label: 'Output JSON' },
} as const;

export const commandSchemas = { review: reviewSchema, opt: optSchema, seal: sealSchema };
export type ReviewerOpinion = z.infer<typeof reviewerOpinionSchema>;
export type Clarification = z.infer<typeof clarificationSchema>;
export type ReviewPayload = z.infer<typeof reviewSchema>;
export type OptPayload = z.infer<typeof optSchema>;
export type SealPayload = z.infer<typeof sealSchema>;

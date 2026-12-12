import { z } from 'zod';
import {
  commandSchemas, qualityOptionMetadata, reviewerOpinionSchema, reviewContextSchema, optContextSchema,
  affirmativeSealSchema, type ReviewPayload, type OptPayload, type SealPayload,
} from './command-schema.js';
import { clarificationDiagnostics, optSequenceDiagnostic, qualityInputDiagnostics, qualityReadDiagnostics, qualityDiagnosticExitCode, qualityStatusDescriptions, qualityStatusGapDescriptions } from './diagnostics.js';

const A = 'a'.repeat(40);
const B = 'b'.repeat(40);
const checkout = { change: 'demo', projectRoot: '/repo', baseCommit: '1'.repeat(40) };
const reviewContext = reviewContextSchema.parse({ ...checkout, commit: A, reviewKind: 'full-change', earlyPartial: false });
const optContext = optContextSchema.parse({ ...checkout, commit: B, reviewedCommit: A });

function renderExamples(label: string, ...examples: Array<ReviewPayload | OptPayload | SealPayload>): string {
  return [`${label} (replace sample Git IDs with real full commit IDs):`,
    ...examples.map(example => `\`\`\`json\n${JSON.stringify(example, null, 2)}\n\`\`\``),
  ].join('\n\n');
}

export const QUALITY_SUBCOMMANDS = ['baseline', 'review', 'opt', 'seal', 'status'] as const;
type SchemaName = keyof typeof commandSchemas;
type OptionName = keyof typeof qualityOptionMetadata;

function option(name: OptionName): string { return qualityOptionMetadata[name].flags; }

export function renderQualityPayloadSchema(name: SchemaName, schema: z.ZodType = commandSchemas[name]): string {
  const jsonSchema = z.toJSONSchema(schema, { io: 'input' });
  return `**${name}**\n\n\`\`\`json\n${JSON.stringify(jsonSchema)}\n\`\`\``;
}

export function renderReviewerOpinionSchema(): string {
  return renderQualityPayloadSchema('review', reviewerOpinionSchema);
}

export function renderQualityCommands(): string {
  return [
    `Subcommands: ${QUALITY_SUBCOMMANDS.map(name => `xirang quality ${name}`).join(', ')}`,
    ...Object.values(qualityOptionMetadata).map(item => `${item.flags}: ${item.label}`),
  ].join('\n');
}

export function renderQualityUsage(name: SchemaName): string {
  return `xirang quality ${name} <change-name> [${option('input')} | ${option('from')}]`;
}

function workspaceUsage(name: SchemaName): string[] {
  if (name === 'seal') return [];
  const command = `xirang workspace ${name}-check ${checkout.change}`;
  const context = name === 'review' ? reviewContext : optContext;
  const initial = name === 'review'
    ? [`${command} --project-root ${checkout.projectRoot} --kind ${reviewContext.reviewKind}`,
       `${command} --project-root ${checkout.projectRoot} --kind ${reviewContext.reviewKind} --implementation-first`,
       `${command} --project-root ${checkout.projectRoot} --kind incremental --early-partial --goals G1 G2`]
    : [`${command} --project-root ${checkout.projectRoot} --reviewed-commit ${optContext.reviewedCommit}`];
  return [...initial, `${command} --context '${JSON.stringify(context)}'`, `${command} --context -`];
}

const examples = {
  review: () => renderExamples('Example Reviewer and main-Agent payloads',
      { reviewContext, scope: { dimensions: ['correctness'] }, result: 'PASS', summary: 'Reviewed required inputs.', findings: ['QUESTION [design D1: supported inputs] Are optional inputs included?'] },
      { reviewKind: 'clarification', commit: B, basedOn: A, result: 'PASS', summary: 'Clarified the reviewed input scope.', findings: [] }),
  opt: () => renderExamples('Example no-change inspection and not-run payloads (the CLI generates opinion IDs)',
      { disposition: 'delivered', reviewedCommit: A, opinions: [{ baseCommit: B, resultCommit: B, summary: 'No changes retained.', findings: [] }] },
      { disposition: 'not_performed', reviewedCommit: A, reason: 'No further efficiency work was warranted.' }),
  seal: () => renderExamples('Example Seal payload',
      { commit: B, canRun: true, testsExpectedToPass: true, testScope: 'Required input cases', assessment: 'Verified the committed state.' }),
};

const diagnostics = { review: Object.values(clarificationDiagnostics), opt: [optSequenceDiagnostic], seal: [] };

export function renderQualityReferenceInputs(name: SchemaName): string {
  return [...workspaceUsage(name), examples[name](), ...diagnostics[name].map(({ code, message }) => `${code}: ${message}`), renderQualityPayloadSchema(name)].join('\n\n');
}

function renderDiagnostics(diagnostics: readonly { code: string; message: string }[]): string[] {
  return diagnostics.map(({ code, message }) => `${code} (exit ${qualityDiagnosticExitCode(code)}): ${message}`);
}

export function renderQualityStatusHelp(): string {
  return [
    'Exit 0: the current Quality status was returned, including a missing record or unmet gates.',
    'Values of status:\n' + Object.entries(qualityStatusDescriptions).map(([value, message]) => `  ${value}: ${message}`).join('\n'),
    'Possible gaps in a successful response:\n' + Object.entries(qualityStatusGapDescriptions).map(([code, message]) => `  ${code}: ${message}`).join('\n'),
    'A missing record returns needs_review and FULL_CHANGE_REVIEW_REQUIRED only.',
    'Read failures:',
    ...renderDiagnostics(qualityReadDiagnostics),
  ].join('\n\n');
}

export function renderQualityCommandHelp(name: SchemaName): string {
  return [
    renderQualityUsage(name),
    ...workspaceUsage(name),
    examples[name](),
    renderQualityPayloadSchema(name, name === 'seal' ? affirmativeSealSchema : commandSchemas[name]),
    'Exit 0: the opinion was recorded successfully.',
    ...renderDiagnostics([...qualityInputDiagnostics.common, ...qualityInputDiagnostics[name]]),
  ].join('\n\n');
}

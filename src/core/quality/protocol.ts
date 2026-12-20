import { z } from 'zod';
import { assignments, optOpinions, reviewOpinions, type Role } from './command-schema.js';

export const qualityCommands = {
  baseline: 'Record or check the implementation baseline. A Change without an identity can initialize only if its Agent Exchange has no unowned local files. Use `--exchange-root` when the worktree isolation record does not yet exist. The `--base` commit must be an ancestor of `HEAD`.',
  review: 'Import `opinion.json` by assignment number from the implementation checkout. The reviewed checkout must still be at the assigned commit.',
  opt: 'Import the Optimization delivery through implementation `HEAD`, or record why Optimization did not run.',
  status: 'Show the baseline and created, delivered and imported assignments. Local delivery does not imply import.',
};
export const flags = {
  assignment: '--assignment <id>', project: '--project-root <root>', assign: '--assign <source>', resume: '--resume',
  reason: '--reason <text>', skip: '--not-performed', base: '--base <commit>', dirty: '--include-dirty', exchangeRoot: '--exchange-root <root>', history: '--history',
};
const examples = {
  review: [{ reviewKind: 'full', scope: 'change' }, { reviewKind: 'full', scope: 'group', goals: ['Reliable imports'] },
    { reviewKind: 'full', scope: 'overall', references: [1, 2] }, { reviewKind: 'early-partial', goals: ['G1'] },
    { reviewKind: 'follow-up', subject: 'Import retry', basis: 'Check the corrected path against the earlier finding.', references: [1] }],
  opt: [{ readOnly: false }, { readOnly: true }],
};
export const exits = 'Exit `0`: success. Exit `1`: operation or association failure. Exit `2`: `INPUT_INVALID`. Use `--json` for a single result including diagnostics on standard output.';

function schema(value: z.ZodType) {
  return '```json\n' + JSON.stringify(z.toJSONSchema(value, { io: 'input' })) + '\n```';
}

export function renderOpinionSchemas(role: Role) {
  const shapes = role === 'review' ? reviewOpinions : optOpinions;
  return Object.entries(shapes).map(([mode, shape]) => {
    const label = mode === 'group' ? 'group or early-partial' : mode === 'inspect' ? 'inspect (readOnly: true)'
      : mode === 'improve' ? 'improve (readOnly: false)' : mode;
    return `**${label}**\n\n${schema(shape)}`;
  }).join('\n\n');
}

export function workspaceUsage(role: Role) {
  const prefix = `xirang workspace ${role}-check <change> ${flags.project}`;
  return [`${prefix} ${flags.assign.replace('<source>', '-')}`, `${prefix} ${flags.assignment}${role === 'opt' ? ' [--resume]' : ''}`];
}

export function workspaceHelp(role: Role) {
  return [
    'Specify the original project root directory as an absolute path. Create the assignment from its checkout with one JSON object on standard input. Read it by assignment number from the original project root directory or a project checkout.',
    'Assignment creation requires a recorded baseline and the assigned branch and commit. Only this Change’s `.quality.json` may be modified in the implementation checkout at the start.',
    role === 'review'
      ? 'For `full` Review with `group` scope, give improvement goal names from `proposal.md`. Only `early-partial` Review uses an independent clean detached checkout and completed implementation goal IDs from `tasks.md`. The `references` field lists imported assignment numbers. Give evidence paths relative to this Change’s Agent Exchange or absolute paths within it, and use full commit IDs.'
      : 'Optimization starts at implementation `HEAD`. Use `--resume` to recheck an undelivered assignment and see the current `HEAD` and uncommitted paths separately.',
    'Examples (one per invocation):', ...examples[role].map(value => JSON.stringify(assignments[role].parse(value))),
    schema(assignments[role]),
  ].join('\n');
}

export function qualityHelp(command: keyof typeof qualityCommands) {
  const args = command === 'baseline' ? '' : command === 'status' ? ' --history' : ' --assignment 1';
  const examples = [`Example: \`xirang quality ${command} demo${args}\``];
  if (command === 'baseline') examples.push('For a worktree before its isolation record exists: `xirang quality baseline demo --exchange-root /absolute/original/project/root`');
  if (command === 'baseline') examples.push('A legacy Change may initialize Exchange identity only when no unowned local material exists. Commit the generated identity file before delegation.');
  if (command === 'opt') examples.push('Or: `xirang quality opt demo --not-performed --reason "No applicable improvement"`');
  if (command === 'review') examples.push('Requires `--assignment <id>`. Assignments of kind `early-partial` require the original clean detached checkout.');
  if (command === 'opt') examples.push('Use `--assignment <id>` or `--not-performed` with `--reason`. The current `HEAD` must descend from or equal the assigned commit; inspection requires equality.');
  if (command === 'opt' || command === 'review') examples.push(
    'Imports require the recorded implementation checkout and branch. Only this Change’s `.quality.json` may be modified there on first import, except during detached Review.',
    'The assignment directory must contain `context.json` and `opinion.json`. Importing the same result again has no effect; importing a conflicting result is not allowed.',
  );
  return [...examples, exits].join('\n');
}

export function renderQualityCommands() {
  const usage = [
    `xirang quality baseline <change> [${flags.base}] [${flags.dirty}] [${flags.exchangeRoot}]`,
    `xirang quality status <change> [${flags.history}]`,
    'xirang workspace changed-files <change>',
    ...(['review', 'opt'] as const).flatMap(role => [...workspaceUsage(role), `xirang quality ${role} <change> ${flags.assignment}`]),
    `xirang quality opt <change> ${flags.skip} ${flags.reason}`,
  ];
  return ['```text', ...usage, '```', '', ...Object.values(qualityCommands), exits].join('\n');
}

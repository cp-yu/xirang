import { z } from 'zod';
import { cliLiteral } from '../../utils/cli-text.js';
import { assignments, optOpinions, reviewOpinions, type Role } from './command-schema.js';

type QualityOption = [flags: string, description: string, required?: true];
const base: QualityOption = ['--base <commit>', 'Set the implementation baseline to this commit.'];
const dirty: QualityOption = ['--include-dirty', 'Include existing uncommitted paths.'];
const exchangeRoot: QualityOption = ['--exchange-root <root>', 'Specify the original project root directory when no isolation record exists.'];
const project: QualityOption = ['--project-root <root>', 'Specify the original project root directory as an absolute path.', true];
const assignment: QualityOption = ['--assignment <id>', 'Identify the assignment by its positive integer number.', true];
const resume: QualityOption = ['--resume', 'Resume the original undelivered Optimization assignment.'];
const reason: QualityOption = ['--reason <text>', 'Give a non-blank reason why Optimization did not run.', true];
const history: QualityOption = ['--history', 'Include the complete Quality record.'];

export const assignmentRoles = Object.keys(assignments) as Role[];
export const assignmentRoleDescription = `Assignment role: ${assignmentRoles.map(cliLiteral).join(' or ')}.`;
export const qualityCommands = {
  baseline: {
    description: 'Record or check the implementation baseline. A Change without an identity can initialize only if its Agent Exchange has no unowned local files. Use `--exchange-root` when the worktree isolation record does not yet exist. The `--base` commit must be an ancestor of `HEAD`.',
    options: [base, dirty, exchangeRoot],
  },
  assign: {
    description: 'Create a Review or Optimization assignment in its checkout from one JSON object on standard input.',
    options: [project],
  },
  open: {
    description: 'Open or resume an existing assignment by number.',
    options: [project, assignment, resume],
  },
  import: {
    description: 'Import `opinion.json` for an existing assignment from the implementation checkout.',
    options: [assignment],
  },
  'skip-opt': {
    description: 'Record why Optimization did not run.',
    options: [reason],
  },
  'changed-files': {
    description: 'List paths changed since the implementation baseline.',
    options: [],
  },
  status: {
    description: 'Show the baseline and created, delivered and imported assignments. Local delivery does not imply import.',
    options: [history],
  },
};
export type QualityCommandName = keyof typeof qualityCommands;
const examples = {
  review: [{ reviewKind: 'full', scope: 'change' }, { reviewKind: 'full', scope: 'group', goals: ['Reliable imports'] },
    { reviewKind: 'full', scope: 'overall', references: [1, 2] }, { reviewKind: 'early-partial', goals: ['G1'] },
    { reviewKind: 'follow-up', subject: 'Import retry', basis: 'Check the corrected path against the earlier finding.', references: [1] }],
  opt: [{ readOnly: false }, { readOnly: true }],
};
const exits = 'Exit `0`: success. Exit `1`: operation or association failure. Exit `2`: `INPUT_INVALID`. Use `--json` for a single result including diagnostics on standard output.';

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

export function assignmentInputHelp(role: Role) {
  const command = `xirang quality assign demo ${role} --project-root /absolute/original/project/root`;
  return [
    `Example: ${cliLiteral(command)} with one JSON object on standard input.`,
    role === 'review'
      ? 'For `full` Review with `group` scope, give improvement goal names from `proposal.md`. Only `early-partial` Review uses an independent clean detached checkout and completed implementation goal IDs from `tasks.md`. The `references` field lists imported assignment numbers. Give absolute evidence paths or paths relative to the original project root (`--project-root`). Files must be inside this Change’s Agent Exchange. Use full commit IDs.'
      : 'Optimization starts at implementation `HEAD`. Set `readOnly` to `true` for inspection or `false` to allow changes.',
    'Input examples (one per invocation):', ...examples[role].map(value => JSON.stringify(assignments[role].parse(value))),
    schema(assignments[role]),
  ].join('\n');
}

export function qualityHelp(command: QualityCommandName) {
  const details: Record<QualityCommandName, string[]> = {
    baseline: [
      'Example: `xirang quality baseline demo`',
      'For a worktree before its isolation record exists: `xirang quality baseline demo --exchange-root /absolute/original/project/root`',
      'A legacy Change may initialize Exchange identity only when no unowned local material exists. Commit the generated identity file before creating an assignment.',
    ],
    assign: [
      'Assignment creation requires a recorded baseline and the assigned branch and commit. Only this Change’s `.quality.json` may be modified in the implementation checkout at the start.',
      ...assignmentRoles.map(role => `\n${assignmentInputHelp(role)}`),
    ],
    open: [
      'Example: `xirang quality open demo --project-root /absolute/original/project/root --assignment 1`',
      'Open from the original project root directory or a project checkout. The context determines the role and checkout, which must match the recorded Change identity and baseline.',
      'The assigned checkout must still be at the assigned commit. Only this Change’s `.quality.json` may be modified in the implementation checkout; a detached `early-partial` Review checkout must be clean.',
      'Use `--resume` only with an undelivered Optimization assignment. If it allows changes, the current commit may descend from the assigned commit and the checkout may contain uncommitted changes.',
    ],
    import: [
      'Example: `xirang quality import demo --assignment 1`',
      'Imports require the recorded implementation checkout and branch, as well as `context.json` and `opinion.json` in the assignment directory. The context determines the delivery schema.',
      'On first import, only this Change’s `.quality.json` may be modified in the checkout used by the assignment; a detached `early-partial` Review checkout must be clean. The reviewed checkout must still be at the assigned commit. An Optimization result must descend from or equal the assigned commit; a read-only assignment requires equality.',
      'Importing the same result again has no effect; importing a conflicting result is not allowed.',
    ],
    'skip-opt': ['Example: `xirang quality skip-opt demo --reason "Optimization was not in scope"`'],
    'changed-files': ['Example: `xirang quality changed-files demo`'],
    status: ['Example: `xirang quality status demo --history`'],
  };
  return [...details[command], exits].join('\n');
}

export function renderQualityCommands() {
  const usage = (Object.keys(qualityCommands) as QualityCommandName[]).map(name => {
    const args = name === 'assign' ? ['<change>', assignmentRoles.join('|')] : ['<change>'];
    return ['xirang quality', name, ...args, ...qualityCommands[name].options.map(([flags, , required]) => required ? flags : `[${flags}]`)].join(' ');
  });
  return ['```text', ...usage, '```', '', ...Object.values(qualityCommands).map(({ description }) => description), exits].join('\n');
}

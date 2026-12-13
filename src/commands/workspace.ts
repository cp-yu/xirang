import { realpath } from 'node:fs/promises';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { Command, Option } from 'commander';
import { reviewTaskIssues } from '../core/parsers/task-structure.js';
import { checkoutIdentity, dirtyPaths, gitBytes, gitOutput } from '../core/quality/baseline.js';
import { optContextSchema, reviewContextSchema, type ReviewContext } from '../core/quality/command-schema.js';
import { assertOptStart, QUALITY_FILE, readQualityRecord, type QualityRecord } from '../core/quality/engine.js';
import { validateChangeExists } from './workflow/shared.js';

async function baselineAt(root: string, name: string) {
  await validateChangeExists(name, root, { activeOnly: true });
  const changeDir = path.join(root, '.xirang', 'changes', name);
  const record = await readQualityRecord(changeDir);
  const { baseline } = record;
  if (!baseline) throw new Error('Missing Change baseline. Run xirang quality baseline first.');
  await gitOutput(root, ['rev-parse', '--verify', baseline.baseCommit + '^{commit}']);
  return { changeDir, baseline, record };
}

function sameRoot(a: string, b: string) {
  return path.relative(a, b) === '';
}

async function snapshot(cwd: string, change: string, projectRoot: string, early = false, lockRoot?: string) {
  if (!projectRoot || !path.isAbsolute(projectRoot)) throw new Error('project-root must be absolute.');
  const { checkoutRoot, branchName } = await checkoutIdentity(cwd);
  if (!sameRoot(await realpath(projectRoot), checkoutRoot)) throw new Error('Launch checkout differs from project-root.');
  const { changeDir, baseline, record } = await baselineAt(checkoutRoot, change);
  const commit = (await gitOutput(checkoutRoot, ['rev-parse', '--verify', 'HEAD^{commit}'])).trim();
  const implementationRoot = sameRoot(baseline.checkoutRoot, checkoutRoot);
  if (early) {
    if (branchName || implementationRoot) throw new Error('Early partial Review requires an independent detached HEAD.');
    await gitOutput(checkoutRoot, ['merge-base', '--is-ancestor', baseline.baseCommit, commit]);
  } else if (!implementationRoot || branchName !== baseline.branchName) {
    throw new Error('Expected the recorded implementation branch and checkout.');
  }
  const directory = path.relative(checkoutRoot, changeDir).split(path.sep).join('/');
  const quality = directory + '/' + QUALITY_FILE;
  const lock = lockRoot && sameRoot(lockRoot, checkoutRoot) ? quality + '.lock' : undefined;
  const dirty = (await dirtyPaths(checkoutRoot, lock)).filter(p => early || p !== quality);
  if (dirty.length) throw new Error('Checkout has uncommitted paths: ' + JSON.stringify(dirty));
  return { record, baseline, directory, context: { change, projectRoot: checkoutRoot, baseCommit: baseline.baseCommit, commit } };
}

async function checkTasks(context: ReviewContext, directory: string) {
  const { projectRoot, commit, implementationFirst, goals } = context;
  const file = directory + '/tasks.md';
  // Never follow a tracked symlink or read the integration branch's live checklist.
  const entry = await gitOutput(projectRoot, ['ls-tree', commit, '--', file]);
  if (!entry && implementationFirst) return;
  if (implementationFirst) throw new Error('--implementation-first requires a Change without tasks.md.');
  if (!/^100(?:644|755) blob /.test(entry)) throw new Error('Expected a committed regular tasks.md; only implementation-first Changes may omit it.');
  const issues = reviewTaskIssues(await gitBytes(projectRoot, ['show', commit + ':' + file]), goals);
  if (issues.length) throw new Error(issues.join('\n'));
}

function requireMatch(expected: object, actual: object) {
  if (isDeepStrictEqual(expected, actual)) return;
  const fields = Object.keys(expected).filter(key => !isDeepStrictEqual(Reflect.get(expected, key), Reflect.get(actual, key)));
  throw new Error('Assignment context mismatch: ' + fields.join(', '));
}

type ReviewAssignment = Pick<ReviewContext, 'projectRoot' | 'reviewKind' | 'earlyPartial' | 'goals' | 'implementationFirst'>;

async function reviewCheck(cwd: string, change: string, assignment: ReviewAssignment, lockRoot?: string) {
  const { projectRoot, reviewKind, earlyPartial, goals, implementationFirst } = assignment;
  const { context, directory, baseline } = await snapshot(cwd, change, projectRoot, earlyPartial, lockRoot);
  const reviewContext = reviewContextSchema.parse({ ...context, reviewKind, earlyPartial,
    ...(goals && { goals }), ...(implementationFirst && { implementationFirst }) });
  await checkTasks(reviewContext, directory);
  return { reviewContext, baseline };
}

/** Called under the write lock. A detached snapshot can have a shorter opinion history. */
export async function checkReviewWrite(root: string, record: QualityRecord, expected: ReviewContext) {
  const writer = await checkoutIdentity(root);
  const lockRoot = await realpath(root);
  if (!record.baseline || !sameRoot(lockRoot, writer.checkoutRoot) || !sameRoot(writer.checkoutRoot, record.baseline.checkoutRoot)
    || writer.branchName !== record.baseline.branchName) {
    throw new Error('Write Review opinions from the recorded implementation branch and checkout.');
  }
  const commonDir = async (cwd: string) => realpath((await gitOutput(cwd, ['rev-parse', '--path-format=absolute', '--git-common-dir'])).trimEnd());
  if (!sameRoot(await commonDir(root), await commonDir(expected.projectRoot))) throw new Error('Review repository differs from the write target.');
  const { baseline, reviewContext } = await reviewCheck(expected.projectRoot, record.changeId, expected, lockRoot);
  requireMatch(expected, reviewContext);
  if (!isDeepStrictEqual(baseline, record.baseline)) throw new Error('Review baseline differs from the write target.');
}

async function readContext(input: string): Promise<unknown> {
  if (input !== '-') return JSON.parse(input);
  if (process.stdin.isTTY) throw new Error('Provide the context as JSON on stdin.');
  let text = '';
  for await (const chunk of process.stdin.setEncoding('utf8')) text += chunk;
  return JSON.parse(text);
}

export async function changedFiles(root: string, name: string) {
  const { baseline } = await baselineAt(root, name);
  const files = await gitOutput(root, ['diff', '--no-ext-diff', '--no-renames', '--name-only', '-z', baseline.baseCommit, 'HEAD', '--']);
  return [...new Set([...files.split('\0').filter(Boolean), ...await dirtyPaths(root)])].sort();
}

export function registerWorkspaceCommands(program: Command) {
  const workspace = program.command('workspace').description('Query a checkout relative to its Change baseline');
  workspace.command('review-check <change-name>')
    .addOption(new Option('--kind <kind>', 'Review assignment').choices(['full-change', 'incremental']))
    .option('--project-root <path>', 'Absolute root of the assigned checkout')
    .option('--early-partial', 'Check an independent detached early partial Review checkout')
    .option('--goals <goalIds...>', 'Completed goals selected for early partial Review')
    .option('--implementation-first', 'Implementation-first Change without tasks.md')
    .addOption(new Option('--context <json>', 'Recheck Review Context (or - for stdin)').conflicts(['kind', 'projectRoot', 'earlyPartial', 'goals', 'implementationFirst']))
    .option('--json', 'Print snapshot as JSON')
    .action(async (name, options) => {
      const expected = options.context === undefined ? undefined : reviewContextSchema.parse(await readContext(options.context));
      const { reviewContext } = await reviewCheck(process.cwd(), name, expected ?? {
        projectRoot: options.projectRoot, reviewKind: options.kind, earlyPartial: !!options.earlyPartial,
        goals: options.goals, implementationFirst: options.implementationFirst,
      });
      if (expected) requireMatch(expected, reviewContext);
      console.log(JSON.stringify({ baseCommit: reviewContext.baseCommit, head: reviewContext.commit, reviewContext }));
    });
  workspace.command('opt-check <change-name>')
    .option('--project-root <path>', 'Absolute implementation checkout root')
    .option('--reviewed-commit <commit>', 'Selected full-change Review commit')
    .addOption(new Option('--context <json>', 'Recheck Opt Context (or - for stdin)').conflicts(['projectRoot', 'reviewedCommit']))
    .option('--json', 'Print Opt Context as JSON')
    .action(async (name, options) => {
      const expected = options.context === undefined ? undefined : optContextSchema.parse(await readContext(options.context));
      const { context, record } = await snapshot(process.cwd(), name, expected?.projectRoot ?? options.projectRoot);
      const actual = optContextSchema.parse({ ...context, reviewedCommit: expected?.reviewedCommit ?? options.reviewedCommit });
      if (expected) requireMatch(expected, actual);
      await assertOptStart(record, actual.projectRoot, actual.reviewedCommit, actual.commit);
      console.log(JSON.stringify(actual));
    });
  workspace.command('changed-files <change-name>').option('--json', 'Print paths as a JSON array')
    .action(async (name, options) => {
      const paths = await changedFiles(process.cwd(), name);
      if (options.json) console.log(JSON.stringify(paths));
      else for (const filename of paths) console.log(filename);
    });
}

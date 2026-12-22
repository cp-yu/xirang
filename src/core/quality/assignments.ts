import { cliLiteral } from '../../utils/cli-text.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { statIfPresent } from '../archive-paths.js';
import { assertChangeDirectory } from '../change-plan.js';
import { ensureExchange, exchangeDirectory, exchangeOwnerId, exchangeRoot, originalProjectRoot, repositoryDirectory } from '../exchange.js';
import { readChangeInstanceId } from '../change-instance.js';
import { changeRoot } from '../model/paths.js';
import { checkoutIdentity, dirtyPaths, gitBytes, pathIsWithin, requireAncestor, resolveBaselineCommit, resolveCommit } from './baseline.js';
import { contextSchema, type Baseline, type OptContext, type ReviewContext } from './command-schema.js';
import { deliveries, fail, QUALITY_FILE, QualityEngineError, readQualityRecord, type QualityRecord } from './engine.js';
import { readJson } from './input.js';
import { checkCommittedTasks } from './review-tasks.js';

/** Exchange failures are plain Errors; only they become the Exchange diagnostic. System and quality errors keep their identity. */
export async function viaExchange<T>(action: () => Promise<T>): Promise<T> {
  try { return await action(); }
  catch (cause) {
    if (cause instanceof SyntaxError) fail('EXCHANGE_UNUSABLE', 'Cannot parse the Exchange checkout isolation record.');
    if (cause instanceof Error && cause.constructor === Error && !('code' in cause)) {
      const { message, suggestion } = cause as Error & { suggestion?: string };
      throw new QualityEngineError('EXCHANGE_UNUSABLE', message, [{ code: 'EXCHANGE_UNUSABLE', message, suggestion }]);
    }
    throw cause;
  }
}

export function requireBaseline(record: QualityRecord) {
  if (!record.baseline) fail('BASELINE_MISSING', 'Missing Change baseline.');
  return record.baseline;
}

export async function requireChangeInstanceId(changeDir: string, change: string) {
  const id = await readChangeInstanceId(changeDir).catch((cause: unknown) => {
    if (cause instanceof Error && cause.constructor === Error && !('code' in cause)) {
      fail('CHANGE_IDENTITY_MISMATCH', cause.message);
    }
    throw cause;
  });
  if (!id) fail('CHANGE_IDENTITY_MISSING', `Change ${cliLiteral(change)} has no instance identity.`);
  return id;
}

export async function activeRecord(root: string, change: string) {
  const dir = changeRoot(root, change);
  assertChangeDirectory(dir);
  if (!(await statIfPresent(dir))?.isDirectory()) fail('CHANGE_UNKNOWN', `There is no active Change ${cliLiteral(change)} at ${cliLiteral(dir)}.`);
  const record = await readQualityRecord(dir);
  return { record, baseline: requireBaseline(record) };
}

export function assignmentPaths(directory: string, id: number) {
  const location = path.join(directory, String(id));
  return { location, contextPath: path.join(location, 'context.json'), deliveryPath: path.join(location, 'opinion.json') };
}

export async function assignmentIds(directory: string) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return entries.filter(e => e.isDirectory() && /^[1-9]\d*$/.test(e.name)).map(e => Number(e.name));
}

export async function readContext(projectRoot: string, change: string, assignmentId: number, checkout?: string) {
  const root = await viaExchange(() => exchangeRoot(projectRoot));
  const directory = root && await viaExchange(() => exchangeDirectory(root, change, { checkout }));
  if (!directory) fail('EXCHANGE_MISSING', `There is no Agent Exchange for Change ${cliLiteral(change)} at ${cliLiteral(projectRoot)}.`);
  const entry = await readContextAt(directory, projectRoot, change, assignmentId);
  // On a by-id lookup only the context identifies the implementation checkout.
  const impl = entry.context.baseline.checkoutRoot;
  if (!checkout && path.relative(projectRoot, impl)) {
    await viaExchange(() => exchangeDirectory(root!, change, { checkout: impl, changeInstanceId: entry.context.changeInstanceId }));
  }
  return entry;
}

export async function readContextAt(directory: string, projectRoot: string, change: string, assignmentId: number) {
  const paths = assignmentPaths(directory, assignmentId);
  if (!(await statIfPresent(paths.location))?.isDirectory()) {
    fail('ASSIGNMENT_UNKNOWN', `Assignment ${cliLiteral(String(assignmentId))} does not exist.`, paths.contextPath);
  }
  const raw = await readJson(paths.contextPath).catch((cause: unknown) => {
    if ((cause as NodeJS.ErrnoException).code === 'ENOENT') {
      fail('ASSIGNMENT_UNKNOWN', `Assignment ${cliLiteral(String(assignmentId))} has no published context.`, paths.contextPath);
    }
    if (cause instanceof QualityEngineError && ['INPUT_INVALID', 'ASSIGNMENT_FILE_INVALID'].includes(cause.code)) {
      fail('ASSIGNMENT_CONTEXT_INVALID', `Cannot read the assignment context at ${cliLiteral(paths.contextPath)} (${cliLiteral(cause.message)}).`, paths.contextPath);
    }
    throw cause;
  });
  const parsed = contextSchema.safeParse(raw);
  if (!parsed.success) fail('ASSIGNMENT_CONTEXT_INVALID', 'Invalid assignment context.', paths.contextPath);
  const context = parsed.data;
  if (context.change !== change || context.assignmentId !== assignmentId || path.relative(context.projectRoot, projectRoot)
    || await viaExchange(() => exchangeOwnerId(directory)) !== context.changeInstanceId) {
    fail('ASSIGNMENT_CONTEXT_MISMATCH', `The assignment context at ${cliLiteral(paths.contextPath)} does not match the Change, assignment number, original project root or Agent Exchange.`);
  }
  return { context, ...paths };
}

export async function checkImplementation(root: string, baseline: Baseline) {
  const actual = await checkoutIdentity(root);
  if (!actual.branchName || path.relative(actual.checkoutRoot, root) || path.relative(root, baseline.checkoutRoot)
    || actual.branchName !== baseline.branchName) fail('CHECKOUT_MISMATCH', 'Expected the recorded implementation branch and checkout.');
}

type PendingReview = Omit<ReviewContext, 'assignmentId'>;
type PendingAssignment = PendingReview | Omit<OptContext, 'assignmentId'>;

async function isEvidenceFile(directory: string, file: string) {
  if (!pathIsWithin(directory, file)) return false;
  try {
    return (await fs.lstat(file)).isFile() && pathIsWithin(directory, await fs.realpath(file));
  } catch (cause) {
    // Invalid paths are registration errors. Preserve permission and I/O failures.
    const { code } = cause as NodeJS.ErrnoException;
    if (code === 'ENOENT' || code === 'ENOTDIR' || code === 'ELOOP' || code === 'ENAMETOOLONG' || code === 'EINVAL') return false;
    throw cause;
  }
}

async function checkReview(context: PendingReview, record: QualityRecord) {
  await checkCommittedTasks(context);
  const { assignment, projectRoot, checkoutRoot, change } = context;
  const refs = assignment.references ?? [];
  const history = deliveries(record);
  const related = refs.map(id => {
    const entry = history.find(item => item.context.assignmentId === id);
    if (!entry) fail('REVIEW_REFERENCE_UNKNOWN', `Unknown opinion reference ${cliLiteral(String(id))} in Change ${cliLiteral(change)}.`);
    return entry;
  });
  if (assignment.reviewKind === 'full' && assignment.scope === 'overall'
    && !related.some(({ context: c }) => c.role === 'review' && c.assignment.reviewKind === 'full' && c.assignment.scope === 'group')) {
    fail('REVIEW_REFERENCE_REQUIRED', 'An Overall Review requires a group Review reference.');
  }
  if (!assignment.evidence?.length) return assignment;
  const root = await viaExchange(() => exchangeRoot(projectRoot));
  const directory = root && await viaExchange(() => exchangeDirectory(root, change, { checkout: context.baseline.checkoutRoot, changeInstanceId: context.changeInstanceId }));
  if (!directory) fail('EXCHANGE_MISSING', `There is no Agent Exchange for the evidence of Change ${cliLiteral(change)}.`);

  const evidence = [];
  for (const item of assignment.evidence) {
    const file = path.resolve(projectRoot, item.path);
    if (item.path.includes('\0') || !await isEvidenceFile(directory, file)) {
      fail('EVIDENCE_INVALID', `Evidence path ${cliLiteral(item.path)} is not a file inside ${cliLiteral(directory)}.`);
    }
    evidence.push({ ...item, path: file });
  }
  // Missing objects are reported per ID, separately from a failed Git invocation.
  const commits = [...new Set(evidence.map(item => item.commit))];
  const objects = await gitBytes(checkoutRoot, ['cat-file', '--batch-check=%(objectname) %(objecttype)'], commits.join('\n') + '\n');
  const lines = objects.toString('ascii').split('\n');
  for (const [index, commit] of commits.entries()) {
    if (lines[index] !== `${commit} commit`) fail('EVIDENCE_INVALID', `Invalid evidence commit ${cliLiteral(commit)}.`);
  }
  return { ...assignment, evidence };
}

/** Read at the actual checkout named by the assignment, not the caller's cwd. */
export async function verify(context: PendingAssignment, record: QualityRecord, operation: 'start' | 'resume' | 'import') {
  const { projectRoot, change, checkoutRoot, commit, baseline } = context;
  if (record.changeId !== change || !isDeepStrictEqual(baseline, record.baseline)) fail('BASELINE_MISMATCH', 'Assignment baseline mismatch.');
  const instanceId = await requireChangeInstanceId(changeRoot(checkoutRoot, change), change);
  if (instanceId !== context.changeInstanceId) fail('CHANGE_IDENTITY_MISMATCH', 'Assignment Change identity mismatch.');
  const impl = baseline.checkoutRoot;
  const implementationInstanceId = await requireChangeInstanceId(changeRoot(impl, change), change);
  if (implementationInstanceId !== context.changeInstanceId) fail('CHANGE_IDENTITY_MISMATCH', 'Implementation Change identity mismatch.');
  await checkImplementation(impl, baseline);
  const original = await viaExchange(() => originalProjectRoot(impl, changeRoot(impl, change)));
  if (path.relative(original, projectRoot)) fail('ASSIGNMENT_ORIGINAL_ROOT_MISMATCH', `Original project root directory ${cliLiteral(projectRoot)} does not match ${cliLiteral(original)}.`);
  const early = context.role === 'review' && context.assignment.reviewKind === 'early-partial';
  const separate = !!path.relative(impl, checkoutRoot);
  if (early !== separate) fail('CHECKOUT_KIND_MISMATCH', 'Only `early-partial` Review requires an independent detached checkout.');
  if (early) {
    if (path.relative(await viaExchange(() => repositoryDirectory(impl)), await viaExchange(() => repositoryDirectory(checkoutRoot)))
      || (await checkoutIdentity(checkoutRoot)).branchName) fail('CHECKOUT_KIND_MISMATCH', 'Expected a detached checkout of the same repository.');
    const snapshot = await activeRecord(checkoutRoot, change);
    if (!isDeepStrictEqual(snapshot.baseline, baseline)) fail('BASELINE_MISMATCH', 'Detached Review baseline mismatch.');
  }
  const head = await resolveCommit(checkoutRoot, 'HEAD');
  const baseCommit = await resolveBaselineCommit(checkoutRoot, baseline.baseCommit);
  await requireAncestor(checkoutRoot, baseCommit, commit);
  const improving = context.role === 'opt' && !context.assignment.readOnly;
  if (improving && operation !== 'start') await requireAncestor(checkoutRoot, commit, head);
  else if (head !== commit) {
    const message = `Checkout at ${cliLiteral(head)} does not match the assigned commit ${cliLiteral(commit)}.`;
    throw new QualityEngineError('CHECKOUT_HEAD_CHANGED', message, [{ code: 'CHECKOUT_HEAD_CHANGED', message, expected: commit, actual: head }]);
  }
  const quality = path.relative(impl, path.join(changeRoot(impl, change), QUALITY_FILE)).split(path.sep).join('/');
  const dirty = await dirtyPaths(checkoutRoot, operation === 'import' && !early ? quality + '.lock' : undefined);
  const outside = dirty.filter(file => early || file !== quality);
  if (outside.length && !(improving && operation === 'resume')) {
    throw new QualityEngineError('CHECKOUT_DIRTY', `Checkout has uncommitted paths: ${outside.map(cliLiteral).join(', ')}.`,
      outside.map(name => ({ code: 'CHECKOUT_DIRTY', path: name, message: 'Uncommitted path.' })));
  }
  if (context.role === 'review') return { head, dirty, assignment: await checkReview(context, record) };
  const related = record.opt?.disposition === 'delivered' ? record.opt.opinions : [];
  return { head, dirty, assignment: context.assignment, related };
}

type Request = Pick<ReviewContext, 'role' | 'assignment'> | Pick<OptContext, 'role' | 'assignment'>;

export async function assign(cwd: string, projectRoot: string, change: string, request: Request) {
  const checkoutRoot = await fs.realpath(cwd);
  const { baseline } = await activeRecord(checkoutRoot, change);
  if (path.relative(await viaExchange(() => repositoryDirectory(checkoutRoot)), await viaExchange(() => repositoryDirectory(baseline.checkoutRoot)))) {
    fail('REPOSITORY_MISMATCH', 'Assignment checkout belongs to another repository.');
  }
  const commit = await resolveCommit(checkoutRoot, 'HEAD');
  const { record } = await activeRecord(baseline.checkoutRoot, change);
  const instanceId = await requireChangeInstanceId(changeRoot(checkoutRoot, change), change);
  const candidate = { ...request, changeInstanceId: instanceId, projectRoot, change, baseline, checkoutRoot, commit };
  const verified = await verify(candidate, record, 'start');
  const directory = (await viaExchange(async () => exchangeDirectory(await ensureExchange(projectRoot), change, {
    create: true, checkout: baseline.checkoutRoot, changeInstanceId: instanceId,
  })))!;
  for (;;) {
    const current = await activeRecord(baseline.checkoutRoot, change);
    if (!isDeepStrictEqual(current.baseline, baseline)) fail('BASELINE_MISMATCH', 'Implementation baseline changed.');
    const ids = [...await assignmentIds(directory), ...deliveries(current.record).map(item => item.context.assignmentId)];
    const assignmentId = ids.reduce((max, id) => Math.max(max, id), 0) + 1;
    const context = contextSchema.parse({ ...candidate, assignmentId });
    const paths = assignmentPaths(directory, assignmentId);
    try { await fs.mkdir(paths.location); }
    catch (cause) {
      if ((cause as NodeJS.ErrnoException).code === 'EEXIST' && (await fs.lstat(paths.location)).isDirectory()) continue;
      throw cause;
    }
    // A failed publication reserves its number, but never publishes a partial context.
    const temporary = path.join(paths.location, '.context.tmp');
    await fs.writeFile(temporary, JSON.stringify(context, null, 2) + '\n', { flag: 'wx' });
    await fs.rename(temporary, paths.contextPath);
    return { assignmentId, ...paths, context, ...verified };
  }
}

export async function openAssignment(projectRoot: string, change: string, id: number, resume: boolean) {
  const entry = await readContext(projectRoot, change, id);
  const { context } = entry;
  if (resume && context.role !== 'opt') {
    fail('ASSIGNMENT_CONTEXT_MISMATCH', 'Option `--resume` requires an Optimization assignment.');
  }
  const { record } = await activeRecord(context.baseline.checkoutRoot, change);
  if (resume && (await statIfPresent(entry.deliveryPath) || deliveries(record).some(d => d.context.assignmentId === id))) {
    fail('ASSIGNMENT_ALREADY_DELIVERED', `Assignment ${cliLiteral(String(id))} has already been delivered or imported.`);
  }
  const verified = await verify(context, record, resume ? 'resume' : 'start');
  return { ...entry, ...verified };
}

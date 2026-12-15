import { promises as fs } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { statIfPresent } from '../archive-paths.js';
import { assertChangeDirectory } from '../change-plan.js';
import { ensureExchange, exchangeDirectory, exchangeOwnerId, exchangeRoot, originalProjectRoot, repositoryDirectory } from '../exchange.js';
import { readChangeInstanceId } from '../change-instance.js';
import { changeRoot } from '../model/paths.js';
import { checkoutIdentity, dirtyPaths, pathIsWithin, requireAncestor, resolveCommit } from './baseline.js';
import { contextSchema, type Baseline, type OptContext, type ReviewContext, type Role } from './command-schema.js';
import { deliveries, QUALITY_FILE, readQualityRecord, type QualityRecord } from './engine.js';
import { readJson } from './input.js';
import { checkCommittedTasks } from './review-tasks.js';

export async function activeRecord(root: string, change: string) {
  const dir = changeRoot(root, change);
  assertChangeDirectory(dir);
  if (!(await statIfPresent(dir))?.isDirectory()) throw new Error(`Missing active Change: ${dir}`);
  const record = await readQualityRecord(dir);
  if (!record.baseline) throw new Error('Missing Change baseline. Run xirang quality baseline first.');
  return { record, baseline: record.baseline };
}

export function assignmentPaths(directory: string, id: number) {
  const location = path.join(directory, String(id));
  return { location, contextPath: path.join(location, 'context.json'), deliveryPath: path.join(location, 'opinion.json') };
}

export async function assignmentIds(directory: string) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return entries.filter(e => e.isDirectory() && /^[1-9]\d*$/.test(e.name)).map(e => Number(e.name));
}

export async function readContext(projectRoot: string, change: string, assignmentId: number, role: Role, checkout?: string) {
  const root = await exchangeRoot(projectRoot);
  const directory = root && await exchangeDirectory(root, change, { checkout });
  if (!directory) throw new Error(`No Exchange for ${change} at ${projectRoot}.`);
  const entry = await readContextAt(directory, projectRoot, change, assignmentId, role);
  // On a by-id lookup only the context identifies the implementation checkout.
  const impl = entry.context.baseline.checkoutRoot;
  if (!checkout && path.relative(projectRoot, impl)) {
    await exchangeDirectory(root!, change, { checkout: impl, changeInstanceId: entry.context.changeInstanceId });
  }
  return entry;
}

export async function readContextAt(directory: string, projectRoot: string, change: string, assignmentId: number, role?: Role) {
  const paths = assignmentPaths(directory, assignmentId);
  if (!(await statIfPresent(paths.location))?.isDirectory()) throw new Error(`Missing assignment directory: ${paths.location}`);
  const context = contextSchema.parse(await readJson(paths.contextPath));
  if (context.change !== change || context.assignmentId !== assignmentId || (role && context.role !== role)
    || path.relative(context.projectRoot, projectRoot)
    || await exchangeOwnerId(directory) !== context.changeInstanceId) {
    throw new Error(`Assignment context mismatch: ${paths.contextPath}`);
  }
  return { context, ...paths };
}

export async function checkImplementation(root: string, baseline: Baseline) {
  const actual = await checkoutIdentity(root);
  if (!actual.branchName || path.relative(actual.checkoutRoot, root) || path.relative(root, baseline.checkoutRoot)
    || actual.branchName !== baseline.branchName) throw new Error('Expected the recorded implementation branch and checkout.');
}

type PendingReview = Omit<ReviewContext, 'assignmentId'>;
type PendingAssignment = PendingReview | Omit<OptContext, 'assignmentId'>;

async function checkReview(context: PendingReview, record: QualityRecord) {
  await checkCommittedTasks(context);
  const { assignment, projectRoot, checkoutRoot, change } = context;
  const refs = assignment.references ?? [];
  const history = deliveries(record);
  const related = refs.map(id => {
    const entry = history.find(item => item.context.assignmentId === id);
    if (!entry) throw new Error(`Unknown opinion reference ${id} in ${change}.`);
    return entry;
  });
  if (assignment.reviewKind === 'full' && assignment.scope === 'overall'
    && !related.some(({ context: c }) => c.role === 'review' && c.assignment.reviewKind === 'full' && c.assignment.scope === 'group')) {
    throw new Error('An overall assessment requires a group Review reference.');
  }
  if (assignment.evidence?.length) {
    const root = await exchangeRoot(projectRoot);
    const directory = root && await exchangeDirectory(root, change, { checkout: context.baseline.checkoutRoot, changeInstanceId: context.changeInstanceId });
    if (!directory) throw new Error(`Missing Exchange for evidence: ${change}.`);
    for (const item of assignment.evidence) {
      const file = path.resolve(directory, item.path);
      const stat = await statIfPresent(file);
      if (!pathIsWithin(directory, file) || !stat?.isFile() || !pathIsWithin(directory, await fs.realpath(file))) {
        throw new Error(`Expected an evidence file inside ${directory}: ${item.path}`);
      }
      if (await resolveCommit(checkoutRoot, item.commit) !== item.commit) throw new Error(`Invalid evidence commit: ${item.commit}`);
    }
  }
  return related;
}

/** Read at the actual checkout named by the assignment, not the caller's cwd. */
export async function verify(context: PendingAssignment, record: QualityRecord, operation: 'start' | 'resume' | 'import') {
  const { projectRoot, change, checkoutRoot, commit, baseline } = context;
  if (record.changeId !== change || !isDeepStrictEqual(baseline, record.baseline)) throw new Error('Assignment baseline mismatch.');
  const instanceId = await readChangeInstanceId(changeRoot(checkoutRoot, change));
  if (instanceId !== context.changeInstanceId) throw new Error('Assignment Change identity mismatch.');
  const impl = baseline.checkoutRoot;
  const implementationInstanceId = await readChangeInstanceId(changeRoot(impl, change));
  if (implementationInstanceId !== context.changeInstanceId) throw new Error('Implementation Change identity mismatch.');
  await checkImplementation(impl, baseline);
  const original = await originalProjectRoot(impl, changeRoot(impl, change));
  if (path.relative(original, projectRoot)) throw new Error(`Expected original project root: ${original}`);
  const early = context.role === 'review' && context.assignment.reviewKind === 'early-partial';
  const separate = !!path.relative(impl, checkoutRoot);
  if (early !== separate) throw new Error('Only early partial Review requires an independent detached HEAD.');
  if (early) {
    const reviewInstanceId = await readChangeInstanceId(changeRoot(checkoutRoot, change));
    if (reviewInstanceId !== context.changeInstanceId) throw new Error('Detached Review Change identity mismatch.');
    if (path.relative(await repositoryDirectory(impl), await repositoryDirectory(checkoutRoot))
      || (await checkoutIdentity(checkoutRoot)).branchName) throw new Error('Expected a detached checkout of the same repository.');
    const snapshot = await activeRecord(checkoutRoot, change);
    if (!isDeepStrictEqual(snapshot.baseline, baseline)) throw new Error('Detached Review baseline mismatch.');
  }
  const head = await resolveCommit(checkoutRoot, 'HEAD');
  await requireAncestor(checkoutRoot, baseline.baseCommit, commit);
  const improving = context.role === 'opt' && !context.assignment.readOnly;
  if (improving && operation !== 'start') await requireAncestor(checkoutRoot, commit, head);
  else if (head !== commit) throw new Error(`HEAD changed: expected ${commit}, found ${head}.`);
  const quality = path.relative(impl, path.join(changeRoot(impl, change), QUALITY_FILE)).split(path.sep).join('/');
  const dirty = await dirtyPaths(checkoutRoot, operation === 'import' && !early ? quality + '.lock' : undefined);
  const outside = dirty.filter(file => early || file !== quality);
  if (outside.length && !(improving && operation === 'resume')) throw new Error('Checkout has uncommitted paths: ' + JSON.stringify(outside));
  const related = context.role === 'review' ? await checkReview(context, record)
    : record.opt?.disposition === 'delivered' ? record.opt.opinions : [];
  return { head, dirty, related };
}

type Request = Pick<ReviewContext, 'role' | 'assignment'> | Pick<OptContext, 'role' | 'assignment'>;

export async function assign(cwd: string, projectRoot: string, change: string, request: Request) {
  const checkoutRoot = await fs.realpath(cwd);
  const { baseline } = await activeRecord(checkoutRoot, change);
  if (path.relative(await repositoryDirectory(checkoutRoot), await repositoryDirectory(baseline.checkoutRoot))) {
    throw new Error('Assignment checkout belongs to another repository.');
  }
  const commit = await resolveCommit(checkoutRoot, 'HEAD');
  const { record } = await activeRecord(baseline.checkoutRoot, change);
  const instanceId = await readChangeInstanceId(changeRoot(checkoutRoot, change));
  if (!instanceId) throw new Error(`Missing Change instance identity: ${change}.`);
  const candidate = { ...request, changeInstanceId: instanceId, projectRoot, change, baseline, checkoutRoot, commit };
  await verify(candidate, record, 'start');
  const directory = (await exchangeDirectory(await ensureExchange(projectRoot), change, {
    create: true, checkout: baseline.checkoutRoot, changeInstanceId: instanceId,
  }))!;
  for (;;) {
    const current = await activeRecord(baseline.checkoutRoot, change);
    if (!isDeepStrictEqual(current.baseline, baseline)) throw new Error('Implementation baseline changed.');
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
    return { assignmentId, ...paths, context };
  }
}

export async function openAssignment(projectRoot: string, change: string, id: number, role: Role, resume: boolean) {
  const entry = await readContext(projectRoot, change, id, role);
  const { context } = entry;
  const { record } = await activeRecord(context.baseline.checkoutRoot, change);
  if (resume && (await statIfPresent(entry.deliveryPath) || deliveries(record).some(d => d.context.assignmentId === id))) {
    throw new Error(`Assignment ${id} has already been delivered or imported.`);
  }
  const { head, dirty, related } = await verify(context, record, resume ? 'resume' : 'start');
  return { ...entry, related, ...(resume && { head, dirty }) };
}

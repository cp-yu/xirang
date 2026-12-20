import { cliLiteral } from '../../utils/cli-text.js';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readChangeInstanceId } from '../change-instance.js';
import { statIfPresent } from '../archive-paths.js';
import { exchangeDirectory, exchangeRoot, originalProjectRoot } from '../exchange.js';
import { assignmentIds, readContextAt, requireChangeInstanceId, viaExchange } from './assignments.js';
import { type Context, optDelivery, reviewDelivery } from './command-schema.js';
import { deliveries, loadQualityRecord, QualityEngineError, type QualityRecord } from './engine.js';
import { readJson } from './input.js';

export type AssignmentStatus = 'created' | 'delivered' | 'imported';

export interface AssignmentFact {
  id: number; role: Context['role']; kind: string; scope?: string; goals?: string[]; subject?: string;
  commit: string; status: AssignmentStatus; resultCommit?: string;
}

export interface QualityGap { code: string; message: string; assignmentId?: number }

/** Review kind is `full`, `early-partial` or `follow-up`; Opt kind is `improve` or `inspect`. */
function assignmentFact({ assignmentId, role, assignment, commit }: Context, status: AssignmentStatus): AssignmentFact {
  const common = { id: assignmentId, role, commit, status };
  if (role === 'opt') return { ...common, kind: assignment.readOnly ? 'inspect' : 'improve', ...(assignment.scope && { scope: assignment.scope }) };
  return {
    ...common, kind: assignment.reviewKind,
    ...('scope' in assignment && { scope: assignment.scope }),
    ...('goals' in assignment && { goals: assignment.goals }),
    ...('subject' in assignment && { subject: assignment.subject }),
  };
}

function reviewScope(context: Context) {
  const { id, kind, scope, goals, subject, commit } = assignmentFact(context, 'imported');
  return { id, kind, scope, goals, subject, commit };
}

function gapFrom(error: unknown, fallback: string, assignmentId?: number): QualityGap {
  const code = error instanceof QualityEngineError ? error.code : fallback;
  return { code, message: error instanceof Error ? error.message : String(error), ...(assignmentId !== undefined && { assignmentId }) };
}

/** This projection never opens Exchange or Git. */
export function qualityFacts(record: QualityRecord) {
  const reviews = record.reviews.map(({ context }) => {
    const { assignmentId, commit, assignment } = context;
    return { assignmentId, commit, reviewKind: assignment.reviewKind,
      ...('scope' in assignment && { scope: assignment.scope }), ...('goals' in assignment && { goals: assignment.goals }),
      ...('subject' in assignment && { subject: assignment.subject }), ...('references' in assignment && { references: assignment.references }) };
  });
  const opt = record.opt?.disposition === 'delivered' ? {
    disposition: 'delivered', opinions: record.opt.opinions.map(({ context, resultCommit }) => ({
      assignmentId: context.assignmentId, ...context.assignment, baseCommit: context.commit, resultCommit,
    })),
  } : record.opt;
  return { reviews, opt };
}

export async function qualityStatus(projectRoot: string, dir: string, history: boolean) {
  const record = await loadQualityRecord(dir);
  const change = path.basename(dir);
  const imported = new Map((record ? deliveries(record) : []).map(d => [d.context.assignmentId, d]));
  const gaps: QualityGap[] = [];
  const assignments = new Map<number, AssignmentFact>();
  for (const [id, entry] of imported) {
    assignments.set(id, { ...assignmentFact(entry.context, 'imported'), ...('resultCommit' in entry && { resultCommit: entry.resultCommit }) });
  }
  // A previous Change of the same name can leave an Exchange even before this baseline exists.
  try {
    const original = await viaExchange(() => originalProjectRoot(projectRoot, dir));
    const exchange = await viaExchange(() => exchangeRoot(original));
    const changeInstanceId = record?.baseline ? await requireChangeInstanceId(dir, change) : await readChangeInstanceId(dir);
    const directory = exchange && await viaExchange(() => exchangeDirectory(exchange, change, { checkout: projectRoot, changeInstanceId }));
    const ids = new Set(directory ? await assignmentIds(directory) : []);
    for (const id of imported.keys()) {
      if (!ids.has(id)) gaps.push({ code: 'ASSIGNMENT_DIRECTORY_MISSING', message: `The local directory for assignment ${cliLiteral(String(id))} is missing.`, assignmentId: id });
    }
    for (const id of ids) {
      try {
        const { context, deliveryPath } = await readContextAt(directory!, original, change, id);
        const prior = imported.get(id);
        if (!isDeepStrictEqual(context.baseline, record?.baseline) || (prior && !isDeepStrictEqual(prior.context, context))) {
          throw new QualityEngineError('ASSIGNMENT_CONTEXT_MISMATCH', 'Local assignment does not match the recorded baseline or context.');
        }
        const file = await statIfPresent(deliveryPath);
        if (!prior) assignments.set(id, assignmentFact(context, file?.isFile() ? 'delivered' : 'created'));
        if (file) {
          const raw = await readJson(deliveryPath).catch((cause: unknown) => {
            if (cause instanceof QualityEngineError && cause.code === 'INPUT_INVALID') {
              throw new QualityEngineError('DELIVERY_INVALID', cause.message);
            }
            throw cause;
          });
          const schema = context.role === 'review' ? reviewDelivery(context.assignment) : optDelivery(context.assignment);
          if (!schema.safeParse(raw).success) throw new QualityEngineError('DELIVERY_INVALID', `Invalid delivery at ${cliLiteral(deliveryPath)}.`);
          if (prior && !isDeepStrictEqual(prior.opinion, raw)) throw new QualityEngineError('DELIVERY_CONFLICT', 'Delivery differs from imported opinion.');
        } else if (prior) gaps.push({ code: 'DELIVERY_MISSING', message: `The local delivery for assignment ${cliLiteral(String(id))} is missing.`, assignmentId: id });
      } catch (error) {
        const fact = gapFrom(error, 'ASSIGNMENT_UNREADABLE', id);
        gaps.push({ ...fact, message: `Assignment ${cliLiteral(String(id))}: ${fact.message}` });
      }
    }
  } catch (error) { gaps.push(gapFrom(error, 'EXCHANGE_UNREADABLE')); }
  const listed = [...assignments.values()].sort((a, b) => a.id - b.id);
  const latest = record?.reviews.at(-1);
  const baseline = record?.baseline;
  return {
    change,
    record: record ? 'present' : 'absent',
    baseline: baseline ? { status: 'recorded', ...baseline } : { status: 'missing', next: `xirang quality baseline ${change}` },
    review: {
      full: record?.reviews.some(({ context: { assignment } }) => assignment.reviewKind === 'full' && assignment.scope !== 'group') ? 'imported' : 'absent',
      ...(latest && { latest: reviewScope(latest.context) }),
    },
    opt: record?.opt?.disposition === 'not-performed' ? { status: 'not-performed', reason: record.opt.reason }
      : { status: record?.opt?.disposition === 'delivered' ? 'delivered' : 'absent' },
    assignments: listed,
    outstanding: listed.filter(item => item.status !== 'imported').map(item => item.id),
    gaps,
    ...(history && record && { history: record }),
  };
}

export type QualityStatus = Awaited<ReturnType<typeof qualityStatus>>;

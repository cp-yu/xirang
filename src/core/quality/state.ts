import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { statIfPresent } from '../archive-paths.js';
import { exchangeDirectory, exchangeRoot, originalProjectRoot } from '../exchange.js';
import { readChangeInstanceId } from '../change-instance.js';
import { assignmentIds, readContextAt } from './assignments.js';
import { type Context, optDelivery, reviewDelivery } from './command-schema.js';
import { deliveries, loadQualityRecord, type QualityRecord } from './engine.js';
import { readJson } from './input.js';

function scope({ assignmentId, role, assignment, commit }: Context) {
  return { assignmentId, role, commit, ...assignment };
}

/** This projection never opens Exchange or Git. */
export function qualityFacts(record: QualityRecord) {
  const reviews = record.reviews.map(({ context, opinion }) => {
    const { assignmentId, commit, assignment } = context;
    return { assignmentId, commit, reviewKind: assignment.reviewKind, overall: 'overall' in opinion,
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
  const gaps: string[] = [];
  const assignments = new Map<number, object>();
  for (const [id, entry] of imported) {
    assignments.set(id, { ...scope(entry.context), status: 'imported', ...('resultCommit' in entry && { resultCommit: entry.resultCommit }) });
  }
  try {
    const original = await originalProjectRoot(projectRoot, dir);
    const exchange = await exchangeRoot(original);
    const changeInstanceId = await readChangeInstanceId(dir);
    if (!changeInstanceId) throw new Error(`Missing Change instance identity: ${dir}`);
    const directory = exchange && await exchangeDirectory(exchange, change, { checkout: projectRoot, changeInstanceId });
    const ids = new Set(directory ? await assignmentIds(directory) : []);
    for (const id of imported.keys()) if (!ids.has(id)) gaps.push(`Assignment ${id}: local directory missing.`);
    for (const id of ids) {
      try {
        const { context, deliveryPath } = await readContextAt(directory!, original, change, id);
        const prior = imported.get(id);
        if (!isDeepStrictEqual(context.baseline, record?.baseline) || (prior && !isDeepStrictEqual(prior.context, context))) {
          throw new Error('Local assignment does not match the recorded baseline or context.');
        }
        const file = await statIfPresent(deliveryPath);
        if (!prior) assignments.set(id, { ...scope(context), status: file?.isFile() ? 'delivered' : 'created' });
        if (file) {
          const raw = await readJson(deliveryPath);
          const schema = context.role === 'review' ? reviewDelivery(context.assignment) : optDelivery(context.assignment);
          if (!schema.safeParse(raw).success) throw new Error(`Invalid delivery: ${deliveryPath}`);
          if (prior && !isDeepStrictEqual(prior.opinion, raw)) throw new Error('Delivery differs from imported opinion.');
        } else if (prior) gaps.push(`Assignment ${id}: local delivery missing.`);
      } catch (error) { gaps.push(`Assignment ${id}: ${String(error)}`); }
    }
  } catch (error) { gaps.push(String(error)); }
  return {
    qualityStatus: record ? 'PRESENT' : 'MISSING', baseline: record?.baseline,
    ...(record ? qualityFacts(record) : { reviews: [], opt: null }),
    assignments: [...assignments.keys()].sort((a, b) => a - b).map(id => assignments.get(id)), gaps,
    ...(history && record && { record }),
  };
}

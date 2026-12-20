import { cliLiteral } from '../../utils/cli-text.js';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { originalProjectRoot } from '../exchange.js';
import { statIfPresent } from '../archive-paths.js';
import { checkImplementation, readContext, requireBaseline, verify, viaExchange } from './assignments.js';
import { requireAncestor, resolveCommit } from './baseline.js';
import { optDelivery, reviewDelivery, type Role } from './command-schema.js';
import { deliveries, QualityEngineError, transactQualityRecord } from './engine.js';
import { parse, readJson } from './input.js';

export async function importOpinion(root: string, dir: string, role: Role, id: number) {
  await transactQualityRecord(dir, async record => {
    await checkImplementation(root, requireBaseline(record));
    const projectRoot = await viaExchange(() => originalProjectRoot(root, dir));
    const { context, deliveryPath } = await readContext(projectRoot, path.basename(dir), id, role, root);
    if (!await statIfPresent(deliveryPath)) throw new QualityEngineError('DELIVERY_MISSING', `Delivery file ${cliLiteral(deliveryPath)} is missing.`);
    const raw = await readJson(deliveryPath);
    const previous = deliveries(record).find(item => item.context.assignmentId === id);
    if (previous) {
      if (isDeepStrictEqual(previous.context, context) && isDeepStrictEqual(previous.opinion, raw)) return record;
      throw new QualityEngineError('ASSIGNMENT_CONFLICT', `Assignment ${cliLiteral(String(id))} already has a different context or delivery.`);
    }
    const { head } = await verify(context, record, 'import');
    if (context.role === 'review') {
      const opinion = parse(reviewDelivery(context.assignment), raw);
      return { ...record, reviews: [...record.reviews, { context, opinion }] };
    }
    const opinion = parse(optDelivery(context.assignment), raw);
    if ('changes' in opinion) {
      const seen = new Set<string>();
      for (const { commit } of opinion.changes) {
        if (seen.has(commit) || commit === context.commit || await resolveCommit(root, commit) !== commit) {
          throw new QualityEngineError('OPT_COMMIT_INVALID', `Improvement commit ${cliLiteral(commit)} is not a distinct commit after the assigned starting commit.`);
        }
        seen.add(commit);
        await requireAncestor(root, context.commit, commit);
        await requireAncestor(root, commit, head);
      }
    }
    const previousOpts = record.opt?.disposition === 'delivered' ? record.opt.opinions : [];
    return { ...record, opt: { disposition: 'delivered', opinions: [...previousOpts, { context, opinion, resultCommit: head }] } };
  });
}

export async function skipOpt(root: string, dir: string, reason: string) {
  await transactQualityRecord(dir, async record => {
    await checkImplementation(root, requireBaseline(record));
    if (record.opt?.disposition === 'delivered') throw new QualityEngineError('OPT_ALREADY_DELIVERED', 'Cannot replace imported Optimization deliveries.');
    if (record.opt?.reason === reason) return record;
    return { ...record, opt: { disposition: 'not-performed', reason } };
  });
}

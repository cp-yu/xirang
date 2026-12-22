import type { assign, openAssignment } from './assignments.js';

export type AssignmentOperation = 'created' | 'opened' | 'resumed';

/**
 * `quality assign` and `quality open` share this result so the recipient can find the verified
 * checkout and baseline without reading the context file.
 */
export function assignmentResult(operation: AssignmentOperation, entry: Awaited<ReturnType<typeof assign | typeof openAssignment>>) {
  const { context, contextPath, deliveryPath, related, head, dirty } = entry;
  return {
    operation,
    assignmentId: context.assignmentId,
    role: context.role,
    assignment: entry.assignment,
    commit: context.commit,
    paths: { context: contextPath, delivery: deliveryPath },
    checks: {
      head: { status: head === context.commit ? 'matches' : 'advanced', expected: context.commit, actual: head },
      checkout: { status: dirty.length ? 'dirty-allowed' : 'clean', root: context.checkoutRoot, paths: dirty },
      baseline: { status: 'matches', ...context.baseline },
      identity: { status: 'matches', changeInstanceId: context.changeInstanceId },
    },
    ...(context.role === 'opt' && { related }),
  };
}

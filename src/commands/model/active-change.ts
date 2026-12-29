import { cliLiteral } from '../../utils/cli-text.js';
import path from 'node:path';
import { XIRANG_DIR_NAME } from '../../core/config.js';
import { getActiveChangeIds } from '../../utils/item-discovery.js';
import { describeError } from '../../utils/output.js';
import { ModelFailure } from './failure.js';

/** Rejects a name that is not an active Change instead of treating it as an empty Delta. */
export async function requireActiveChange(projectRoot: string, change: string): Promise<void> {
  const errors: unknown[] = [];
  const active = await getActiveChangeIds(projectRoot, error => errors.push(error));
  if (errors.length > 0) {
    throw new ModelFailure(errors.map(error => {
      const location = (error as NodeJS.ErrnoException | undefined)?.path;
      const file = location
        ? path.relative(projectRoot, location).split(path.sep).join('/')
        : path.posix.join(XIRANG_DIR_NAME, 'changes');
      return { code: 'CHANGE_DISCOVERY_FAILED', message: `Cannot discover active Changes at ${cliLiteral(file)} (${cliLiteral(describeError(error))}).`, scope: { kind: 'directory', ref: file, file } };
    }));
  }
  if (active.includes(change)) return;
  throw new ModelFailure([{
    code: 'CHANGE_UNKNOWN',
    message: `Unknown active Change ${cliLiteral(change)}.`,
    suggestion: active.length > 0 ? `Select an active Change: ${active.map(cliLiteral).join(', ')}.` : 'This workspace has no active Change.',
    scope: { kind: 'change', ref: change },
    candidates: active,
  }]);
}

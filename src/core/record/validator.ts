import { formatLocatedIssue } from '../../utils/output.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { currentBaselineDiagnostics, readCurrentBaseline } from '../model/current-model.js';
import { isEmptySemanticModel } from '../model/types.js';
import { MODEL_PATH_PREFIX, semanticTreeFingerprint } from '../model/transaction.js';
import type { RecordSemanticContext } from './workspace.js';

export async function readRecordSemanticContext(projectRoot: string): Promise<RecordSemanticContext> {
  const root = path.resolve(projectRoot);
  if (!(await fs.lstat(root)).isDirectory()) {
    throw Object.assign(new Error(`Not a regular project directory: ${root}`), { code: 'MANAGED_PATH_UNSAFE' });
  }
  const baseline = await readCurrentBaseline(root);
  const errors = currentBaselineDiagnostics(baseline).filter(item => item.level === 'error');
  if (errors.length) {
    const code = errors.some(item => ['MODEL_DIRECTORY_INVALID', 'UNIT_PATH_UNSAFE'].includes(item.code))
      ? 'MANAGED_PATH_UNSAFE' : errors.some(item => item.code === 'WORKSPACE_MISSING')
        ? 'MODEL_MISSING' : 'MODEL_INVALID';
    throw Object.assign(new Error(errors.map(formatLocatedIssue).join('; ')), { code });
  }
  return {
    model: isEmptySemanticModel(baseline.parsed.model) ? null : baseline.parsed.model,
    semanticModelFingerprint: semanticTreeFingerprint(new Map([...baseline.files].map(([name, bytes]) => [`${MODEL_PATH_PREFIX}/${name}`, bytes]))),
  };
}

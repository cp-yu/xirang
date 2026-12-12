import { repairSuffix } from '../artifact-repair.js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { formalBaselineDiagnostics, readFormalBaseline } from '../model/formal-state.js';
import { isEmptySemanticModel } from '../model/types.js';
import { MODEL_PATH_PREFIX, semanticTreeFingerprint } from '../model/transaction.js';
import type { RecordSemanticContext } from './workspace.js';

export async function readRecordSemanticContext(projectRoot: string): Promise<RecordSemanticContext> {
  const root = path.resolve(projectRoot);
  if (!(await fs.lstat(root)).isDirectory()) {
    throw Object.assign(new Error(`Not a regular project directory: ${root}`), { code: 'UNSAFE_MANAGED_PATH' });
  }
  const baseline = await readFormalBaseline(root);
  const errors = formalBaselineDiagnostics(baseline).filter(item => item.level === 'ERROR');
  if (errors.length) {
    const code = errors.some(item => ['INVALID_SEMANTIC_DIRECTORY', 'UNSAFE_SEMANTIC_UNIT'].includes(item.code))
      ? 'UNSAFE_MANAGED_PATH' : errors.some(item => item.code === 'MISSING_WORKSPACE')
        ? 'SEMANTIC_MODEL_MISSING' : 'SEMANTIC_MODEL_INVALID';
    throw Object.assign(new Error(errors.map(item => `${item.code}: ${item.message}${repairSuffix(item)}`).join('; ')), { code });
  }
  return {
    model: isEmptySemanticModel(baseline.parsed.model) ? null : baseline.parsed.model,
    semanticModelFingerprint: semanticTreeFingerprint(new Map([...baseline.files].map(([name, bytes]) => [`${MODEL_PATH_PREFIX}/${name}`, bytes]))),
  };
}

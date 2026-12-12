import { repairSuffix } from '../../core/artifact-repair.js';
import { diagnostic } from '../../utils/output.js';
import { formalBaselineDiagnostics, readFormalBaseline } from '../../core/model/formal-state.js';
import type { SemanticModel } from '../../core/model/types.js';

export const EMPTY_MODEL_GUIDANCE = 'The workspace has no semantic content. Continue Explore using authorized project evidence and record user confirmations; Propose can form the first Change without running Build.';

export async function readValidArchitecture(projectRoot: string): Promise<SemanticModel> {
  const baseline = await readFormalBaseline(projectRoot);
  const diagnostics = formalBaselineDiagnostics(baseline);
  for (const warning of diagnostics.filter(item => item.level === 'WARNING')) diagnostic(`${warning.path}: ${warning.message}`, warning.code);
  const errors = diagnostics.filter(item => item.level === 'ERROR');
  if (errors.length > 0) {
    throw new Error(errors
      .map(diagnostic => `${diagnostic.code} ${diagnostic.path}: ${diagnostic.message}${repairSuffix(diagnostic)}`)
      .join('\n'));
  }
  return baseline.parsed.model;
}

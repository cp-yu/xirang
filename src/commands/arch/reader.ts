import { diagnostic } from '../../utils/output.js';
import { formalBaselineDiagnostics, readFormalBaseline } from '../../core/model/formal-state.js';
import type { SemanticModel } from '../../core/model/types.js';

export async function readValidArchitecture(projectRoot: string): Promise<SemanticModel> {
  const baseline = await readFormalBaseline(projectRoot);
  const diagnostics = formalBaselineDiagnostics(baseline);
  for (const warning of diagnostics.filter(item => item.level === 'WARNING')) diagnostic(`${warning.path}: ${warning.message}`, warning.code);
  const errors = diagnostics.filter(item => item.level === 'ERROR');
  if (errors.length > 0) {
    throw new Error(errors
      .map(diagnostic => `${diagnostic.code} ${diagnostic.path}: ${diagnostic.message}`)
      .join('\n'));
  }
  return baseline.parsed.model;
}

import { formatLocatedIssue, reportDiagnostic, reportIssue } from '../../utils/output.js';
import { currentBaselineDiagnostics, readCurrentBaseline } from '../../core/model/current-model.js';
import { ArtifactError } from '../../core/artifact-repair.js';
import { isEmptySemanticModel, type SemanticModel } from '../../core/model/types.js';
import type { ArchDiagnostic } from './failure.js';

export async function readValidArchitecture(
  projectRoot: string,
  queryIdentities: ReadonlySet<string> = new Set(),
): Promise<SemanticModel> {
  const baseline = await readCurrentBaseline(projectRoot);
  const diagnostics = currentBaselineDiagnostics(baseline);
  const errors = [];
  for (const issue of diagnostics) {
    if (issue.level === 'warning') {
      reportIssue(issue);
    } else if (issue.code === 'ELEMENT_CONTRACT_MISSING' && issue.identity && queryIdentities.has(issue.identity)) {
      // Query can still return the explicitly requested Declaration and report its absent Contract.
      reportDiagnostic({
        ...issue,
        level: 'warning',
        scope: { kind: 'element', ref: issue.identity, file: issue.path || undefined, line: issue.line },
      });
    } else {
      errors.push(issue);
    }
  }
  if (errors.length > 0) {
    throw new ArtifactError(errors.map(formatLocatedIssue).join('\n'), errors);
  }
  return baseline.parsed.model;
}

/** An initialized workspace without semantic content is a valid empty result, not a failure. */
export function reportEmptyModel(model: SemanticModel, source = 'current'): void {
  if (!isEmptySemanticModel(model)) return;
  const empty: ArchDiagnostic = {
    code: 'MODEL_EMPTY',
    level: 'info',
    message: 'The Semantic Model has no semantic content.',
    suggestion: 'Continue Explore using authorized project evidence and record user confirmations; Propose can form the first Change without running Build.',
    scope: { kind: 'model', ref: source },
  };
  reportDiagnostic(empty);
}

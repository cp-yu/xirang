import type { ChangeDiagnostic } from '../core/semantic-diff.js';

export type ArchitectureIssue = Pick<ChangeDiagnostic, 'source' | 'line' | 'repair' | 'code' | 'message'> & { path?: string; element?: string };
export interface ArchitectureValidationResult {
  success: boolean;
  errors: ArchitectureIssue[];
  warnings: ArchitectureIssue[];
}

function toIssue(diagnostic: ChangeDiagnostic): ArchitectureIssue {
  return {
    code: diagnostic.code,
    message: diagnostic.message,
    ...(diagnostic.source && { source: diagnostic.source }),
    ...((diagnostic.source || diagnostic.repair) && { path: diagnostic.path, line: diagnostic.line }),
    ...(diagnostic.repair && { repair: diagnostic.repair }),
    ...(diagnostic.identity ? { element: diagnostic.identity } : {}),
  };
}

/** Projects Semantic Model diagnostics onto the architecture validation report shape. */
export function validateArchitecture(diagnostics: readonly ChangeDiagnostic[]): ArchitectureValidationResult {
  const errors = diagnostics.filter(item => item.level === 'ERROR').map(toIssue);
  const warnings = diagnostics.filter(item => item.level === 'WARNING').map(toIssue);
  return { success: errors.length === 0, errors, warnings };
}

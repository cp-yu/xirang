import type { ChangeDiagnostic } from '../core/semantic-diff.js';

export type ArchitectureIssue = Pick<ChangeDiagnostic, 'source' | 'path' | 'location' | 'line' | 'repair' | 'code' | 'message' | 'identity' | 'suggestion'>;
export interface ArchitectureValidationResult {
  success: boolean;
  errors: ArchitectureIssue[];
  warnings: ArchitectureIssue[];
}

function toIssue(diagnostic: ChangeDiagnostic): ArchitectureIssue {
  return {
    code: diagnostic.code,
    message: diagnostic.message,
    ...(diagnostic.suggestion && { suggestion: diagnostic.suggestion }),
    ...(diagnostic.source && { source: diagnostic.source }),
    path: diagnostic.path, line: diagnostic.line, location: diagnostic.location,
    ...(diagnostic.repair && { repair: diagnostic.repair }),
    ...(diagnostic.identity ? { identity: diagnostic.identity } : {}),
  };
}

/** Projects Semantic Model diagnostics onto the architecture validation report shape. */
export function validateArchitecture(diagnostics: readonly ChangeDiagnostic[]): ArchitectureValidationResult {
  const errors = diagnostics.filter(item => item.level === 'error').map(toIssue);
  const warnings = diagnostics.filter(item => item.level === 'warning').map(toIssue);
  return { success: errors.length === 0, errors, warnings };
}

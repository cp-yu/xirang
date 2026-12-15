import type { DIAGNOSTIC_CONTRACT, ModelDiagnostic } from '../model/types.js';

export type ValidationLevel = 'ERROR' | 'WARNING' | 'INFO';

export interface ValidationIssue extends Pick<ModelDiagnostic, typeof DIAGNOSTIC_CONTRACT> {
  repair?: import('../artifact-repair.js').ArtifactRepair;
  level: ValidationLevel;
  code?: string;
  suggestion?: string;
  location?: import('../semantic-diff.js').SourceLocation;
  path: string;
  source?: import('../semantic-diff.js').ChangeDiagnostic['source'];
  message: string;
  identity?: string;
  line?: number;
  column?: number;
}

export interface ValidationReport {
  valid: boolean;
  issues: ValidationIssue[];
  summary: {
    errors: number;
    warnings: number;
    info: number;
  };
}
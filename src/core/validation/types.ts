export type ValidationLevel = 'ERROR' | 'WARNING' | 'INFO';

export interface ValidationIssue {
  repair?: import('../artifact-repair.js').ArtifactRepair;
  level: ValidationLevel;
  path: string;
  source?: 'formal' | 'delta';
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
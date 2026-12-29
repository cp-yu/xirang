import { reportDiagnostic, setExitCode } from '../../utils/output.js';

export interface ModelCommandDiagnostic {
  code: string;
  message: string;
  level?: 'error' | 'warning' | 'info';
  suggestion?: string;
  scope: { kind: string; ref: string; file?: string };
  candidates?: string[];
}

/** An expected failure of a model command: no data is returned, only these diagnostics. */
export class ModelFailure extends Error {
  readonly code: string;

  constructor(readonly diagnostics: readonly ModelCommandDiagnostic[]) {
    super(diagnostics.map(item => item.message).join('\n'));
    this.code = diagnostics[0].code;
  }
}

export function invalidArgument(option: string, message: string): ModelFailure {
  return new ModelFailure([{ code: 'ARGUMENT_INVALID', message, scope: { kind: 'option', ref: option } }]);
}

/** Reports a ModelFailure and fails the invocation; any other error is left to the top level. */
export function failureHandled<Args extends unknown[]>(
  action: (...args: Args) => Promise<void>,
): (...args: Args) => Promise<void> {
  return async (...args) => {
    try {
      await action(...args);
    } catch (error) {
      if (!(error instanceof ModelFailure)) throw error;
      for (const item of error.diagnostics) reportDiagnostic(item);
      setExitCode(1);
    }
  };
}

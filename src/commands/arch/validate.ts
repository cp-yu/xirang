import { compileChange } from '../../core/change-compiler.js';
import { currentBaselineDiagnostics, readCurrentBaseline } from '../../core/model/current-model.js';
import { validateArchitecture, type ArchitectureValidationResult } from '../../utils/architecture-validator.js';
import { requireActiveChange } from './active-change.js';

export interface ValidateArchitectureOptions {
  /** Validate the Expected Semantic Model of an active change instead of the current Semantic Model. */
  change?: string;
}

/** Validates `.xirang/model/` as an in-memory Semantic Model; nothing is staged to disk. */
export async function validateArchitectureCommand(
  projectRoot: string,
  options: ValidateArchitectureOptions = {},
): Promise<ArchitectureValidationResult> {
  if (options.change !== undefined) {
    await requireActiveChange(projectRoot, options.change);
    const compiled = await compileChange(projectRoot, options.change);
    return validateArchitecture(compiled.diagnostics);
  }

  return validateArchitecture(currentBaselineDiagnostics(await readCurrentBaseline(projectRoot)));
}

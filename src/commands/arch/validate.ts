import { readCurrentBaseline } from '../../core/model/current-model.js';
import { checkCurrentModel } from '../../core/validation/current-model.js';
import { validateArchitecture, type ArchitectureValidationResult } from '../../utils/architecture-validator.js';

/** Validates the current Semantic Model in memory without writing to disk. */
export async function validateArchitectureCommand(projectRoot: string): Promise<ArchitectureValidationResult> {
  return validateArchitecture(checkCurrentModel((await readCurrentBaseline(projectRoot)).parsed));
}

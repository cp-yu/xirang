import { diagnostic } from '../../utils/output.js';
import { readFormalSemanticModel } from '../../core/change-compiler.js';
import type { SemanticModel } from '../../core/model/types.js';

export async function readValidArchitecture(projectRoot: string): Promise<SemanticModel> {
  const parsed = await readFormalSemanticModel(projectRoot);
  for (const warning of parsed.diagnostics.filter(item => item.level === 'WARNING')) diagnostic(`${warning.path}: ${warning.message}`, warning.code);
  const errors = parsed.diagnostics.filter(diagnostic => diagnostic.level === 'ERROR');
  if (errors.length > 0) {
    throw new Error(errors
      .map(diagnostic => `${diagnostic.code} ${diagnostic.path}: ${diagnostic.message}`)
      .join('\n'));
  }
  return parsed.model;
}

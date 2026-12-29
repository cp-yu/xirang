import type { ParsedModel } from '../model/parser.js';
import { parsedModelDiagnostics } from '../model/current-model.js';
import { sourceModuleOf } from '../model/index-map.js';
import { DIAGNOSTIC_UNIT } from '../model/types.js';
import type { ChangeDiagnostic } from '../semantic-diff.js';
export function checkCurrentModel(parsed: ParsedModel): ChangeDiagnostic[] {
  const issues = parsedModelDiagnostics(parsed, parsed.diagnostics);
  return issues.map(({ [DIAGNOSTIC_UNIT]: unit, path, level, code, message, suggestion, repair, line, identity }) => ({
    path: path || (unit && sourceModuleOf(parsed.index, unit.entity, unit.identity)?.path) || '',
    level, code, message, suggestion, repair, line,
    identity: unit?.entity === 'relationship' ? unit.identity : identity,
  }));
}

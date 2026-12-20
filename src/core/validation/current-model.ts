import type { ParsedModel } from '../model/parser.js';
import { currentBaselineDiagnostics } from '../model/current-model.js';
import { sourceModuleOf } from '../model/index-map.js';
import { attachValidationRepair } from '../model/repair.js';
import { DIAGNOSTIC_UNIT } from '../model/types.js';
import type { ChangeDiagnostic } from '../semantic-diff.js';
import { emptySectionIssues } from './validator.js';

/** Full current-model checks include Contract bodies, unlike Change and baseline availability checks. */
export function checkCurrentModel(parsed: ParsedModel): ChangeDiagnostic[] {
  const issues = currentBaselineDiagnostics({ parsed });
  const ambiguous = new Set(parsed.diagnostics.filter(issue => issue.code === 'IDENTITY_DUPLICATE'
    && issue.entity === 'element-declaration').map(issue => issue.identity));
  for (const element of parsed.model.elements) {
    const { identity } = element.declaration;
    if (ambiguous.has(identity)) continue;
    const path = parsed.index.moduleOf('element-declaration', identity)?.path;
    if (!path) continue;
    for (const issue of emptySectionIssues(element, path)) {
      attachValidationRepair(issue, path, parsed.sources?.get(path), false);
      issues.push(issue);
    }
  }
  return issues.map(({ [DIAGNOSTIC_UNIT]: unit, path, level, code, message, suggestion, repair, line, identity }) => ({
    path: path || (unit && sourceModuleOf(parsed.index, unit.entity, unit.identity)?.path) || '',
    level, code, message, suggestion, repair, line,
    identity: unit?.entity === 'relationship' ? unit.identity : identity,
  }));
}

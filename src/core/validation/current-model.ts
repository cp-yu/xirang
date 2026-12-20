import type { ParsedModel } from '../model/parser.js';
import { currentBaselineDiagnostics } from '../model/current-model.js';
import { sourceModuleOf } from '../model/index-map.js';
import { attachValidationRepair } from '../model/repair.js';
import { CONTRACT_STRUCTURE_GUIDANCE } from './constants.js';
import { DIAGNOSTIC_CONTRACT, DIAGNOSTIC_UNIT } from '../model/types.js';
import type { ChangeDiagnostic } from '../semantic-diff.js';
import { emptySectionIssues } from './validator.js';

/** Full current-model checks include Contract bodies, unlike Change and baseline availability checks. */
export function checkCurrentModel(parsed: ParsedModel): ChangeDiagnostic[] {
  const issues = currentBaselineDiagnostics({ parsed });
  const missing = new Set(issues.filter(issue => issue.code === 'ELEMENT_CONTRACT_MISSING').map(issue => issue.identity));
  const ambiguous = new Set(parsed.diagnostics.filter(issue => issue.code === 'IDENTITY_DUPLICATE'
    && issue.entity === 'element-declaration').map(issue => issue.identity));
  for (const element of parsed.model.elements) {
    const { identity } = element.declaration;
    if (ambiguous.has(identity)) continue;
    const path = parsed.index.moduleOf('element-declaration', identity)?.path;
    if (!path) continue;
    const bodyIssues = emptySectionIssues(element, path);
    // The semantic validator owns Kind resolution, including conflicting declarations.
    if (parsed.emptyContracts?.has(identity) && !missing.has(identity)) {
      bodyIssues.push({ level: 'error', code: 'ELEMENT_CONTRACT_MISSING', path, identity,
        [DIAGNOSTIC_CONTRACT]: {}, message: 'The Element Contract has no Sections.', suggestion: CONTRACT_STRUCTURE_GUIDANCE });
    }
    for (const issue of bodyIssues) {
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

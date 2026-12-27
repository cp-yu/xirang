import { cliLiteral } from '../utils/cli-text.js';
import { compileChangeDelta } from '../core/change-compiler.js';
import type { ChangeDiagnostic } from '../core/semantic-diff.js';
import { getAvailableChanges } from './workflow/shared.js';
import { reportDiagnostic, reportIssue } from '../utils/output.js';

/** Report diagnostics, but never expose a partial compilation as the Expected Semantic Model. */
export async function readExpectedModel(root: string, change: string) {
  const active = (await getAvailableChanges(root)).sort();
  if (!active.includes(change)) {
    reportDiagnostic({ code: 'CHANGE_UNKNOWN', message: `Unknown active Change ${cliLiteral(change)}.`, candidates: active,
      suggestion: active.length ? `Select an active Change: ${active.map(cliLiteral).join(', ')}.` : undefined });
    return undefined;
  }
  const warnings: ChangeDiagnostic[] = [];
  const compiled = await compileChangeDelta(root, change, { onYamlWarning: issue => warnings.push(issue) }).finally(() => {
    for (const warning of warnings) reportIssue(warning);
  });
  for (const issue of compiled.compiled.diagnostics) reportIssue(issue);
  const target = compiled.compiled.valid ? compiled.compiled.target : null;
  if (!target) return undefined;
  return { base: compiled.base.model, target, diff: compiled.compiled.diff };
}

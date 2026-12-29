import { cliLiteral } from '../../utils/cli-text.js';
import type { SemanticModel } from '../../core/model/types.js';
import { nearestMatches } from '../../utils/match.js';
import { ModelFailure, type ModelCommandDiagnostic } from './failure.js';

/** Fails the whole request, reporting every identity that is not a stable Element identity. */
export function requireElementIdentities(models: readonly SemanticModel[], identities: readonly string[]): void {
  const known = new Set(models.flatMap(model => model.elements.map(element => element.declaration.identity)));
  const diagnostics: ModelCommandDiagnostic[] = [];
  for (const identity of identities) {
    if (known.has(identity)) continue;
    const scope = { kind: 'element', ref: identity };
    const candidates = nearestMatches(identity, [...known].sort());
    diagnostics.push({
      code: 'ELEMENT_UNKNOWN',
      message: `Unknown Element ${cliLiteral(identity)}.`,
      suggestion: `${candidates.length > 0 ? `Similar identities: ${candidates.map(cliLiteral).join(', ')}. ` : ''}Find the Element identity with \`xirang model search-elements\`.`,
      scope,
      candidates,
    });
  }
  if (diagnostics.length > 0) throw new ModelFailure(diagnostics);
}

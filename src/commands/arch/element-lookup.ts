import { cliLiteral } from '../../utils/cli-text.js';
import { deriveLocalNames } from '../../core/model/local-names.js';
import type { SemanticModel } from '../../core/model/types.js';
import { nearestMatches } from '../../utils/match.js';
import { ArchFailure, type ArchDiagnostic } from './failure.js';

/** The stable identity whose derived FQN is `id`, if any. */
function identityOfDerivedFqn(models: readonly SemanticModel[], id: string): string | undefined {
  if (!id.includes('.')) return undefined;
  const parts = id.split('.');
  for (const model of models) {
    if (model.elements.length === 0) continue;
    const names = deriveLocalNames(model.elements);
    const parents = new Map(model.elements.map(({ declaration }) => [declaration.identity, declaration.parent]));
    for (const identity of parents.keys()) {
      // Match at most the requested number of segments, even on an invalid Change target.
      let current: string | null | undefined = identity;
      for (let i = parts.length - 1; i >= 0; i--) {
        if (current == null || !parents.has(current) || names.nameOf(current) !== parts[i]) {
          current = undefined;
          break;
        }
        current = parents.get(current);
      }
      if (current === null) return identity;
    }
  }
  return undefined;
}

/** Fails the whole request, reporting every identity that is not a stable Element identity. */
export function requireElementIdentities(models: readonly SemanticModel[], identities: readonly string[]): void {
  const known = new Set(models.flatMap(model => model.elements.map(element => element.declaration.identity)));
  const diagnostics: ArchDiagnostic[] = [];
  for (const identity of identities) {
    if (known.has(identity)) continue;
    const scope = { kind: 'element', ref: identity };
    const stable = identityOfDerivedFqn(models, identity);
    if (stable !== undefined) {
      diagnostics.push({
        code: 'ELEMENT_UNKNOWN',
        message: `Qualified name ${cliLiteral(identity)} is not an Element identity.`,
        suggestion: `Use the identity ${cliLiteral(stable)} or find another Element with \`xirang arch search\`.`,
        scope,
        candidates: [stable],
      });
      continue;
    }
    const candidates = nearestMatches(identity, [...known].sort());
    diagnostics.push({
      code: 'ELEMENT_UNKNOWN',
      message: `Unknown Element ${cliLiteral(identity)}.`,
      suggestion: `${candidates.length > 0 ? `Similar identities: ${candidates.map(cliLiteral).join(', ')}. ` : ''}Find the Element identity with \`xirang arch search\`.`,
      scope,
      candidates,
    });
  }
  if (diagnostics.length > 0) throw new ArchFailure(diagnostics);
}

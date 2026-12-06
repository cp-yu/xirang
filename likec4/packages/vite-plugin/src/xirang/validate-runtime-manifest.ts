import { createHash } from 'node:crypto'
import type { XirangContractSourceSnapshot, XirangRuntimeManifestSnapshot } from './xirang-contract-handler'

type LoadSources<T> = (sources: Record<string, string>, fingerprint: string) => Promise<T>

/** Cache admission against the actual generated texts, not just the producer's input key. */
function sourceKey(sources: Record<string, string>, inputKey?: string): string {
  return createHash('sha256').update(JSON.stringify([inputKey, Object.entries(sources).sort()])).digest('hex')
}

/** Unavailable sources may report diagnostics and plans, but cannot supply navigation or comparison data. */
function diagnosticSource({ id, label, source, change, changePlan, comparisonUnavailable, diagnostics }: XirangContractSourceSnapshot): XirangContractSourceSnapshot {
  return {
    ...(id !== undefined ? { id } : {}),
    ...(label !== undefined ? { label } : {}),
    ...(source !== undefined ? { source } : {}),
    ...(change !== undefined ? { change } : {}),
    ...(changePlan !== undefined ? { changePlan } : {}),
    ...(comparisonUnavailable !== undefined ? { comparisonUnavailable } : {}),
    diagnostics: diagnostics ?? [],
    valid: false,
    targetUnavailable: true,
  }
}

/** Only this boundary can select an earlier result: the caller passes its last admitted snapshot. */
export async function validateRuntimeManifest<T>(
  manifest: XirangRuntimeManifestSnapshot,
  load: LoadSources<T>,
  previous?: XirangRuntimeManifestSnapshot,
  formalAdmission?: {
    prepare: (formal: T, fingerprint: string) => Promise<void>
    last?: T
  },
) {
  const { formalPublicationIssue, candidate: proposedCandidate, ...proposalData } = manifest
  const current = manifest.model
  if ([current, manifest.candidate, ...Object.values(manifest.changes)].some(source => source?.lastPublished)) {
    throw new Error('A proposed manifest cannot mark a source as previously published')
  }
  if (!current.likec4Sources) throw new Error('The runtime manifest has no Formal projection sources')
  let publicationFailure = formalPublicationIssue
  let model: XirangContractSourceSnapshot = {
    ...current,
    sourceFingerprint: sourceKey(current.likec4Sources, current.sourceFingerprint ?? manifest.modelFingerprint),
  }
  let authoredViews = current.targetUnavailable ? {} : manifest.authoredViews
  const retainFormal = (diagnostics: NonNullable<XirangContractSourceSnapshot['diagnostics']>) => {
    if (!previous?.model.likec4Sources || previous.model.targetUnavailable) return
    model = { ...previous.model, valid: false, lastPublished: true, diagnostics }
    authoredViews = previous.authoredViews
  }
  if (current.targetUnavailable) retainFormal(current.diagnostics ?? [])
  let modelFingerprint = model.sourceFingerprint!
  let formal: T
  try {
    formal = await load(model.likec4Sources!, modelFingerprint)
    await formalAdmission?.prepare(formal, modelFingerprint)
  } catch (error) {
    if (!previous || formalAdmission?.last === undefined) throw error
    publicationFailure ??= issue(error, 'VIEW_RUNTIME_REFRESH_FAILED')
    model = { ...previous.model, valid: false, diagnostics: [publicationFailure] }
    retainFormal([publicationFailure])
    authoredViews = previous.authoredViews
    modelFingerprint = previous.modelFingerprint
    formal = formalAdmission.last
  }

  async function validateDerived(
    proposal: XirangContractSourceSnapshot,
    admitted?: XirangContractSourceSnapshot,
  ): Promise<XirangContractSourceSnapshot> {
    const { sourceFingerprint: targetKey, diffSourceFingerprint: comparisonKey, ...proposalData } = proposal
    const targetFingerprint = proposal.likec4Sources && sourceKey(proposal.likec4Sources, targetKey)
    const comparisonFingerprint = proposal.diffLikec4Sources && sourceKey(proposal.diffLikec4Sources, comparisonKey)
    const source: XirangContractSourceSnapshot = { ...proposalData,
      ...(targetFingerprint ? { sourceFingerprint: targetFingerprint } : {}),
      ...(comparisonFingerprint ? { diffSourceFingerprint: comparisonFingerprint } : {}),
    }
    // A current independent target is not stale, even when only the Formal comparison failed.
    const retain = (failure: XirangContractSourceSnapshot) => {
      if (current.targetUnavailable || source.comparisonUnavailable || admitted?.comparisonUnavailable
        || !admitted?.likec4Sources || admitted.targetUnavailable
        || source.semanticModelFingerprint !== admitted.semanticModelFingerprint) return failure
      const { changePlan: _previousPlan, ...content } = admitted
      const diagnostics = failure.diagnostics ?? []
      return {
        ...content,
        valid: false,
        lastPublished: true,
        diagnostics,
        ...(source.changePlan ? { changePlan: source.changePlan } : {}),
        ...(content.diff && source.change ? { diff: { ...content.diff, valid: false, diagnostics } } : {}),
      }
    }
    const independentTarget = source.comparisonUnavailable === true && source.targetUnavailable === false
    if (!source.likec4Sources || !targetFingerprint || source.targetUnavailable || (source.valid === false && !independentTarget)) {
      return retain(diagnosticSource(source))
    }
    try {
      await load(source.likec4Sources, targetFingerprint)
    } catch (error) {
      return retain(diagnosticSource({
        ...source,
        comparisonUnavailable: true,
        diagnostics: [...(source.diagnostics ?? []), issue(error)],
      }))
    }
    try {
      if (source.diffLikec4Sources && comparisonFingerprint) await load(source.diffLikec4Sources, comparisonFingerprint)
    } catch (error) {
      return renderFingerprints({ ...withoutComparison(source), diagnostics: [...(source.diagnostics ?? []), issue(error)] })
    }
    return renderFingerprints(source)
  }
  async function changesForPublication(): Promise<XirangRuntimeManifestSnapshot['changes']> {
    const reason = publicationFailure && { ...publicationFailure, source: 'formal' as const }
    return Object.fromEntries(await Promise.all(Object.entries(manifest.changes).map(async ([name, source]) => {
      const admitted = previous && Object.hasOwn(previous.changes, name) ? previous.changes[name] : undefined
      if (!reason) return [name, await validateDerived(source, admitted)] as const
      // Activity comes from this scan; only a still-active Change can retain past content.
      const diagnostics = withDiagnostic(source, reason)
      const retained = admitted?.likec4Sources && !admitted.targetUnavailable
        ? { ...markRetained(admitted, reason), diagnostics }
        : diagnosticSource({ ...source, comparisonUnavailable: true, diagnostics })
      return [name, retained] as const
    })))
  }
  async function candidateForPublication(): Promise<XirangContractSourceSnapshot | undefined> {
    if (!proposedCandidate || !publicationFailure) return proposedCandidate && validateDerived(proposedCandidate, previous?.candidate)
    const candidate = proposedCandidate
    const reason = { ...publicationFailure, source: 'formal' as const }
    const target = withoutComparison(candidate)
    // Unchanged content with an admitted comparison may keep that past comparison,
    // never use the new Formal proposal to recompute it. An independent target is current.
    const old = previous?.candidate
    if (candidate.valid && old?.likec4Sources && !old.targetUnavailable && !old.comparisonUnavailable
      && candidateTargetKey(target) === candidateTargetKey(old)) return { ...markRetained(old, reason), diagnostics: withDiagnostic(candidate, reason) }
    return validateDerived({ ...target, diagnostics: withDiagnostic(candidate, reason) })
  }
  const [changes, candidate] = await Promise.all([changesForPublication(), candidateForPublication()])
  const snapshot = { ...proposalData, modelFingerprint, authoredViews,
    model: model.targetUnavailable ? diagnosticSource(model) : renderFingerprints({ ...model, authoredViews }),
    ...(candidate ? { candidate } : {}), changes }
  return { snapshot, formal }
}

function withoutComparison(source: XirangContractSourceSnapshot): XirangContractSourceSnapshot {
  const { diff: _diff, diffLikec4Sources: _sources, diffLikec4ElementPaths: _paths,
    diffArchitecture: _architecture, diffSourceFingerprint: _fingerprint, semanticModelFingerprint: _baseline, ...target } = source
  return { ...target, comparisonUnavailable: true }
}

type Diagnostic = NonNullable<XirangContractSourceSnapshot['diagnostics']>[number]

function withDiagnostic(source: XirangContractSourceSnapshot, reason: Diagnostic): Diagnostic[] {
  return [reason, ...(source.diagnostics ?? []).filter(item => item.source !== 'formal' ||
    (item.code !== 'VIEW_CACHE_PUBLICATION_FAILED' && item.code !== 'VIEW_RUNTIME_REFRESH_FAILED'))]
}

function markRetained(source: XirangContractSourceSnapshot, reason: Diagnostic): XirangContractSourceSnapshot {
  return { ...source, ...(source.likec4Sources ? { valid: false, lastPublished: true } : {}), diagnostics: withDiagnostic(source, reason) }
}

function candidateTargetKey({ architecture, contracts, contractLinks, likec4Sources, likec4ElementPaths, authoredViews }: XirangContractSourceSnapshot): string {
  return canonicalJson([architecture, contracts, contractLinks, likec4Sources, likec4ElementPaths, authoredViews])
}

/** Hash the admitted presentation, not validation, compiler or cache-key bookkeeping. */
export function publishedSnapshotHash(manifest: XirangRuntimeManifestSnapshot): string {
  const semantic = ({ id, label, source, change, changePlan, comparisonUnavailable, targetUnavailable,
    architecture, diffArchitecture, contracts, contractLinks, likec4Sources, likec4ElementPaths,
    diffLikec4Sources, diffLikec4ElementPaths, authoredViews, diff }: XirangContractSourceSnapshot) => ({
    id, label, source, change, changePlan, comparisonUnavailable, targetUnavailable,
    architecture, diffArchitecture, contracts, contractLinks, likec4Sources, likec4ElementPaths,
    diffLikec4Sources, diffLikec4ElementPaths, authoredViews,
    diff: diff && { entries: diff.entries, summary: diff.summary },
  })
  const content = {
    version: manifest.version,
    authoredViews: manifest.authoredViews,
    model: semantic(manifest.model),
    candidate: manifest.candidate && semantic(manifest.candidate),
    changes: Object.fromEntries(Object.entries(manifest.changes).map(([id, source]) => [id, semantic(source)])),
  }
  return createHash('sha256').update(canonicalJson(content)).digest('hex')
}

// A narrow refresh may reconstruct an equivalent object in a different insertion order.
function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, (value as Record<string, unknown>)[key]]))
  })
}

function renderFingerprints(source: XirangContractSourceSnapshot): XirangContractSourceSnapshot {
  if (!source.likec4Sources || source.targetUnavailable) return source
  const hash = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex')
  const renderFingerprint = hash([Object.entries(source.likec4Sources).sort(),
    Object.entries(source.likec4ElementPaths ?? {}).sort(), source.authoredViews, source.architecture?.relationships])
  return {
    ...source,
    renderFingerprint,
    ...(!source.comparisonUnavailable ? { comparisonRenderFingerprint: hash([
      renderFingerprint, source.diff?.entries, Object.entries(source.diffLikec4Sources ?? {}).sort(),
      Object.entries(source.diffLikec4ElementPaths ?? {}).sort(),
      // The union can include ancestor/self-relationships that do not appear in the lowered source.
      source.diffArchitecture?.relationships,
    ]) } : {}),
  }
}

function issue(error: unknown, code = 'VIEW_LIKEC4_VALIDATION_FAILED') {
  return { level: 'ERROR', code, message: error instanceof Error ? error.message : String(error) }
}

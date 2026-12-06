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
) {
  const current = manifest.model
  if ([current, manifest.candidate, ...Object.values(manifest.changes)].some(source => source?.lastPublished)) {
    throw new Error('A proposed manifest cannot mark a source as previously published')
  }
  if (!current.likec4Sources) throw new Error('The runtime manifest has no Formal projection sources')
  const retainFormal = current.targetUnavailable && previous?.model.likec4Sources && !previous.model.targetUnavailable
  const model = retainFormal
    ? { ...previous.model, valid: false, lastPublished: true, diagnostics: current.diagnostics ?? [] }
    : { ...current, sourceFingerprint: sourceKey(current.likec4Sources, current.sourceFingerprint ?? manifest.modelFingerprint) }
  const authoredViews = retainFormal ? previous.authoredViews : current.targetUnavailable ? {} : manifest.authoredViews
  if (!model.likec4Sources || !model.sourceFingerprint) throw new Error('The runtime manifest has no Formal projection sources')
  const modelFingerprint = model.sourceFingerprint
  const formal = await load(model.likec4Sources, modelFingerprint)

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
    const withoutComparison = () => {
      const { diff: _diff, diffLikec4Sources: _sources, diffLikec4ElementPaths: _paths,
        diffArchitecture: _architecture, diffSourceFingerprint: _fingerprint, ...target } = source
      return { ...target, comparisonUnavailable: true }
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
      return renderFingerprints({ ...withoutComparison(), diagnostics: [...(source.diagnostics ?? []), issue(error)] })
    }
    return renderFingerprints(source)
  }

  const cacheFailure = current.targetUnavailable && current.diagnostics?.find(item => item.code === 'VIEW_CACHE_PUBLICATION_FAILED')
  async function changesForPublication() {
    // A target-only Candidate proposal after a cache failure cannot admit new
    // Change comparisons. Keep those already admitted, marked as retained.
    if (cacheFailure && previous) {
      return Object.fromEntries(Object.entries(previous.changes).map(([id, source]) => [id, {
        ...source,
        ...(source.likec4Sources ? { valid: false, lastPublished: true } : {}),
        diagnostics: [{ ...cacheFailure, source: 'formal' as const },
          ...(source.diagnostics ?? []).filter(item => item.code !== cacheFailure.code || item.source !== 'formal')],
      }]))
    }
    return Object.fromEntries(await Promise.all(Object.entries(manifest.changes).map(async ([name, source]) =>
      [name, await validateDerived(source, previous?.changes[name])] as const)))
  }
  const [changes, candidate] = await Promise.all([
    changesForPublication(),
    manifest.candidate && validateDerived(manifest.candidate, previous?.candidate),
  ])
  const snapshot = { ...manifest, modelFingerprint, authoredViews,
    model: model.targetUnavailable ? diagnosticSource(model) : renderFingerprints({ ...model, authoredViews }),
    ...(candidate ? { candidate } : {}), changes }
  return { snapshot, formal }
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
  // A narrow refresh may reconstruct an equivalent object in a different insertion order.
  const canonical = JSON.stringify(content, (_key, value: unknown) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, (value as Record<string, unknown>)[key]]))
  })
  return createHash('sha256').update(canonical).digest('hex')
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

function issue(error: unknown) {
  return { level: 'ERROR', code: 'VIEW_LIKEC4_VALIDATION_FAILED', message: error instanceof Error ? error.message : String(error) }
}

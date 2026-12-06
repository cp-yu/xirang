import { createHash } from 'node:crypto'
import type { XirangContractSourceSnapshot, XirangRuntimeManifestSnapshot } from './xirang-contract-handler'

type LoadSources<T> = (sources: Record<string, string>, fingerprint: string) => Promise<T>

/** Admit each renderable source only after the official LikeC4 parser and validator succeed. */
export async function validateRuntimeManifest<T>(manifest: XirangRuntimeManifestSnapshot, load: LoadSources<T>) {
  const { model, modelFingerprint } = manifest
  if (!model.likec4Sources) throw new Error('The runtime manifest has no Formal projection sources')
  const formal = await load(model.likec4Sources, model.sourceFingerprint ?? modelFingerprint)

  async function validateDerived(source: XirangContractSourceSnapshot): Promise<XirangContractSourceSnapshot> {
    const withoutComparison = () => {
      const { diff: _diff, diffLikec4Sources: _sources, diffLikec4ElementPaths: _paths,
        diffArchitecture: _architecture, diffSourceFingerprint: _fingerprint, ...target } = source
      return { ...target, comparisonUnavailable: true }
    }
    try {
      if (source.likec4Sources) await load(source.likec4Sources, source.sourceFingerprint ?? modelFingerprint)
    } catch (error) {
      const { architecture: _architecture, authoredViews: _views, likec4Sources: _sources, likec4ElementPaths: _paths,
        contracts: _contracts, contractLinks: _links, contractFingerprint: _fingerprint, ...diagnosticSource } = withoutComparison()
      return {
        ...diagnosticSource,
        valid: false,
        targetUnavailable: true,
        diagnostics: [...(source.diagnostics ?? []), issue(error)],
      }
    }
    try {
      if (source.diffLikec4Sources) await load(source.diffLikec4Sources, source.diffSourceFingerprint ?? modelFingerprint)
    } catch (error) {
      return renderFingerprints({ ...withoutComparison(), diagnostics: [...(source.diagnostics ?? []), issue(error)] })
    }
    return renderFingerprints(source)
  }

  const [changes, candidate] = await Promise.all([
    Promise.all(Object.entries(manifest.changes).map(async ([name, source]) => [name, await validateDerived(source)] as const)),
    manifest.candidate && validateDerived(manifest.candidate),
  ])
  const snapshot = { ...manifest, model: renderFingerprints({ ...model, authoredViews: manifest.authoredViews }),
    ...(candidate ? { candidate } : {}), changes: Object.fromEntries(changes) }
  return { snapshot, formal }
}

/** Diagnostics describe the refresh attempt, not the version of admitted semantic data. */
export function publishedSnapshotHash(manifest: XirangRuntimeManifestSnapshot): string {
  const { refreshIssue: _issue, refreshRevision: _revision, diagnosticRevision: _diagnosticRevision, snapshotHash: _hash, nativeModel: _native, ...snapshot } = manifest
  const semantic = (source: XirangContractSourceSnapshot) => {
    const { diagnostics: _diagnostics, valid: _valid, lastPublished: _lastPublished, diff, ...data } = source
    if (!diff) return data
    const { diagnostics: _diffDiagnostics, valid: _diffValid, ...comparison } = diff
    return { ...data, diff: comparison }
  }
  const content = {
    ...snapshot,
    model: semantic(snapshot.model),
    candidate: snapshot.candidate && semantic(snapshot.candidate),
    changes: Object.fromEntries(Object.entries(snapshot.changes).map(([id, source]) => [id, semantic(source)])),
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

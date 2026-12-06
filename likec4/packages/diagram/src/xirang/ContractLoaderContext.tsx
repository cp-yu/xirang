import type { DiagramView, LayoutedLikeC4ModelData } from '@likec4/core/types'
import { createContext, type PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export interface XirangContractLink {
  href: string
  element?: string
  fragment?: string
  external?: true
}

export interface XirangContractContent {
  element: string
  md: string
  links?: XirangContractLink[]
}

export type XirangDiffOperation = 'ADDED' | 'MODIFIED' | 'REMOVED'

/** Mirrors the kernel `DiffKind`: entity types plus the child-only `section`, `acceptance-case` and `property`. */
export type XirangDiffKind =
  | 'element-declaration'
  | 'element-kind'
  | 'relationship-kind'
  | 'authored-view'
  | 'relationship'
  | 'section'
  | 'acceptance-case'
  | 'property'

/** Entries are keyed by entity type and identity only; the storage partition never appears. */
export interface XirangDiffEntry {
  kind: XirangDiffKind
  identity: string
  operation: XirangDiffOperation
  before?: unknown
  after?: unknown
  children?: XirangDiffEntry[]
}

export interface XirangElementDeclaration {
  identity: string
  kind: string
  parent: string | null
  title: string
  definition: string
  summary: string
  description: string
}

export interface XirangModelElement {
  declaration: XirangElementDeclaration
}

export interface XirangElementKind {
  identity: string
  nodePresentation?: { shape?: string; color?: string; border?: string }
}

export interface XirangRelationship {
  source: string
  kind: string
  target: string
}

export interface XirangRelationshipKind {
  identity: string
  /** Relationship-kind semantics shared by every instance of the kind. */
  body?: string
  presentation?: { color?: string; line?: string; head?: string; tail?: string }
}

/** The part of the Semantic Model IR the Browser consumes; identity is the only reference. */
export interface XirangSemanticModel {
  elements: XirangModelElement[]
  relationships: XirangRelationship[]
  elementKinds?: XirangElementKind[]
  relationshipKinds?: XirangRelationshipKind[]
}

export interface XirangViewDiagnostic {
  level: 'ERROR' | 'WARNING'
  code: string
  path: string
  message: string
  identity?: string
  source?: 'formal' | 'delta'
}

export interface XirangViewSource {
  id: string
  label: string
  source: 'semantic-model' | 'change-derived-view' | 'candidate'
  change?: string
  valid: boolean
  comparisonUnavailable?: boolean
  targetUnavailable?: boolean
  lastPublished?: boolean
  semanticModelFingerprint?: string
  renderFingerprint?: string
  comparisonRenderFingerprint?: string
  changeFingerprint?: string
  sourceFingerprint?: string
  partitionFingerprints?: Record<string, string>
  architecture?: XirangSemanticModel
  /** element identity → Contract markdown; absent key means the Element has no Contract. */
  contracts?: Record<string, string>
  contractLinks?: Record<string, XirangContractLink[]>
  contractFingerprint?: string
  /** Resolved Authored View boundary, present only for View Selection descriptors. */
  selection?: string[]
  roots?: string[]
  virtualRoot?: boolean
  /** Authored Views resolved against this source's own target model instance. */
  authoredViews?: Record<string, { title: string; selection: string[]; roots: string[]; virtualRoot: boolean }>
  diff?: {
    summary: { total: number } & Record<XirangDiffOperation, number>
    entries: XirangDiffEntry[]
  }
  /** Official layouted projection for the current Browser controller state. */
  projection?: DiagramView
  /** Focus and presentation mode admitted with the displayed Browser projection. */
  projectionFocus?: string | null
  projectionPresentationMode?: string
  viewHasChanges?: boolean
  projectionKey?: string
  projectionError?: string
  diagnostics: XirangViewDiagnostic[]
  /** Change plan files (design.md, proposal.md, tasks.md). */
  changePlan?: Record<string, string>
}

/** A virtual View root is not an Element and must never become an implicit focus. */
export function xirangDefaultFocusIdentity(
  architecture: XirangSemanticModel | undefined,
  view?: Pick<XirangViewSource, 'roots' | 'virtualRoot'>,
): string | undefined {
  if (view?.virtualRoot) return undefined
  if (view?.roots) return view.roots[0]
  return architecture?.elements.find(({ declaration }) => declaration.parent === null)?.declaration.identity
}

export function isEmptyXirangModel(source?: XirangViewSource): boolean {
  return source?.source === 'semantic-model' && source.valid && source.architecture?.elements.length === 0
}

export function xirangDiagnosticMessage(diagnostic: XirangViewDiagnostic): string {
  return diagnostic.source === 'formal' ? `Formal: ${diagnostic.message}` : diagnostic.message
}

/** Stable refresh key for a Semantic Model or Change-derived View source. */
export function xirangViewSourceRevision(source: XirangViewSource): string {
  const fingerprints = source.partitionFingerprints
  const semantic = fingerprints
    ? Object.keys(fingerprints).sort().map(partition => fingerprints[partition]).join('|')
    : source.sourceFingerprint ?? source.changeFingerprint ?? source.id
  return JSON.stringify([source.source, source.change ?? source.id, semantic, source.contractFingerprint])
}

export interface XirangAuthoredViewDescriptor {
  title: string
  selection: string[]
  roots: string[]
  virtualRoot: boolean
}

export interface XirangChangeSource extends Omit<XirangViewSource, 'id' | 'source'> {
  change: string
}

export interface XirangRuntimeManifest {
  version: 5
  refreshRevision?: number
  diagnosticRevision?: number
  snapshotHash?: string
  nativeModel?: LayoutedLikeC4ModelData
  refreshIssue?: XirangViewDiagnostic
  modelFingerprint: string
  model: XirangViewSource
  authoredViews: Record<string, XirangAuthoredViewDescriptor>
  candidate?: XirangViewSource
  changes: Record<string, XirangChangeSource>
}

export class XirangSnapshotMismatch extends Error {
  constructor() { super('Semantic Browser snapshot changed') }
}

export interface XirangContractLoader {
  /** `null` when the Element has no Contract; one Element carries at most one Contract. */
  load(project: string, element: string, signal: AbortSignal, source?: string, snapshotHash?: string): Promise<XirangContractContent | null>
  manifest?(signal: AbortSignal): Promise<XirangRuntimeManifest>
  subscribeManifest?(listener: () => void): () => void
}

const XirangContractLoaderContext = createContext<XirangContractLoader | null>(null)

type BrowserProjection = {
  viewId: string
  model: string
  showDiff: boolean
  projectionKey?: string
  revision?: number
  renderFingerprint?: string
  frameKey?: string
  focus?: string | null
  presentationMode?: string
  viewHasChanges?: boolean
  view?: DiagramView
  error?: string
}

export interface XirangViewSourceContextValue {
  manifest?: XirangRuntimeManifest | null
  sources: readonly XirangViewSource[]
  /** Active change inputs, separate from view source identities. */
  changes: readonly XirangChangeSource[]
  /** The active Candidate, if present; it is a Change Selection option, not a View source. */
  candidate: XirangViewSource | null
  selected: XirangViewSource
  select(id: string): void
  /** User-chosen diff display mode; effective mode is clamped per source. */
  mode: XirangViewMode
  setMode(mode: XirangViewMode): void
  applyBrowserProjection(selection: BrowserProjection & { mode: XirangViewMode }): void
  refreshManifest(): void
}

/** Diff display mode of a Xirang source. */
export type XirangViewMode = 'full' | 'diff'

/**
 * Effective diff display mode for the selected source: the controller drives the
 * mode through Change Selection, so the selected source simply honors it.
 */
export function resolveEffectiveMode(
  _source: XirangViewSource['source'],
  mode: XirangViewMode,
): XirangViewMode {
  return mode
}

const modelViewSource: XirangViewSource = {
  id: 'full-model',
  label: 'Full Model',
  source: 'semantic-model',
  valid: true,
  diagnostics: [],
}

function manifestToSources(m: XirangRuntimeManifest): XirangViewSource[] {
  const authored = Object.entries(m.authoredViews).map(([id, view]) => ({
    ...m.model,
    id,
    label: view.title,
    selection: view.selection,
    roots: view.roots,
    virtualRoot: view.virtualRoot,
  }))
  return [
    m.model,
    ...authored,
  ]
}

export function isKnownViewId(manifest: XirangRuntimeManifest, id: string): boolean {
  if (id === 'full-model' || id === manifest.model.id || id in manifest.authoredViews) return true
  if (manifest.candidate?.authoredViews && id in manifest.candidate.authoredViews) return true
  return Object.values(manifest.changes).some(change => change.authoredViews && id in change.authoredViews)
}

export function resolveSelectedViewSource(args: {
  sources: readonly XirangViewSource[]
  selectedId: string
  manifest: XirangRuntimeManifest | null
  browserProjection: BrowserProjection | null
}): XirangViewSource {
  const { sources, selectedId, manifest, browserProjection } = args
  const base = sources.find(source => source.id === selectedId) ?? sources[0] ?? modelViewSource
  if (!browserProjection || browserProjection.viewId !== selectedId) return base
  const selectedSource = browserProjection.model === 'candidate'
    ? manifest?.candidate
    : browserProjection.model.startsWith('change:')
      ? manifest?.changes[browserProjection.model.slice('change:'.length)]
      : undefined
  const change = selectedSource && !browserProjection.showDiff
    ? (({ diff: _diff, ...rest }) => rest)(selectedSource)
    : selectedSource
  const viewMeta = selectedId === 'full-model'
    ? undefined
    : (selectedSource ? selectedSource.authoredViews : manifest?.authoredViews)?.[selectedId]
  // A Contract file rename can change the manifest without changing the renderable source.
  // Keep its layout (and open detail dialog) when the published fingerprints still agree.
  const renderSource = browserProjection.model === 'semantic-model' ? manifest?.model : selectedSource
  const comparisonLayout = browserProjection.presentationMode === 'diff-only'
  const renderFingerprint = comparisonLayout ? renderSource?.comparisonRenderFingerprint : renderSource?.renderFingerprint
  const sameRenderableSource = browserProjection.renderFingerprint !== undefined && browserProjection.renderFingerprint === renderFingerprint
  const active = browserProjection.revision === undefined || browserProjection.revision === (manifest?.refreshRevision ?? 0)
    || sameRenderableSource
  return {
    ...(change ?? base),
    id: selectedId,
    label: viewMeta?.title ?? base.label,
    ...(viewMeta
      ? {
          selection: viewMeta.selection,
          roots: viewMeta.roots,
          virtualRoot: viewMeta.virtualRoot,
        }
      : {}),
    source: browserProjection.model !== 'semantic-model' ? 'change-derived-view' : base.source,
    ...(browserProjection.model !== 'semantic-model' ? { change: browserProjection.model } : {}),
    ...(active && browserProjection.view ? {
      projection: browserProjection.view,
      ...(browserProjection.viewHasChanges === undefined ? {} : { viewHasChanges: browserProjection.viewHasChanges }),
      projectionFocus: browserProjection.focus ?? null,
      ...(browserProjection.presentationMode ? { projectionPresentationMode: browserProjection.presentationMode } : {}),
    } : {}),
    ...(active && browserProjection.projectionKey ? { projectionKey: browserProjection.projectionKey } : {}),
    ...(active && browserProjection.error ? { projectionError: browserProjection.error } : {}),
  }
}

const XirangViewSourceContext = createContext<XirangViewSourceContextValue>({
  sources: [modelViewSource],
  changes: [],
  candidate: null,
  selected: modelViewSource,
  select: () => undefined,
  mode: 'full',
  setMode: () => undefined,
  applyBrowserProjection: () => undefined,
  refreshManifest: () => undefined,
})

export function XirangContractLoaderProvider({
  loader,
  initialManifest,
  children,
}: PropsWithChildren<{ loader: XirangContractLoader; initialManifest?: XirangRuntimeManifest }>) {
  const embeddedManifest = (globalThis as typeof globalThis & { __OPSX_RUNTIME__?: unknown }).__OPSX_RUNTIME__
  const initialRuntime = initialManifest
    ?? (embeddedManifest
      && typeof embeddedManifest === 'object'
      && (embeddedManifest as { version?: unknown }).version === 5
      && 'model' in embeddedManifest
      && 'authoredViews' in embeddedManifest
      && 'changes' in embeddedManifest
      ? embeddedManifest as XirangRuntimeManifest
      : null)
  const [manifest, setManifest] = useState<XirangRuntimeManifest | null>(initialRuntime)
  const sources = useMemo(() => manifest ? manifestToSources(manifest) : [modelViewSource], [manifest])
  const [selectedId, setSelectedId] = useState('full-model')
  const [mode, setMode] = useState<XirangViewMode>('full')
  const [browserProjection, setBrowserProjection] = useState<BrowserProjection | null>(null)

  const [reload, setReload] = useState(0)
  const refreshManifest = useCallback(() => setReload(current => current + 1), [])
  useEffect(() => {
    if (!loader.manifest) return
    let controller = new AbortController()
    const load = () => {
      controller.abort()
      const request = new AbortController()
      controller = request
      loader.manifest!(request.signal).then(manifest => {
        if (request.signal.aborted) return
        setManifest(current => {
          if (!current) return manifest
          if (manifest.diagnosticRevision !== undefined && current.diagnosticRevision !== undefined) {
            if (manifest.diagnosticRevision <= current.diagnosticRevision) return current
          } else {
            if ((manifest.refreshRevision ?? 0) < (current.refreshRevision ?? 0)) return current
            if (manifest.refreshRevision !== undefined && current.refreshRevision === manifest.refreshRevision
              && current.snapshotHash === manifest.snapshotHash
              && current.refreshIssue?.message === manifest.refreshIssue?.message) return current
          }
          return current.nativeModel && manifest.nativeModel && current.modelFingerprint === manifest.modelFingerprint
            ? { ...manifest, nativeModel: current.nativeModel }
            : manifest
        })
        setSelectedId(current => isKnownViewId(manifest, current) ? current : 'full-model')
      }).catch(() => undefined)
    }
    load()
    const unsubscribe = loader.subscribeManifest?.(load)
    return () => {
      controller.abort()
      unsubscribe?.()
    }
  }, [loader, reload])

  const applyBrowserProjection = useCallback((selection: BrowserProjection & { mode: XirangViewMode }) => {
    setSelectedId(selection.viewId)
    setMode(selection.mode)
    setBrowserProjection(current => {
      if (selection.view || selection.error || !current?.view || current.viewId !== selection.viewId) return selection
      if (selection.renderFingerprint && current.renderFingerprint === selection.renderFingerprint
        && current.frameKey === selection.frameKey) {
        // Matching geometry does not prove the new source has the same differences.
        const { viewHasChanges, ...frame } = current
        return { ...frame, ...selection,
          ...(current.model === selection.model && current.revision === selection.revision && viewHasChanges !== undefined
            ? { viewHasChanges } : {}),
        }
      }
      if (current.model === selection.model && current.presentationMode === selection.presentationMode
        && current.revision === selection.revision) return current
      return selection
    })
  }, [])

  const value = useMemo<XirangViewSourceContextValue>(() => {
    const selected = resolveSelectedViewSource({
      sources,
      selectedId,
      manifest,
      browserProjection,
    })
    return {
      manifest,
      sources,
      changes: manifest ? Object.values(manifest.changes) : [],
      candidate: manifest?.candidate ?? null,
      selected,
      select: setSelectedId,
      mode,
      setMode,
      applyBrowserProjection,
      refreshManifest,
    }
  }, [applyBrowserProjection, browserProjection, manifest, mode, refreshManifest, selectedId, sources])

  return (
    <XirangContractLoaderContext.Provider value={loader}>
      <XirangViewSourceContext.Provider value={value}>
        {children}
      </XirangViewSourceContext.Provider>
    </XirangContractLoaderContext.Provider>
  )
}

export function useXirangContractLoader(): XirangContractLoader | null {
  return useContext(XirangContractLoaderContext)
}

export function useXirangViewSources(): XirangViewSourceContextValue {
  return useContext(XirangViewSourceContext)
}

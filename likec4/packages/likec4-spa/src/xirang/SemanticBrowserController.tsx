import { css } from '@likec4/styles/css'
import { hstack } from '@likec4/styles/patterns'
import { NativeSelect } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { type XirangRuntimeManifest, type XirangViewSource, useXirangViewSources, xirangDefaultFocusIdentity, XirangSnapshotMismatch } from '@likec4/diagram'
import { HttpProjectionLoader } from './HttpProjectionLoader'
import { type SearchParams, searchParamsSchema } from '../searchParams'
import { useDiagramActorRef } from '@likec4/diagram'
import type { DiagramView } from '@likec4/core/types'
import { useMatches, useNavigate, useRouterState } from '@tanstack/react-router'
import { createContext, type PropsWithChildren, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

type XirangChangeSource = Omit<XirangViewSource, 'id' | 'source'> & { change: string }

const projectionLoader = new HttpProjectionLoader<DiagramView>()

export type SemanticBrowserViewSelection = 'full-model' | string
export type SemanticBrowserModelSelection = 'semantic-model' | 'candidate' | `change:${string}`
export type SemanticBrowserMode = 'complete' | 'complete-with-diff' | 'diff-only'

export interface SemanticBrowserState {
  modelSelection: SemanticBrowserModelSelection
  viewSelection: SemanticBrowserViewSelection
  presentationMode: SemanticBrowserMode
  focus: string | null
  expanded: ReadonlySet<string>
}

export interface SemanticBrowserUrlState {
  view?: string | undefined
  model?: string | undefined
  mode?: SemanticBrowserMode | undefined
  focus?: string | undefined
}

export interface SemanticBrowserHistoryState {
  expanded: string[]
}

export type SemanticBrowserAction =
  | { type: 'url.apply'; url: SemanticBrowserUrlState }
  | { type: 'view.select'; view: string }
  | { type: 'model.select'; model: SemanticBrowserModelSelection }
  | { type: 'mode.select'; mode: SemanticBrowserMode }
  | { type: 'focus.select'; focus: string | null }
  | { type: 'expanded.set'; expanded: Iterable<string> }
  | { type: 'expanded.toggle'; identity: string }

export interface ProjectionRequestDescriptor {
  viewId: string
  model: SemanticBrowserModelSelection
  mode: SemanticBrowserMode
  focus: string | null
  expanded: string[]
  expectedFingerprint?: string
  expectedRefreshRevision?: number
  snapshotHash?: string
}

export interface SemanticBrowserProjectionLoader<T = unknown> {
  load(request: ProjectionRequestDescriptor, signal: AbortSignal): Promise<T>
}

export interface SemanticBrowserControllerValue {
  manifest: SemanticBrowserManifest
  state: SemanticBrowserState
  dispatch(action: SemanticBrowserAction): void
  selectView(view: string): void
  selectModel(model: SemanticBrowserModelSelection): void
  selectMode(mode: SemanticBrowserMode): void
  selectFocus(focus: string | null): void
  setExpanded(expanded: Iterable<string>): void
}

export interface SemanticBrowserManifest {
  version: 5
  modelFingerprint: string
  model: XirangViewSource
  authoredViews: Record<string, { title: string; selection: string[]; roots: string[]; virtualRoot: boolean }>
  changes: Record<string, XirangChangeSource>
  candidate?: XirangViewSource
}

function modelViewKey(model: SemanticBrowserModelSelection): string | null {
  return model.startsWith('change:') ? model.slice('change:'.length) : null
}

function sourceForModel(manifest: SemanticBrowserManifest, model: SemanticBrowserModelSelection): XirangChangeSource | XirangViewSource | undefined {
  if (model === 'semantic-model') return manifest.model
  if (model === 'candidate') return manifest.candidate
  return manifest.changes[modelViewKey(model)!]
}

/** Authored Views resolved against the browsed model instance; empty selections are unselectable. */
function sourceViewsFor(manifest: SemanticBrowserManifest, model: SemanticBrowserModelSelection) {
  const views = model === 'semantic-model'
    ? manifest.authoredViews
    : (sourceForModel(manifest, model) as { authoredViews?: SemanticBrowserManifest['authoredViews'] } | undefined)?.authoredViews ?? {}
  return Object.fromEntries(Object.entries(views).filter(([, view]) => view.selection.length > 0))
}

function sourceForView(
  manifest: SemanticBrowserManifest,
  model: SemanticBrowserModelSelection,
  view: string,
): string[] {
  if (view === 'full-model') {
    return (sourceForModel(manifest, model)?.architecture?.elements ?? []).map(element => element.declaration.identity)
  }
  return sourceViewsFor(manifest, model)[view]?.selection ?? []
}

function validViews(manifest: SemanticBrowserManifest, model: SemanticBrowserModelSelection): Set<string> {
  return new Set(['full-model', ...Object.keys(sourceViewsFor(manifest, model))])
}

function validModels(manifest: SemanticBrowserManifest): Set<SemanticBrowserModelSelection> {
  return new Set([
    'semantic-model',
    ...(manifest.candidate ? ['candidate' as const] : []),
    ...Object.keys(manifest.changes).map(change => `change:${change}` as const),
  ])
}

function defaultMode(model: SemanticBrowserModelSelection): SemanticBrowserMode {
  return model === 'semantic-model' || model === 'candidate' ? 'complete' : 'complete-with-diff'
}

function normalizeMode(model: SemanticBrowserModelSelection, requestedMode?: SemanticBrowserMode): SemanticBrowserMode {
  return model === 'semantic-model' ? 'complete' : (requestedMode ?? defaultMode(model))
}

/** Identities the actor may focus in a view; shared by URL clamping and explicit actor intents. */
function focusableIdentities(
  state: Pick<SemanticBrowserState, 'modelSelection' | 'viewSelection'>,
  manifest: SemanticBrowserManifest,
): Set<string> {
  return new Set(sourceForView(manifest, state.modelSelection, state.viewSelection))
}

function clampState(state: SemanticBrowserState, manifest: SemanticBrowserManifest): SemanticBrowserState {
  const modelSelection = validModels(manifest).has(state.modelSelection) ? state.modelSelection : 'semantic-model'
  const viewSelection = validViews(manifest, modelSelection).has(state.viewSelection) ? state.viewSelection : 'full-model'
  const normalizedState = { ...state, modelSelection, viewSelection }
  const allowed = focusableIdentities(normalizedState, manifest)
  const focus = state.focus && allowed.has(state.focus) ? state.focus : null
  const expanded = new Set([...state.expanded].filter(identity => allowed.has(identity)))
  const comparisonUnavailable = sourceForModel(manifest, modelSelection)?.comparisonUnavailable
  const presentationMode = comparisonUnavailable ? 'complete' : normalizeMode(modelSelection, state.presentationMode)
  return { modelSelection, viewSelection, presentationMode, focus, expanded }
}

export function reconcileSemanticBrowserState(
  state: SemanticBrowserState,
  manifest: SemanticBrowserManifest,
): SemanticBrowserState {
  const modelRemoved = state.modelSelection !== 'semantic-model' && !validModels(manifest).has(state.modelSelection)
  const next = clampState(modelRemoved ? { ...state, expanded: new Set() } : state, manifest)
  return next.modelSelection === state.modelSelection && next.viewSelection === state.viewSelection
    && next.presentationMode === state.presentationMode && next.focus === state.focus
    && next.expanded.size === state.expanded.size && [...next.expanded].every(id => state.expanded.has(id)) ? state : next
}

export function createSemanticBrowserState(
  manifest: SemanticBrowserManifest,
  url: SemanticBrowserUrlState = {},
  history: SemanticBrowserHistoryState = { expanded: [] },
): SemanticBrowserState {
  const requestedModel = url.model === 'candidate' || (url.model?.startsWith('change:') && url.model.length > 'change:'.length)
    ? url.model as SemanticBrowserModelSelection
    : 'semantic-model'
  const modelSelection = validModels(manifest).has(requestedModel) ? requestedModel : 'semantic-model'
  const requestedMode = url.mode === 'diff-only' || url.mode === 'complete-with-diff' || url.mode === 'complete'
    ? url.mode
    : undefined
  const mode = normalizeMode(modelSelection, requestedMode)
  return clampState({
    modelSelection,
    viewSelection: url.view && validViews(manifest, modelSelection).has(url.view) ? url.view : 'full-model',
    presentationMode: mode,
    focus: url.focus ?? null,
    expanded: new Set(history.expanded),
  }, manifest)
}

export function reduceSemanticBrowserState(
  state: SemanticBrowserState,
  action: SemanticBrowserAction,
  manifest: SemanticBrowserManifest,
): SemanticBrowserState {
  switch (action.type) {
    case 'url.apply':
      // Resolve the View and focus against the URL's model, not the previous selection.
      return createSemanticBrowserState(manifest, action.url, historyStateForSemanticBrowser(state))
    case 'view.select':
      return clampState({ ...state, viewSelection: action.view }, manifest)
    case 'model.select':
      return clampState({
        ...state,
        modelSelection: action.model,
        presentationMode: defaultMode(action.model),
      }, manifest)
    case 'mode.select':
      return clampState({
        ...state,
        presentationMode: state.modelSelection === 'semantic-model' ? 'complete' : action.mode,
      }, manifest)
    case 'focus.select':
      return clampState({ ...state, focus: action.focus }, manifest)
    case 'expanded.set':
      return clampState({ ...state, expanded: new Set(action.expanded) }, manifest)
    case 'expanded.toggle': {
      const expanded = new Set(state.expanded)
      if (expanded.has(action.identity)) expanded.delete(action.identity)
      else expanded.add(action.identity)
      return clampState({ ...state, expanded }, manifest)
    }
  }
}

export function encodeSemanticBrowserUrl(state: SemanticBrowserState): SemanticBrowserUrlState {
  return {
    ...(state.viewSelection !== 'full-model' ? { view: state.viewSelection } : {}),
    ...(state.modelSelection !== 'semantic-model' ? { model: state.modelSelection } : {}),
    ...(state.modelSelection !== 'semantic-model' && state.presentationMode !== defaultMode(state.modelSelection)
      ? { mode: state.presentationMode }
      : {}),
    ...(state.focus ? { focus: state.focus } : {}),
  }
}

export function historyStateForSemanticBrowser(state: SemanticBrowserState): SemanticBrowserHistoryState {
  return { expanded: [...state.expanded].sort() }
}

export function projectionRequestForSemanticBrowser(
  state: SemanticBrowserState,
  modelFingerprint: string,
): ProjectionRequestDescriptor {
  return {
    viewId: state.viewSelection,
    model: state.modelSelection,
    mode: state.presentationMode,
    focus: state.focus,
    expanded: [...state.expanded].sort(),
    expectedFingerprint: modelFingerprint,
  }
}

const SemanticBrowserControllerContext = createContext<SemanticBrowserControllerValue | null>(null)

export function SemanticBrowserControllerProvider({
  manifest,
  initialUrl,
  initialHistory,
  children,
}: PropsWithChildren<{
  manifest: SemanticBrowserManifest
  initialUrl?: SemanticBrowserUrlState
  initialHistory?: SemanticBrowserHistoryState
}>) {
  const [state, setState] = useState(() => createSemanticBrowserState(manifest, initialUrl, initialHistory))
  useEffect(() => setState(current => reconcileSemanticBrowserState(current, manifest)), [manifest])
  return <SemanticBrowserControllerContext.Provider value={controllerValue(manifest, state,
    action => setState(current => reduceSemanticBrowserState(current, action, manifest)))}>{children}</SemanticBrowserControllerContext.Provider>
}

function controllerValue(
  manifest: SemanticBrowserManifest,
  state: SemanticBrowserState,
  dispatch: SemanticBrowserControllerValue['dispatch'],
): SemanticBrowserControllerValue {
  return {
    manifest,
    state,
    dispatch,
    selectView: view => dispatch({ type: 'view.select', view }),
    selectModel: model => dispatch({ type: 'model.select', model }),
    selectMode: mode => dispatch({ type: 'mode.select', mode }),
    selectFocus: focus => dispatch({ type: 'focus.select', focus }),
    setExpanded: expanded => dispatch({ type: 'expanded.set', expanded }),
  }
}

export function SemanticBrowserRuntimeProvider({ children }: PropsWithChildren) {
  const { manifest } = useXirangViewSources()
  if (!manifest) return <>{children}</>
  return <HistoryController manifest={manifest}>{children}</HistoryController>
}

const selectionSearchSchema = searchParamsSchema.pick({ view: true, model: true, mode: true, focus: true })

function HistoryController({ manifest, children }: PropsWithChildren<{ manifest: SemanticBrowserManifest }>) {
  // Match search can lag behind location.state during a history transition.
  // Resolve both inputs from the same entry, never from two router snapshots.
  const { href, pathname, search, history, entryKey } = useRouterState({
    structuralSharing: true,
    select: ({ location }) => ({
      href: location.href,
      pathname: location.pathname,
      search: selectionSearchSchema.parse(location.search),
      history: (location.state as { xirang?: SemanticBrowserHistoryState }).xirang,
      entryKey: location.state.key,
    }),
  })
  const navigate = useNavigate()
  const isDiagram = useMatches({ select: matches => matches.some(({ routeId }) =>
    routeId === '/_single/view/$viewId/' || routeId === '/project/$projectId/view/$viewId/') })
  const previous = useRef<{ manifest: SemanticBrowserManifest; href: string; entryKey: string | undefined }>(null)
  const key = searchKey(search)
  const state = useMemo(() => {
    const prior = previous.current
    const sameEntry = prior && prior.href === href && prior.entryKey === entryKey
    const url = sameEntry && prior.manifest !== manifest ? withSurvivingFocus(search, prior.manifest, manifest) : search
    return createSemanticBrowserState(manifest, url, history)
  }, [manifest, href, entryKey, search, history])
  useLayoutEffect(() => {
    const prior = previous.current
    // Keep the last model that knew this focus until the repaired URL commits.
    if (!prior || prior.href !== href || prior.entryKey !== entryKey || state.focus === (search.focus ?? null)) {
      previous.current = { manifest, href, entryKey }
    }
  }, [manifest, href, entryKey, search.focus, state.focus])

  const write = (next: SemanticBrowserState, replace: boolean) => {
    const encoded = encodeSemanticBrowserUrl(next)
    void navigate({
      to: pathname,
      replace,
      viewTransition: false,
      search: previous => ({ ...previous, view: 'full-model', model: undefined, mode: undefined, focus: undefined, ...encoded }),
      state: previous => ({ ...previous, xirang: historyStateForSemanticBrowser(next) }),
    })
  }
  useEffect(() => {
    if (isDiagram && key !== JSON.stringify(encodeSemanticBrowserUrl(state))) write(state, true)
  }, [isDiagram, key, state])
  const controller = controllerValue(manifest, state, action => {
    if (!isDiagram) return
    const next = reduceSemanticBrowserState(state, action, manifest)
    const sameRoute = JSON.stringify(encodeSemanticBrowserUrl(next)) === JSON.stringify(encodeSemanticBrowserUrl(state))
    if (!sameRoute || JSON.stringify(historyStateForSemanticBrowser(next)) !== JSON.stringify(historyStateForSemanticBrowser(state))) {
      write(next, sameRoute)
    }
  })
  return <SemanticBrowserControllerContext.Provider value={controller}>{children}</SemanticBrowserControllerContext.Provider>
}

/** Only a live refresh can recover an ancestor from the prior published model. */
function withSurvivingFocus(search: SemanticBrowserUrlState, prior: SemanticBrowserManifest, manifest: SemanticBrowserManifest) {
  if (!search.focus) return search
  const before = createSemanticBrowserState(prior, search)
  const after = createSemanticBrowserState(manifest, search)
  if (before.focus !== search.focus || after.focus) return search
  // A missing View or Model may fall back to a scope that still admits an old ancestor.
  const allowed = focusableIdentities(after, manifest)
  const declarations = new Map(sourceForModel(prior, before.modelSelection)?.architecture?.elements
    .map(({ declaration }) => [declaration.identity, declaration]))
  const root = defaultFocusIdentity(after, manifest)
  const visited = new Set([search.focus])
  let focus = declarations.get(search.focus)?.parent
  while (focus && !visited.has(focus)) {
    if (allowed.has(focus)) return { ...search, focus: focus === root ? undefined : focus }
    visited.add(focus)
    focus = declarations.get(focus)?.parent
  }
  return search
}

function defaultFocusIdentity(state: SemanticBrowserState, manifest: SemanticBrowserManifest) {
  const source = sourceForModel(manifest, state.modelSelection)
  const view = state.viewSelection === 'full-model' ? undefined : sourceViewsFor(manifest, state.modelSelection)[state.viewSelection]
  return xirangDefaultFocusIdentity(source?.architecture, view)
}

function searchKey(search: Pick<SearchParams, 'view' | 'model' | 'mode' | 'focus'>): string {
  return JSON.stringify({
    view: search.view === 'full-model' ? undefined : search.view,
    model: search.model,
    mode: search.mode,
    focus: search.focus,
  })
}

export function SemanticBrowserRouteSync() {
  const controller = useContext(SemanticBrowserControllerContext)
  const runtime = useXirangViewSources()
  const actorRef = useDiagramActorRef()
  useEffect(() => {
    if (!controller) return
    runtime.select(controller.state.viewSelection)
    const abort = new AbortController()
    const source = sourceForModel(controller.manifest, controller.state.modelSelection)
    const state = source?.comparisonUnavailable ? { ...controller.state, presentationMode: 'complete' as const } : controller.state
    const request = projectionRequestForSemanticBrowser(state, controller.manifest.modelFingerprint)
    const revision = runtime.manifest?.refreshRevision ?? 0
    const snapshotHash = runtime.manifest?.snapshotHash
    if (snapshotHash) {
      request.snapshotHash = snapshotHash
      delete request.expectedFingerprint
    } else {
      request.expectedRefreshRevision = revision
    }
    const comparisonLayout = request.mode === 'diff-only'
    const renderFingerprint = comparisonLayout ? source?.comparisonRenderFingerprint : source?.renderFingerprint
    const selection = {
      viewId: request.viewId,
      model: request.model,
      frameKey: JSON.stringify([comparisonLayout, request.focus, request.expanded]),
      focus: request.focus,
      presentationMode: request.mode,
      ...(renderFingerprint ? { renderFingerprint } : {}),
      mode: request.mode === 'diff-only' ? 'diff' as const : 'full' as const,
      showDiff: request.mode !== 'complete',
      revision,
    }
    runtime.applyBrowserProjection(selection)
    // Avoid sending the throwaway request created by StrictMode's mount/cleanup sequence.
    void Promise.resolve().then(async () => {
      if (abort.signal.aborted) return
      try {
        const result = await projectionLoader.load(request, abort.signal)
        if (abort.signal.aborted) return
        runtime.applyBrowserProjection({ ...selection, projectionKey: result.projectionKey, view: result.view,
          ...(result.viewHasChanges === undefined ? {} : { viewHasChanges: result.viewHasChanges }),
        })
      } catch (error) {
        if (abort.signal.aborted) return
        if (error instanceof XirangSnapshotMismatch) runtime.refreshManifest()
        else runtime.applyBrowserProjection({ ...selection, error: error instanceof Error ? error.message : String(error) })
      }
    })
    return () => abort.abort()
  }, [controller?.manifest.modelFingerprint, controller?.state, runtime.manifest?.refreshRevision, runtime.manifest?.snapshotHash, runtime.applyBrowserProjection, runtime.refreshManifest, runtime.select])

  useLayoutEffect(() => {
    if (!controller) return
    const architectureRoot = defaultFocusIdentity(controller.state, controller.manifest)
    const focus = actorRef.on('focusRequested', ({ identity }) => {
      const next = identity === architectureRoot ? null : identity
      if (next === null || focusableIdentities(controller.state, controller.manifest).has(next)) controller.selectFocus(next)
    })
    const expansion = actorRef.on('expansionRequested', ({ expanded }) => controller.setExpanded(expanded))
    return () => { focus.unsubscribe(); expansion.unsubscribe() }
  }, [actorRef, controller])
  useLayoutEffect(() => {
    if (controller) actorRef.send({ type: 'expand.set', expanded: controller.state.expanded, restore: true })
  }, [actorRef, controller?.state.expanded])

  return null
}

const semanticBrowserControlsBar = hstack({
  layerStyle: 'likec4.panel',
  position: 'relative',
  gap: 'xs',
  pointerEvents: 'all',
  width: 'max-content',
  maxWidth: 'calc(100vw - 2 * {spacing.xs})',
  flexWrap: 'wrap',
})

/**
 * Mobile: rendered as a canvas child so the chip pans with the flow and never
 * blocks nodes brought into view; the fixed panel slot would cover them.
 */
const semanticBrowserControlsChip = css({
  position: 'absolute',
  top: '[44px]',
  left: '0',
  margin: 'xs',
  layerStyle: 'likec4.panel',
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 'xs',
  minHeight: '40px',
  pointerEvents: 'all',
  width: 'max-content',
  maxWidth: 'calc(100vw - 2 * {spacing.xs})',
  zIndex: 5,
})

function SemanticBrowserControlsSelects() {
  const controller = useContext(SemanticBrowserControllerContext)
  if (!controller) return null
  const { manifest, state, selectView, selectModel, selectMode } = controller
  const viewOptions = [
    { value: 'full-model', label: manifest.model.label ?? 'Full Model' },
    ...Object.entries(sourceViewsFor(manifest, state.modelSelection))
      .map(([id, view]) => ({ value: id, label: view.title })),
  ]
  const modelOptions = [
    { value: 'semantic-model', label: 'Semantic Model' },
    ...(manifest.candidate ? [{ value: 'candidate', label: manifest.candidate.label ?? 'Candidate' }] : []),
    ...Object.entries(manifest.changes).map(([id, change]) => ({ value: `change:${id}`, label: change.label })),
  ]
  const modeOptions = state.modelSelection === 'semantic-model' || sourceForModel(manifest, state.modelSelection)?.comparisonUnavailable
    ? [
        { value: 'complete', label: 'Complete' },
        { value: 'complete-with-diff', label: 'Complete with diff', disabled: true },
        { value: 'diff-only', label: 'Diff only', disabled: true },
      ]
    : [
        { value: 'complete', label: 'Complete' },
        { value: 'complete-with-diff', label: 'Complete with diff' },
        { value: 'diff-only', label: 'Diff only' },
      ]
  return (
    <>
      <NativeSelect
        aria-label="Model Selection"
        label="Model"
        size="xs"
        value={state.modelSelection}
        data={modelOptions}
        onChange={event => selectModel(event.currentTarget.value as SemanticBrowserModelSelection)}
      />
      <NativeSelect
        aria-label="View Selection"
        label="View"
        size="xs"
        value={state.viewSelection}
        data={viewOptions}
        onChange={event => selectView(event.currentTarget.value)}
      />
      <NativeSelect
        aria-label="Presentation Mode"
        label="Mode"
        size="xs"
        value={state.presentationMode}
        data={modeOptions}
        onChange={event => selectMode(event.currentTarget.value as SemanticBrowserMode)}
      />
    </>
  )
}

function SemanticBrowserControlsShell({ className }: { className: string }) {
  const controller = useContext(SemanticBrowserControllerContext)
  if (!controller) return null
  return (
    <div
      className={className}
      data-xirang-controller
      role="toolbar"
      aria-label="Semantic Browser controls">
      <SemanticBrowserControlsSelects />
    </div>
  )
}

/** Desktop: rendered in the navigation panel slot, merged into the top-left chrome. */
export function SemanticBrowserControls() {
  const isDesktop = useMediaQuery('(min-width: 48em)') ?? true
  if (!isDesktop) return null
  return <SemanticBrowserControlsShell className={semanticBrowserControlsBar} />
}

/** Mobile: rendered in the diagram canvas so it pans with the flow. */
export function SemanticBrowserMobileControls() {
  const isDesktop = useMediaQuery('(min-width: 48em)') ?? true
  if (isDesktop) return null
  return <SemanticBrowserControlsShell className={semanticBrowserControlsChip} />
}

export function useSemanticBrowserSelection(): SemanticBrowserState | undefined {
  return useContext(SemanticBrowserControllerContext)?.state
}

export function useSemanticBrowserController(): SemanticBrowserControllerValue {
  const value = useContext(SemanticBrowserControllerContext)
  if (!value) throw new Error('SemanticBrowserControllerProvider is required')
  return value
}

export type { XirangRuntimeManifest }

import { createHash } from 'node:crypto'
import type { LayoutedView } from '@likec4/core/types'
import {
  XirangContractError,
  assertXirangManifest,
  type XirangAuthoredViewSnapshot,
  type XirangContractSourceSnapshot,
  type XirangRuntimeManifestSnapshot,
} from './xirang-contract-handler'
import { ProjectionCache } from './projection-cache'
import { layoutProjectionView, type XirangLayoutSource } from './xirang-adhoc-layout'
import { boundedAuthoredPredicates } from './authored-view-predicates'

export type ProjectionModelSelection = 'semantic-model' | 'candidate' | `change:${string}`

export interface ProjectionRequest {
  viewId: 'full-model' | string
  model: ProjectionModelSelection
  mode: 'complete' | 'complete-with-diff' | 'diff-only'
  focus: string | null
  expanded: string[]
  expectedFingerprint?: string
  expectedRefreshRevision?: number
}

export interface ProjectionResponse {
  projectionKey: string
  view: LayoutedView
  diagnostics: string[]
  viewHasChanges?: boolean
}

/** Stable fingerprint-scoped key for the runtime projection cache. */
export function computeProjectionKey(request: ProjectionRequest): string {
  const payload = JSON.stringify({
    viewId: request.viewId,
    model: request.model,
    mode: request.mode,
    focus: request.focus ?? null,
    expanded: [...request.expanded].sort(),
    expectedFingerprint: request.expectedFingerprint,
    expectedRefreshRevision: request.expectedRefreshRevision,
  })
  return createHash('sha256').update(payload).digest('hex').slice(0, 32)
}

export type ParseProjectionResult =
  | { ok: true; request: ProjectionRequest }
  | { ok: false; statusCode: number; message: string }

export function parseProjectionRequest(raw: unknown): ParseProjectionResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, statusCode: 400, message: 'Request body must be a JSON object' }
  }
  const body = raw as Record<string, unknown>
  const viewId = body['viewId']
  const model = body['model']
  const mode = body['mode']
  const expectedFingerprint = body['expectedFingerprint']

  if (typeof viewId !== 'string' || viewId === '') {
    return { ok: false, statusCode: 400, message: 'Missing or invalid viewId' }
  }
  if (model !== 'semantic-model' && model !== 'candidate'
    && !(typeof model === 'string' && model.startsWith('change:') && model.length > 'change:'.length)) {
    return { ok: false, statusCode: 400, message: 'model must be semantic-model, candidate, or change:<identity>' }
  }
  if (mode !== 'complete' && mode !== 'complete-with-diff' && mode !== 'diff-only') {
    return { ok: false, statusCode: 400, message: 'mode must be complete, complete-with-diff, or diff-only' }
  }
  if (expectedFingerprint !== undefined && (typeof expectedFingerprint !== 'string' || expectedFingerprint === '')) {
    return { ok: false, statusCode: 400, message: 'Invalid expectedFingerprint' }
  }

  const focus = typeof body['focus'] === 'string' ? body['focus'] : null
  const expanded = Array.isArray(body['expanded']) && (body['expanded'] as unknown[]).every((x: unknown) => typeof x === 'string')
    ? (body['expanded'] as string[])
    : []

  const expectedRefreshRevision = typeof body['expectedRefreshRevision'] === 'number' ? body['expectedRefreshRevision'] : undefined
  return { ok: true, request: { viewId, model: model as ProjectionModelSelection, mode, focus, expanded,
    ...(expectedFingerprint === undefined ? {} : { expectedFingerprint }),
    ...(expectedRefreshRevision === undefined ? {} : { expectedRefreshRevision }) } }
}

/** Validates fingerprint against the manifest; throws `XirangContractError(409)` on mismatch. */
export function assertFingerprintFresh(request: ProjectionRequest, manifest: XirangRuntimeManifestSnapshot): void {
  if ((request.expectedFingerprint !== undefined && request.expectedFingerprint !== manifest.modelFingerprint)
    || (request.expectedRefreshRevision !== undefined && request.expectedRefreshRevision !== (manifest.refreshRevision ?? 0))) {
    throw new XirangContractError(409, JSON.stringify({
      error: 'stale',
      message: 'Model fingerprint changed; retry with the current fingerprint',
      currentFingerprint: manifest.modelFingerprint,
    }))
  }
}

type XirangArchitectureElement = { declaration: { identity: string; parent: string | null; kind?: string } }
type Architecture = XirangContractSourceSnapshot['architecture']
type DiffEntry = NonNullable<XirangContractSourceSnapshot['diff']>['entries'][number]

type Declarations = ReadonlyMap<string, XirangArchitectureElement['declaration']>

/** A relationship with no two distinct visible endpoints cannot be displayed in this boundary. */
function resolveRelationshipEndpoints(
  declarations: Declarations,
  boundary: ReadonlySet<string>,
  source: string | undefined,
  target: string | undefined,
): [string, string] | undefined {
  const endpoint = (id: string | undefined) => {
    let current = id
    while (current !== undefined) {
      if (boundary.has(current)) return current
      current = declarations.get(current)?.parent ?? undefined
    }
    return undefined
  }
  const start = endpoint(source), end = endpoint(target)
  return start && end && start !== end ? [start, end] : undefined
}

function scopedDiffEntries(architecture: Architecture, entries: DiffEntry[], viewId: string, boundary: ReadonlySet<string>): DiffEntry[] {
  const byId = new Map(architecture?.elements.map(({ declaration }) => [declaration.identity, declaration]))
  const visibleKinds = new Set([...boundary].map(id => byId.get(id)?.kind))
  return entries.filter(({ kind, identity }) => {
    switch (kind) {
      case 'element-declaration': return boundary.has(identity)
      case 'section': return boundary.has(identity.split('#', 1)[0]!)
      case 'relationship': {
        const [source, , target] = identity.split('|')
        return !!resolveRelationshipEndpoints(byId, boundary, source, target)
      }
      case 'element-kind': return visibleKinds.has(identity)
      case 'relationship-kind': return architecture?.relationships?.some(relation =>
        relation.kind === identity && resolveRelationshipEndpoints(byId, boundary, relation.source, relation.target)) ?? false
      case 'authored-view': return identity === viewId
      default: return false
    }
  })
}

/**
 * Computes the diff-driven visible set as include predicates: changed elements, their
 * in-boundary ancestors, changed relationship endpoints and changed-Contract hosts.
 */
function diffDrivenIncludes(
  architecture: Architecture,
  paths: Record<string, string>,
  diffEntries: ReadonlyArray<{ kind: string; identity: string }>,
  boundary: ReadonlySet<string>,
  authored: boolean,
): Array<{ ref: { model: string } }> {
  const declarations = new Map(architecture?.elements.map(({ declaration }) => [declaration.identity, declaration]))
  const visible = new Set<string>()
  for (const entry of diffEntries) {
    if (entry.kind === 'element-declaration' && boundary.has(entry.identity)) visible.add(entry.identity)
    if (entry.kind === 'relationship') {
      const [source, , target] = entry.identity.split('|')
      const endpoints = authored ? resolveRelationshipEndpoints(declarations, boundary, source, target) : [source, target]
      for (const endpoint of endpoints ?? []) if (endpoint && boundary.has(endpoint)) visible.add(endpoint)
    }
    const host = entry.identity.split('#')[0]
    if (host && boundary.has(host) && (entry.kind === 'section' || entry.kind === 'requirement' || entry.kind === 'scenario' || entry.kind === 'property')) visible.add(host)
  }
  for (const identity of [...visible]) {
    let parent = declarations.get(identity)?.parent ?? null
    while (parent !== null && boundary.has(parent)) {
      visible.add(parent)
      parent = declarations.get(parent)?.parent ?? null
    }
  }
  return [...visible].map(identity => {
    const path = paths[identity]
    return { ref: { model: path === undefined ? identity : path } }
  })
}

type ParsedRelationshipShape = Record<string, unknown> & {
  id?: string
  source?: { id?: string } | string
  target?: { id?: string } | string
  title?: string | null
  kind?: string | null
  $relationship?: Record<string, unknown> & {
    id?: string
    source?: { id?: string } | string
    target?: { id?: string } | string
    title?: string | null
    kind?: string | null
  }
}

function endpointId(endpoint: { id?: string } | string | undefined): string | undefined {
  if (typeof endpoint === 'string') return endpoint
  return typeof endpoint?.id === 'string' ? endpoint.id : undefined
}

/**
 * Builds a relation-id → { source, target, kind } map from the lightweight parsed model.
 * The parsed model (before view computation or layout) exposes the same deterministic
 * relation ids as the computed model but builds in milliseconds, so the projection request
 * path never pays the super-linear `computedModel()` cost.
 */
async function buildRelationshipMap(
  likec4: { parsedModel?(): Promise<{ relationships(): Iterable<unknown> }> } | undefined,
): Promise<Map<string, { source: string; target: string; kind: string | null }> | undefined> {
  if (!likec4?.parsedModel) return undefined
  const parsed = await likec4.parsedModel()
  const map = new Map<string, { source: string; target: string; kind: string | null }>()
  for (const rawRel of parsed.relationships()) {
    const rel = (rawRel ?? {}) as ParsedRelationshipShape
    const raw = (rel.$relationship ?? {}) as ParsedRelationshipShape
    const source = endpointId(rel.source) ?? endpointId(raw.source)
    const target = endpointId(rel.target) ?? endpointId(raw.target)
    const kind = (rel.title ?? rel.kind) ?? (raw.title ?? raw.kind) ?? null
    const id = typeof rel.id === 'string' ? rel.id : raw.id
    if (typeof id !== 'string' || !source || !target) continue
    map.set(id, { source, target, kind })
  }
  return map
}

/**
 * Carries semantic relationship triples beside LikeC4's official edge geometry. The browser may
 * split and decorate these edges, but never needs to infer identity from an opaque generated id.
 */
function attachRelationshipMetadata(
  view: LayoutedView,
  relationships: ReadonlyMap<string, { source: string; target: string; kind: string | null }> | undefined,
  paths: Record<string, string>,
  diffEntries: ReadonlyArray<DiffEntry> = [],
  changedEdgesOnly = false,
): LayoutedView {
  if (!relationships && !changedEdgesOnly) return view
  const reverse = new Map(Object.entries(paths).map(([identity, path]) => [path, identity]))
  const relationshipOperations = new Map<string, 'ADDED' | 'MODIFIED' | 'REMOVED'>()
  for (const entry of diffEntries) {
    if (entry.kind === 'relationship' && !relationshipOperations.has(entry.identity)) {
      relationshipOperations.set(entry.identity, entry.operation)
    }
  }
  const edges = view.edges.flatMap(edge => {
    const relations = (edge as unknown as { relations?: string[] }).relations ?? []
    const triples = relations.flatMap(id => {
      const relationship = relationships?.get(id)
      if (!relationship) return []
      const source = reverse.get(relationship.source)
      const target = reverse.get(relationship.target)
      const kind = relationship.kind
      return source && target && kind ? [`${source}|${kind}|${target}`] : []
    })
    const operation = triples
      .map(identity => relationshipOperations.get(identity))
      .find((value): value is 'ADDED' | 'MODIFIED' | 'REMOVED' => value !== undefined)
    // Keep a whole displayed aggregate if any of its constituent relations changed.
    if (changedEdgesOnly && !operation) return []
    if (triples.length === 0) return [edge]
    return [{
      ...edge,
      metadata: {
        ...((edge as unknown as { metadata?: Record<string, unknown> }).metadata ?? {}),
        xirangRelations: triples,
        ...(triples.length === 1 ? { xirangRelation: triples[0] } : {}),
        ...(operation ? { xirangOperation: operation } : {}),
      },
    }]
  })
  if (edges.length === view.edges.length) return { ...view, edges }
  // The returned projection is also used by image export and edge navigation.
  const kept = new Set(edges.map(edge => edge.id))
  return {
    ...view,
    edges,
    nodes: view.nodes.map(node => ({ ...node,
      inEdges: node.inEdges.filter(id => kept.has(id)),
      outEdges: node.outEdges.filter(id => kept.has(id)),
    })),
  }
}

type ProjectionInclude = { ref: { model: string }; selector?: 'children' }

/** Resolve the requested scope again for each layout source (union or target). */
function projectionIncludes(
  { architecture, likec4ElementPaths: paths = {} }: XirangContractSourceSnapshot,
  { focus: requestedFocus, expanded }: ProjectionRequest,
  authoredView: XirangAuthoredViewSnapshot | undefined,
  diffEntries: ReadonlyArray<{ kind: string; identity: string }> | undefined,
) {
  const selection = authoredView && new Set(authoredView.selection)
  const elements = (architecture?.elements ?? []).filter(({ declaration }) => !selection || selection.has(declaration.identity))
  const identities = new Set(elements.map(({ declaration }) => declaration.identity))
  const childrenByParent = new Map<string, string[]>()
  for (const { declaration: { identity, parent } } of elements) {
    if (parent === null) continue
    const siblings = childrenByParent.get(parent)
    if (siblings) siblings.push(identity)
    else childrenByParent.set(parent, [identity])
  }
  const children = (identity: string) => childrenByParent.get(identity) ?? []
  const focus = requestedFocus && (!authoredView || identities.has(requestedFocus)) ? requestedFocus : null
  const boundary = focus ? new Set<string>() : identities
  if (focus) {
    const stack = [focus]
    while (stack.length > 0) {
      const identity = stack.pop()!
      if (!identities.has(identity) || boundary.has(identity)) continue
      boundary.add(identity)
      for (const child of children(identity)) stack.push(child)
    }
  }
  const predicates = (includes: ProjectionInclude[]) => {
    if (!includes.length) return []
    return authoredView ? boundedAuthoredPredicates(includes, new Set([...boundary].map(id => paths[id] ?? id))) : [{ include: includes }]
  }
  if (diffEntries) {
    const includes = diffDrivenIncludes(architecture, paths, diffEntries, boundary, !!authoredView)
    if (includes.length > 0) return predicates(includes)
  }

  const ref = (identity: string): ProjectionInclude => ({ ref: { model: paths[identity] ?? identity } })
  const childrenOf = (identity: string): ProjectionInclude[] => authoredView
    ? children(identity).map(ref)
    : [{ ...ref(identity), selector: 'children' }]
  let visible: ProjectionInclude[]
  if (focus) {
    visible = [ref(focus), ...childrenOf(focus)]
  } else if (authoredView) {
    const roots = authoredView.roots.filter(identity => identities.has(identity))
    const root = !authoredView.virtualRoot && roots.length === 1 ? roots[0] : undefined
    const firstLevel = root ? children(root) : []
    visible = (firstLevel.length > 0 ? firstLevel : roots).map(ref)
  } else {
    visible = elements.flatMap(({ declaration }) => declaration.parent === null ? children(declaration.identity).map(ref) : [])
  }
  for (const identity of expanded) {
    if (!authoredView || boundary.has(identity)) visible.push(...childrenOf(identity))
  }
  return predicates(visible)
}

export async function handleProjection(
  request: ProjectionRequest,
  context: {
    readManifest: () => Promise<string>
    loadSources: (sources: Record<string, string>, fingerprint: string) => Promise<{
      diagrams(projectId?: string): Promise<LayoutedView[]>
      parsedModel?: () => Promise<{ relationships(): Iterable<unknown> }>
    } & XirangLayoutSource>
    cache: ProjectionCache<ProjectionResponse>
    projectId: string
  },
): Promise<ProjectionResponse> {
  const manifestRaw = JSON.parse(await context.readManifest()) as unknown
  assertXirangManifest(manifestRaw)
  assertFingerprintFresh(request, manifestRaw)
  const activeFingerprints = new Set([
    manifestRaw.modelFingerprint,
    ...Object.values(manifestRaw.changes).flatMap(item => [
      ...(item.sourceFingerprint ? [item.sourceFingerprint] : []),
      ...(item.diffSourceFingerprint ? [item.diffSourceFingerprint] : []),
    ]),
    ...(manifestRaw.candidate?.sourceFingerprint ? [manifestRaw.candidate.sourceFingerprint] : []),
    ...(manifestRaw.candidate?.diffSourceFingerprint ? [manifestRaw.candidate.diffSourceFingerprint] : []),
  ])
  context.cache.retainFingerprints(activeFingerprints)

  // The `model` dimension routes the browsed instance: candidate goes to
  // `manifest.candidate`, change:<identity> to `manifest.changes[<identity>]`, never a
  // reserved-name alias.
  const source = request.model === 'candidate'
    ? manifestRaw.candidate
    : request.model.startsWith('change:')
      ? manifestRaw.changes[request.model.slice('change:'.length)]
      : manifestRaw.model
  if (!source) {
    throw new XirangContractError(404, request.model === 'candidate'
      ? 'Candidate not found'
      : request.model.startsWith('change:')
        ? `Change ${request.model.slice('change:'.length)} not found`
        : `View ${request.viewId} not found`)
  }

  if (source.targetUnavailable || !source.likec4Sources || (source.comparisonUnavailable && request.mode !== 'complete')) {
    const reason = source.diagnostics?.map(item => item.message).join('\n')
    throw new XirangContractError(422, reason || 'The selected projection is unavailable')
  }

  // complete and complete-with-diff render the target sources with the diff overlay on top;
  // only diff-only switches to the before-after union sources for removed ghosts.
  const projectionSource = request.model !== 'semantic-model' && request.mode === 'diff-only' && source.diffLikec4Sources
    ? {
        ...source,
        sourceFingerprint: source.diffSourceFingerprint ?? source.sourceFingerprint ?? manifestRaw.modelFingerprint,
        architecture: source.diffArchitecture ?? source.architecture ?? { elements: [] },
        likec4Sources: source.diffLikec4Sources,
        likec4ElementPaths: source.diffLikec4ElementPaths ?? {},
      }
    : source

  const projectionKey = computeProjectionKey({
    ...request,
    expectedFingerprint: source.sourceFingerprint ?? manifestRaw.modelFingerprint,
    ...(manifestRaw.refreshRevision === undefined ? {} : { expectedRefreshRevision: manifestRaw.refreshRevision }),
  })
  const cached = context.cache.get(projectionKey)
  if (cached) return cached

  const authoredView = request.viewId === 'full-model'
    ? undefined
    : (request.model === 'semantic-model' ? manifestRaw.authoredViews : source.authoredViews)?.[request.viewId]
  if (request.viewId !== 'full-model' && !authoredView?.selection.length) {
    throw new XirangContractError(404, `View ${request.viewId} not found in computed model`)
  }
  const entries = request.model !== 'semantic-model' ? source.diff?.entries : undefined
  const viewEntries = entries && authoredView
    ? scopedDiffEntries(source.diffArchitecture ?? source.architecture, entries, request.viewId, new Set(authoredView.selection))
    : entries
  const diff = request.mode === 'diff-only' ? viewEntries : undefined
  const load = (input: XirangContractSourceSnapshot) =>
    context.loadSources(input.likec4Sources!, input.sourceFingerprint ?? manifestRaw.modelFingerprint)
  const diagramId = request.viewId
  const layout = async (likec4: Awaited<ReturnType<typeof load>>, input: XirangContractSourceSnapshot) => {
    const predicates = projectionIncludes(input, request, authoredView, diff)
    if (predicates.length > 0) {
      return await layoutProjectionView(likec4, predicates, context.projectId, diagramId === 'full-model')
    }
    // Pre-generated diagrams do not implement the resolved Authored View boundary.
    return authoredView ? undefined : (await likec4.diagrams(context.projectId)).find(view => view.id === diagramId)
  }
  let usedSource = projectionSource
  let usedLikec4 = await load(usedSource)
  let projectionView: LayoutedView | undefined
  try {
    projectionView = await layout(usedLikec4, usedSource)
  } catch (error) {
    // Graphviz can reject the union layout on large Candidates. Retry the same
    // scope against target-only sources, which do not contain removed ghosts.
    if (request.model !== 'candidate' || projectionSource === source) throw error
    if (request.focus && !source.architecture?.elements.some(({ declaration }) => declaration.identity === request.focus)) {
      throw error
    }
    usedSource = source
    usedLikec4 = await load(usedSource)
    projectionView = await layout(usedLikec4, usedSource)
  }
  const usedPaths = usedSource.likec4ElementPaths ?? {}
  const enrichedProjectionView = projectionView
    ? attachRelationshipMetadata(projectionView, await buildRelationshipMap(usedLikec4), usedPaths, source.diff?.entries,
      request.mode === 'diff-only' && request.model !== 'semantic-model')
    : projectionView
  const view = enrichedProjectionView
    ? ({ ...enrichedProjectionView, id: diagramId as typeof enrichedProjectionView.id } as typeof enrichedProjectionView)
    : undefined
  if (!view) {
    throw new XirangContractError(404, `View ${request.viewId} not found in computed model`)
  }

  const response: ProjectionResponse = { projectionKey, view, diagnostics: [],
    ...(viewEntries ? { viewHasChanges: viewEntries.length > 0 } : {}) }
  context.cache.set(projectionKey, source.sourceFingerprint ?? manifestRaw.modelFingerprint, response)
  return response
}

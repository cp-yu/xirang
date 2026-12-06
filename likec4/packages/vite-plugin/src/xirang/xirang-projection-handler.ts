import { createHash } from 'node:crypto'
import type { LayoutedView } from '@likec4/core/types'
import { XirangContractError, assertXirangManifest, type XirangRuntimeManifestSnapshot } from './xirang-contract-handler'
import { ProjectionCache } from './projection-cache'
import { layoutProjectionView, type XirangLayoutSource } from './xirang-adhoc-layout'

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

type XirangArchitectureElement = { declaration: { identity: string; parent: string | null } }

/**
 * Computes the diff-driven visible set as include predicates: changed elements, their
 * in-boundary ancestors, changed relationship endpoints and changed-Contract hosts.
 */
export function diffDrivenIncludes(
  architecture: { elements: XirangArchitectureElement[] } | undefined,
  paths: Record<string, string>,
  diffEntries: ReadonlyArray<{ kind: string; identity: string }>,
  boundary: ReadonlySet<string>,
): Array<{ ref: { model: string } }> {
  const elementsByIdentity = new Map((architecture?.elements ?? []).map(element => [element.declaration.identity, element]))
  const visible = new Set<string>()
  for (const entry of diffEntries) {
    if (entry.kind === 'element-declaration' && boundary.has(entry.identity)) visible.add(entry.identity)
    if (entry.kind === 'relationship') {
      const [sourceIdentity, , targetIdentity] = entry.identity.split('|')
      if (sourceIdentity && boundary.has(sourceIdentity)) visible.add(sourceIdentity)
      if (targetIdentity && boundary.has(targetIdentity)) visible.add(targetIdentity)
    }
    const host = entry.identity.split('#')[0]
    if (host && boundary.has(host) && (entry.kind === 'requirement' || entry.kind === 'scenario' || entry.kind === 'property')) visible.add(host)
  }
  for (const identity of [...visible]) {
    let parent = elementsByIdentity.get(identity)?.declaration.parent ?? null
    while (parent !== null && boundary.has(parent)) {
      visible.add(parent)
      parent = elementsByIdentity.get(parent)?.declaration.parent ?? null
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
  diffEntries: ReadonlyArray<{ kind: string; identity: string; operation: 'ADDED' | 'MODIFIED' | 'REMOVED' }> = [],
): LayoutedView {
  if (!relationships) return view
  const reverse = new Map(Object.entries(paths).map(([identity, path]) => [path, identity]))
  const relationshipOperations = new Map<string, 'ADDED' | 'MODIFIED' | 'REMOVED'>()
  for (const entry of diffEntries) {
    if (entry.kind === 'relationship' && !relationshipOperations.has(entry.identity)) {
      relationshipOperations.set(entry.identity, entry.operation)
    }
  }
  return {
    ...view,
    edges: view.edges.map(edge => {
      const relations = (edge as unknown as { relations?: string[] }).relations ?? []
      const triples = relations.flatMap(id => {
        const relationship = relationships.get(id)
        if (!relationship) return []
        const source = reverse.get(relationship.source)
        const target = reverse.get(relationship.target)
        const kind = relationship.kind
        return source && target && kind ? [`${source}|${kind}|${target}`] : []
      })
      const operation = triples
        .map(identity => relationshipOperations.get(identity))
        .find((value): value is 'ADDED' | 'MODIFIED' | 'REMOVED' => value !== undefined)
      if (triples.length === 0 && !operation) return edge
      return {
        ...edge,
        metadata: {
          ...((edge as unknown as { metadata?: Record<string, unknown> }).metadata ?? {}),
          xirangRelations: triples,
          ...(triples.length === 1 ? { xirangRelation: triples[0] } : {}),
          ...(operation ? { xirangOperation: operation } : {}),
        },
      }
    }),
  }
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
        sourceFingerprint: source.diffSourceFingerprint ?? source.sourceFingerprint,
        architecture: source.diffArchitecture ?? source.architecture,
        likec4Sources: source.diffLikec4Sources,
        likec4ElementPaths: source.diffLikec4ElementPaths,
      }
    : source

  const projectionKey = computeProjectionKey({
    ...request,
    expectedFingerprint: source.sourceFingerprint ?? manifestRaw.modelFingerprint,
    ...(manifestRaw.refreshRevision === undefined ? {} : { expectedRefreshRevision: manifestRaw.refreshRevision }),
  })
  const cached = context.cache.get(projectionKey)
  if (cached) return cached

  const likec4 = await context.loadSources(projectionSource.likec4Sources!, projectionSource.sourceFingerprint ?? manifestRaw.modelFingerprint)
  const authoredView = request.viewId === 'full-model'
    ? undefined
    : (request.model === 'semantic-model'
      ? manifestRaw.authoredViews
      : (source.authoredViews ?? {}))[request.viewId]
  const authoredSelection = authoredView?.selection
  const architecture = projectionSource.architecture
  const paths = projectionSource.likec4ElementPaths ?? {}
  const authoredBoundary = authoredSelection ? new Set(authoredSelection) : undefined
  const childrenByParent = new Map<string, string[]>()
  for (const element of architecture?.elements ?? []) {
    if (authoredBoundary && !authoredBoundary.has(element.declaration.identity)) continue
    const parent = element.declaration.parent
    if (parent === null) continue
    const siblings = childrenByParent.get(parent)
    if (siblings) siblings.push(element.declaration.identity)
    else childrenByParent.set(parent, [element.declaration.identity])
  }
  const children = (identity: string) => childrenByParent.get(identity) ?? []
  const includeExpressions: Array<{ ref: { model: string }; selector?: 'children' | 'expanded' | 'descendants' }> = []
  if (request.focus) {
    includeExpressions.push({ ref: { model: paths[request.focus] ?? request.focus } })
    includeExpressions.push({ ref: { model: paths[request.focus] ?? request.focus }, selector: 'children' })
    for (const expanded of request.expanded) {
      includeExpressions.push({ ref: { model: paths[expanded] ?? expanded }, selector: 'children' })
    }
  } else if (authoredView) {
    const visibleRoots = authoredView.virtualRoot
      ? authoredView.roots
      : authoredView.roots.length === 1
        ? children(authoredView.roots[0]!)
        : authoredView.roots
    for (const identity of visibleRoots) {
      includeExpressions.push({ ref: { model: paths[identity] ?? identity } })
    }
    for (const expanded of request.expanded) {
      includeExpressions.push({ ref: { model: paths[expanded] ?? expanded }, selector: 'children' })
    }
  } else {
    const roots = architecture?.elements
      .filter(element => element.declaration.parent === null)
      .map(element => element.declaration.identity) ?? []
    for (const root of roots) {
      const rootChildren = children(root)
      includeExpressions.push(...rootChildren.map(identity => ({ ref: { model: paths[identity] ?? identity } })))
    }
    for (const expanded of request.expanded) {
      includeExpressions.push({ ref: { model: paths[expanded] ?? expanded }, selector: 'children' })
    }
  }
  if (request.mode === 'diff-only' && source.diff && request.model !== 'semantic-model') {
    // Change-derived diff-only: diff-driven visible set (changed + ancestors + endpoints).
    const elementsByIdentity = new Map((architecture?.elements ?? []).map(element => [element.declaration.identity, element]))
    const boundary = new Set<string>()
    const collectBoundary = (identity: string) => {
      if (boundary.has(identity) || !elementsByIdentity.has(identity)) return
      boundary.add(identity)
      for (const child of children(identity)) collectBoundary(child)
    }
    if (request.focus) collectBoundary(request.focus)
    else if (authoredSelection) for (const identity of authoredSelection) boundary.add(identity)
    else for (const identity of elementsByIdentity.keys()) boundary.add(identity)
    const diffIncludes = diffDrivenIncludes(architecture, paths, source.diff.entries, boundary)
    if (diffIncludes.length > 0) {
      includeExpressions.length = 0
      includeExpressions.push(...diffIncludes)
    }
  }
  const adhocPredicates = includeExpressions.length > 0
    ? [{ include: includeExpressions }]
    : null
  const diagramId = request.viewId
  let usedLikec4 = likec4
  let usedPaths = paths
  let projectionView: LayoutedView | undefined
  if (adhocPredicates) {
    try {
      projectionView = await layoutProjectionView(
        likec4, adhocPredicates, context.projectId, request.viewId === 'full-model',
      )
    } catch (error) {
      // The before-after union can exceed Graphviz routing capacity on large Candidates;
      // retry the diff-driven visible set against the candidate-only target sources.
      // Removed ghosts are dropped in this deterministic fallback.
      if (request.model !== 'candidate' || request.mode !== 'diff-only') throw error
      const targetLikec4 = await context.loadSources(source.likec4Sources, source.sourceFingerprint ?? manifestRaw.modelFingerprint)
      const targetPaths = source.likec4ElementPaths ?? {}
      const targetBoundary = new Set((source.architecture?.elements ?? []).map(element => element.declaration.identity))
      const fallbackIncludes = diffDrivenIncludes(source.architecture, targetPaths, source.diff?.entries ?? [], targetBoundary)
      projectionView = fallbackIncludes.length > 0
        ? await layoutProjectionView(
          targetLikec4, [{ include: fallbackIncludes }], context.projectId, request.viewId === 'full-model',
        )
        : await targetLikec4.diagrams(context.projectId).then(diagrams => diagrams.find(view => view.id === diagramId))
      usedLikec4 = targetLikec4
      usedPaths = targetPaths
    }
  } else {
    projectionView = await likec4.diagrams(context.projectId).then(diagrams => diagrams.find(view => view.id === diagramId))
  }
  const enrichedProjectionView = projectionView
    ? attachRelationshipMetadata(projectionView, await buildRelationshipMap(usedLikec4), usedPaths, source.diff?.entries)
    : projectionView
  const view = enrichedProjectionView
    ? ({ ...enrichedProjectionView, id: diagramId as typeof enrichedProjectionView.id } as typeof enrichedProjectionView)
    : undefined
  if (!view) {
    throw new XirangContractError(404, `View ${request.viewId} not found in computed model`)
  }

  const response: ProjectionResponse = { projectionKey, view, diagnostics: [] }
  context.cache.set(projectionKey, source.sourceFingerprint ?? manifestRaw.modelFingerprint, response)
  return response
}

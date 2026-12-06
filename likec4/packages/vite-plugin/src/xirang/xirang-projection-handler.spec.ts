import { describe, expect, it, vi } from 'vitest'
import {
  assertFingerprintFresh,
  computeProjectionKey,
  handleProjection,
  parseProjectionRequest,
  type ProjectionRequest,
} from './xirang-projection-handler'
import { ProjectionCache } from './projection-cache'
import { XirangContractError } from './xirang-contract-handler'
import type { LayoutedView } from '@likec4/core/types'

const FINGERPRINT = 'abc123def456'

function makeManifest(fingerprint = FINGERPRINT) {
  return JSON.stringify({
    version: 5,
    modelFingerprint: fingerprint,
    model: { contracts: {}, likec4Sources: { 'model.c4': 'model {}' } },
    authoredViews: {},
    changes: {},
  })
}

function fakeView(id: string): LayoutedView {
  return { id, nodes: [], edges: [], bounds: { x: 0, y: 0, width: 100, height: 100 } } as unknown as LayoutedView
}

describe('parseProjectionRequest', () => {
  it('accepts a valid request body', () => {
    const result = parseProjectionRequest({
      viewId: 'full-model',
      model: 'semantic-model',
      mode: 'complete',
      focus: null,
      expanded: ['domain-a'],
      expectedFingerprint: FINGERPRINT,
    })
    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.request.viewId).toBe('full-model')
    expect(result.request.model).toBe('semantic-model')
    expect(result.request.mode).toBe('complete')
    expect(result.request.expanded).toEqual(['domain-a'])
  })

  it('accepts candidate and change model selections', () => {
    for (const model of ['candidate', 'change:next'] as const) {
      const result = parseProjectionRequest({ viewId: 'full-model', model, mode: 'complete', expectedFingerprint: FINGERPRINT })
      expect(result.ok, model).toBe(true)
      if (result.ok) expect(result.request.model).toBe(model)
    }
  })

  it('rejects a missing or invalid model', () => {
    for (const model of [undefined, 'bogus', 'change:']) {
      const result = parseProjectionRequest({ viewId: 'full-model', ...(model ? { model } : {}), mode: 'complete', expectedFingerprint: FINGERPRINT })
      expect(result.ok, String(model)).toBe(false)
      if (result.ok) return
      expect(result.message).toContain('model')
    }
  })

  it('rejects a non-object body', () => {
    for (const body of [null, 'string', 42, []]) {
      const result = parseProjectionRequest(body)
      expect(result.ok, String(body)).toBe(false)
      if (result.ok) return
      expect(result.statusCode).toBe(400)
    }
  })

  it('rejects an invalid mode', () => {
    const result = parseProjectionRequest({ viewId: 'full-model', model: 'semantic-model', mode: 'invalid', expectedFingerprint: FINGERPRINT })
    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.message).toContain('mode')
  })

  it('accepts a latest-snapshot request and still rejects a malformed supplied fingerprint', () => {
    const request = { viewId: 'full-model', model: 'semantic-model', mode: 'complete' }
    expect(parseProjectionRequest(request)).toMatchObject({ ok: true })
    expect(parseProjectionRequest({ ...request, expectedFingerprint: '' })).toMatchObject({ ok: false, statusCode: 400 })
  })
})

describe('computeProjectionKey', () => {
  const base = { viewId: 'full-model', model: 'semantic-model' as const, mode: 'complete' as const, focus: null, expanded: [], expectedFingerprint: FINGERPRINT }

  it('is deterministic for the same request', () => {
    expect(computeProjectionKey(base)).toBe(computeProjectionKey(base))
  })

  it('is insensitive to expanded order', () => {
    expect(computeProjectionKey({ ...base, expanded: ['a', 'b', 'c'] }))
      .toBe(computeProjectionKey({ ...base, expanded: ['c', 'b', 'a'] }))
  })

  it('differs for each dimension change', () => {
    const keys = new Set([
      computeProjectionKey(base),
      computeProjectionKey({ ...base, viewId: 'overview' }),
      computeProjectionKey({ ...base, mode: 'complete-with-diff' }),
      computeProjectionKey({ ...base, focus: 'domain-a' }),
      computeProjectionKey({ ...base, expanded: ['domain-a'] }),
      computeProjectionKey({ ...base, expectedFingerprint: 'other-fingerprint' }),
    ])
    expect(keys.size).toBe(6)
  })
})

describe('assertFingerprintFresh', () => {
  it('passes when fingerprints match', () => {
    const manifest = JSON.parse(makeManifest()) as { version: 5; modelFingerprint: string; model: {}; authoredViews: {}; changes: {} }
    expect(() => assertFingerprintFresh(
      { viewId: 'full-model', model: 'semantic-model', mode: 'complete', focus: null, expanded: [], expectedFingerprint: FINGERPRINT },
      manifest,
    )).not.toThrow()
  })

  it('throws XirangContractError(409) on mismatch with structured diagnostic', () => {
    const manifest = JSON.parse(makeManifest('new-fp')) as { version: 5; modelFingerprint: string; model: {}; authoredViews: {}; changes: {} }
    let caught: unknown
    try {
      assertFingerprintFresh(
        { viewId: 'full-model', model: 'semantic-model', mode: 'complete', focus: null, expanded: [], expectedFingerprint: 'old-fp' },
        manifest,
      )
    } catch (err) {
      caught = err
    }
    expect(caught).toBeInstanceOf(XirangContractError)
    const error = caught as XirangContractError
    expect(error.statusCode).toBe(409)
    const body = JSON.parse(error.message) as { error: string; currentFingerprint: string }
    expect(body.error).toBe('stale')
    expect(body.currentFingerprint).toBe('new-fp')
  })
})

describe('handleProjection', () => {
  const validRequest = {
    viewId: 'full-model',
    model: 'semantic-model' as const,
    mode: 'complete' as const,
    focus: null,
    expanded: [],
    expectedFingerprint: FINGERPRINT,
  }

  function makeContext(overrides: { views?: { diagrams: () => Promise<LayoutedView[]> } } = {}) {
    return {
      readManifest: async () => makeManifest(),
      loadSources: async () => overrides.views ?? { diagrams: async (_projectId?: string) => [fakeView('full-model')] },
      cache: new ProjectionCache<ReturnType<typeof handleProjection> extends Promise<infer T> ? T : never>(50),
      projectId: 'xirang',
    }
  }

  it('returns a projection with a stable key and the layouted view', async () => {
    const result = await handleProjection(validRequest, makeContext())
    expect(result.projectionKey).toBeTruthy()
    expect(result.view.id).toBe('full-model')
    expect(result.diagnostics).toEqual([])
  })

  it('rejects a stale fingerprint without calling the views service', async () => {
    const diagrams = vi.fn<() => Promise<LayoutedView[]>>()
    const ctx = makeContext({ views: { diagrams } })
    ctx.readManifest = async () => makeManifest('current-fp')

    await expect(handleProjection(
      { ...validRequest, expectedFingerprint: 'old-fp' },
      ctx,
    )).rejects.toBeInstanceOf(XirangContractError)
    expect(diagrams).not.toHaveBeenCalled()
  })

  it('rejects and invalidates the previous projection revision even with the same Formal fingerprint', async () => {
    const diagrams = vi.fn(async () => [fakeView('full-model')])
    const ctx = makeContext({ views: { diagrams } })
    let refreshRevision = 1
    ctx.readManifest = async () => JSON.stringify({ ...JSON.parse(makeManifest()), refreshRevision })

    const first = await handleProjection({ ...validRequest, expectedRefreshRevision: 1 }, ctx)
    refreshRevision = 2
    await expect(handleProjection({ ...validRequest, expectedRefreshRevision: 1 }, ctx))
      .rejects.toMatchObject({ statusCode: 409 })
    expect(diagrams).toHaveBeenCalledTimes(1)

    const next = await handleProjection({ ...validRequest, expectedRefreshRevision: 2 }, ctx)
    expect(next.projectionKey).not.toBe(first.projectionKey)
    expect(diagrams).toHaveBeenCalledTimes(2)
  })

  it.each(['candidate', 'change:next'] as const)('never renders another source for unavailable %s', async model => {
    const diagnostics = [{ message: 'Cannot publish the selected model' }]
    const unavailable = { diagnostics }
    const loadSources = vi.fn(async () => ({ diagrams: async () => [fakeView('full-model')] }))
    const ctx = { ...makeContext(), loadSources, readManifest: async () => JSON.stringify({
      ...JSON.parse(makeManifest()), candidate: unavailable, changes: { next: unavailable },
    }) }
    for (const mode of ['complete', 'complete-with-diff', 'diff-only'] as const) {
      await expect(handleProjection({ ...validRequest, model, mode }, ctx)).rejects.toMatchObject({
        statusCode: 422, message: diagnostics[0]!.message,
      })
    }
    expect(loadSources).not.toHaveBeenCalled()
  })

  it('loads a Change target through its root-lowered LikeC4 sources', async () => {
    const diagrams = vi.fn(async () => [fakeView('full-model')])
    const loadSources = vi.fn(async () => ({ diagrams }))
    const request = { ...validRequest, model: 'change:next' as const }
    const result = await handleProjection(request, {
      readManifest: async () => JSON.stringify({
        version: 5,
        modelFingerprint: FINGERPRINT,
        model: { contracts: {} },
        authoredViews: {},
        changes: { next: { likec4Sources: { 'model.c4': 'model {}' } } },
      }),
      loadSources,
      cache: new ProjectionCache(50),
      projectId: 'xirang',
    })

    expect(result.view.id).toBe('full-model')
    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'model {}' }, expect.any(String))
    expect(diagrams).toHaveBeenCalledWith('xirang')
  })

  it('loads the target source for complete and complete-with-diff and the union for diff-only', async () => {
    const diagrams = vi.fn(async () => [fakeView('full-model')])
    const loadSources = vi.fn(async () => ({ diagrams }))
    await handleProjection({ ...validRequest, model: 'change:next', mode: 'complete-with-diff' }, {
      readManifest: async () => JSON.stringify({
        version: 5,
        modelFingerprint: FINGERPRINT,
        model: { contracts: {} },
        authoredViews: {},
        changes: {
          next: {
            sourceFingerprint: 'change-fingerprint',
            diffSourceFingerprint: 'union-fingerprint',
            likec4Sources: { 'model.c4': 'after' },
            diffLikec4Sources: { 'model.c4': 'union' },
          },
        },
      }),
      loadSources,
      cache: new ProjectionCache(50),
      projectId: 'xirang',
    })

    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'after' }, 'change-fingerprint')
  })

  it('loads the before-after union source for diff-only Change mode', async () => {
    const diagrams = vi.fn(async () => [fakeView('full-model')])
    const loadSources = vi.fn(async () => ({ diagrams }))
    await handleProjection({ ...validRequest, model: 'change:next', mode: 'diff-only' }, {
      readManifest: async () => JSON.stringify({
        version: 5,
        modelFingerprint: FINGERPRINT,
        model: { contracts: {} },
        authoredViews: {},
        changes: {
          next: {
            sourceFingerprint: 'change-fingerprint',
            diffSourceFingerprint: 'union-fingerprint',
            likec4Sources: { 'model.c4': 'after' },
            diffLikec4Sources: { 'model.c4': 'union' },
          },
        },
      }),
      loadSources,
      cache: new ProjectionCache(50),
      projectId: 'xirang',
    })

    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'union' }, 'union-fingerprint')
  })

  it('selects mode-specific Change sources and diff-only identities', async () => {
    const adhocView = vi.fn(async (_predicates: any[], _projectId?: string) => fakeView('next'))
    const loadSources = vi.fn(async (_sources: Record<string, string>, _fingerprint: string) => ({
      diagrams: async () => [],
      viewsService: { adhocView },
    }))
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: { contracts: {} },
      authoredViews: {},
      changes: {
        next: {
          sourceFingerprint: 'after-fingerprint',
          diffSourceFingerprint: 'union-fingerprint',
          architecture: { elements: [
            { declaration: { identity: 'root', parent: null } },
            { declaration: { identity: 'added', parent: 'root' } },
            { declaration: { identity: 'removed', parent: 'root' } },
          ] },
          diffArchitecture: { elements: [
            { declaration: { identity: 'root', parent: null } },
            { declaration: { identity: 'added', parent: 'root' } },
            { declaration: { identity: 'removed', parent: 'root' } },
          ] },
          diff: { entries: [{ kind: 'element-declaration', identity: 'removed' }] },
          likec4Sources: { 'model.c4': 'after' },
          likec4ElementPaths: { root: 'root', added: 'root.added', removed: 'root.removed' },
          diffLikec4Sources: { 'model.c4': 'union' },
          diffLikec4ElementPaths: { root: 'root', added: 'root.added', removed: 'root.removed' },
        },
      },
    }
    const make = (mode: ProjectionRequest['mode']) => handleProjection({ ...validRequest, model: 'change:next', mode }, {
      readManifest: async () => JSON.stringify(manifest),
      loadSources,
      cache: new ProjectionCache(50),
      projectId: 'xirang',
    })

    await make('complete')
    await make('complete-with-diff')
    await make('diff-only')

    expect(loadSources.mock.calls.map(call => call[0])).toEqual([
      { 'model.c4': 'after' },
      { 'model.c4': 'after' },
      { 'model.c4': 'union' },
    ])
    const diffOnlyPredicates = adhocView.mock.calls[2]?.[0] as Array<{ include?: Array<{ ref: { model: string } }> }>
    expect(diffOnlyPredicates[0]?.include?.map(item => item.ref.model)).toContain('root.removed')
    expect(diffOnlyPredicates[0]?.include?.map(item => item.ref.model)).not.toContain('root.added')
  })

  it('uses the same root projection for Model and equivalent Authored selections', async () => {
    const adhocView = vi.fn(async (_predicates: any[], _projectId?: string) => fakeView('adhoc'))
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: {
        sourceFingerprint: FINGERPRINT,
        architecture: { elements: [
          { declaration: { identity: 'root', parent: null } },
          { declaration: { identity: 'a', parent: 'root' } },
          { declaration: { identity: 'b', parent: 'root' } },
        ] },
        likec4Sources: { 'model.c4': 'model {}' },
        likec4ElementPaths: { root: 'root', a: 'root.a', b: 'root.b' },
      },
      authoredViews: {
        equivalent: { title: 'Equivalent', selection: ['root', 'a', 'b'], roots: ['root'], virtualRoot: false },
      },
      changes: {},
    }
    const context = {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async () => ({ diagrams: async () => [], viewsService: { adhocView } }),
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    }

    await handleProjection(validRequest, context)
    await handleProjection({ ...validRequest, viewId: 'equivalent' }, context)

    expect(adhocView.mock.calls[0]?.[0]).toEqual(adhocView.mock.calls[1]?.[0])
  })

  it('carries every relation from an aggregated official edge as stable Xirang triples', async () => {
    const view = {
      ...fakeView('full-model'),
      edges: [{ id: 'edge', source: 'root_a', target: 'root_b', relations: ['rel-1', 'rel-2'] }],
    } as unknown as LayoutedView
    const context = makeContext()
    context.readManifest = async () => JSON.stringify({
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: {
        sourceFingerprint: FINGERPRINT,
        contracts: {},
        likec4Sources: { 'model.c4': 'model {}' },
        likec4ElementPaths: { 'root.a': 'root_a', 'root.b': 'root_b' },
      },
      authoredViews: {},
      changes: {},
    })
    const result = await handleProjection(validRequest, {
      ...context,
      loadSources: async () => ({
        diagrams: async () => [view],
        parsedModel: async () => ({
          relationships: () => [
            { id: 'rel-1', source: 'root_a', target: 'root_b', title: 'invokes', kind: 'calls' },
            { id: 'rel-2', source: 'root_a', target: 'root_b', title: 'observes', kind: 'reads' },
          ],
        }),
      }),
    })

    expect((result.view.edges[0] as unknown as { metadata: { xirangRelations: string[] } }).metadata.xirangRelations)
      .toEqual(['root.a|invokes|root.b', 'root.a|observes|root.b'])
  })

  it('returns a cached response without re-calling the views service on repeat', async () => {
    const diagrams = vi.fn<() => Promise<LayoutedView[]>>().mockResolvedValue([fakeView('full-model')])
    const ctx = makeContext({ views: { diagrams } })

    await handleProjection(validRequest, ctx)
    await handleProjection(validRequest, ctx)

    expect(diagrams).toHaveBeenCalledTimes(1)
  })

  it('throws 404 when the requested view is not in the computed model', async () => {
    const ctx = makeContext({ views: { diagrams: async () => [fakeView('full-model')] } })
    await expect(handleProjection(
      { ...validRequest, viewId: 'nonexistent' },
      ctx,
    )).rejects.toMatchObject({ statusCode: 404 })
  })


})

describe('handleProjection Candidate sources', () => {
  const baseRequest = {
    viewId: 'full-model' as const,
    model: 'candidate' as const,
    mode: 'complete' as const,
    focus: null,
    expanded: [],
    expectedFingerprint: FINGERPRINT,
  }

  const architecture = {
    elements: [
      { declaration: { identity: 'root', parent: null } },
      { declaration: { identity: 'a', parent: 'root' } },
      { declaration: { identity: 'a.child', parent: 'a' } },
      { declaration: { identity: 'b', parent: 'root' } },
      { declaration: { identity: 'c', parent: 'root' } },
    ],
  }
  const paths = { root: 'root', a: 'root.a', 'a.child': 'root.a.child', b: 'root.b', c: 'root.c' }

  function makeCandidateContext(diff?: { entries: unknown[] }) {
    const adhocView = vi.fn(async (_predicates: unknown[], _projectId?: string) => fakeView('full-model'))
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: { contracts: {} },
      authoredViews: {},
      changes: {},
      candidate: {
        sourceFingerprint: 'candidate-fp',
        diffSourceFingerprint: 'union-fp',
        architecture,
        diffArchitecture: { elements: architecture.elements },
        likec4Sources: { 'model.c4': 'target' },
        likec4ElementPaths: paths,
        diffLikec4Sources: { 'model.c4': 'union' },
        diffLikec4ElementPaths: paths,
        ...(diff ? { diff } : {}),
      },
    }
    return {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async () => ({ diagrams: async () => [], viewsService: { adhocView } }),
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
      adhocView,
    }
  }

  const includeRefs = (adhocView: ReturnType<typeof vi.fn>) => {
    const predicates = adhocView.mock.calls[0]?.[0] as Array<{ include?: Array<{ ref: { model: string }; selector?: string }> }>
    return (predicates[0]?.include ?? []).map(item => `${item.ref.model}${item.selector ? `:${item.selector}` : ''}`)
  }

  it('routes model=candidate to manifest.candidate target sources in complete mode', async () => {
    const loadSources = vi.fn(async () => ({ diagrams: async () => [], viewsService: { adhocView: vi.fn(async () => fakeView('full-model')) } }))
    const context = makeCandidateContext()
    context.loadSources = loadSources
    await handleProjection(baseRequest, context)
    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'target' }, 'candidate-fp')
  })

  it('routes model=candidate to the candidate source, never to a change named candidate', async () => {
    const adhocView = vi.fn(async () => fakeView('full-model'))
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: { contracts: {} },
      authoredViews: {},
      changes: {
        candidate: {
          sourceFingerprint: 'decoy-fp',
          architecture: { elements: [{ declaration: { identity: 'decoy', parent: null } }] },
          likec4Sources: { 'model.c4': 'decoy' },
          likec4ElementPaths: { decoy: 'decoy' },
        },
      },
      candidate: {
        sourceFingerprint: 'real-fp',
        architecture: { elements: [
          { declaration: { identity: 'root', parent: null } },
          { declaration: { identity: 'real', parent: 'root' } },
        ] },
        likec4Sources: { 'model.c4': 'real' },
        likec4ElementPaths: { root: 'root', real: 'root.real' },
      },
    }
    const loadSources = vi.fn(async () => ({ diagrams: async () => [], viewsService: { adhocView } }))
    await handleProjection(baseRequest, {
      readManifest: async () => JSON.stringify(manifest),
      loadSources,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    })
    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'real' }, 'real-fp')
    expect(includeRefs(adhocView)).toEqual(['root.real'])
  })

  it('resolves an authored view boundary from the change source, not the formal manifest', async () => {
    const adhocView = vi.fn(async () => fakeView('adhoc'))
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: { contracts: {} },
      authoredViews: {
        scoped: { title: 'Formal Scoped', selection: ['root', 'formal-only'], roots: ['root'], virtualRoot: false },
      },
      changes: {
        next: {
          sourceFingerprint: 'after-fingerprint',
          architecture: { elements: [
            { declaration: { identity: 'root', parent: null } },
            { declaration: { identity: 'target-only', parent: 'root' } },
          ] },
          likec4Sources: { 'model.c4': 'after' },
          likec4ElementPaths: { root: 'root', 'target-only': 'root.target_only' },
          authoredViews: {
            scoped: { title: 'Target Scoped', selection: ['root', 'target-only'], roots: ['root'], virtualRoot: false },
          },
        },
      },
    }
    await handleProjection(
      { viewId: 'scoped', model: 'change:next', mode: 'complete', focus: null, expanded: [], expectedFingerprint: FINGERPRINT },
      {
        readManifest: async () => JSON.stringify(manifest),
        loadSources: async () => ({ diagrams: async () => [], viewsService: { adhocView } }),
        cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
        projectId: 'xirang',
      },
    )
    // The include set comes from the change target's own resolution: root children in scope.
    expect(includeRefs(adhocView)).toEqual(['root.target_only'])
  })

  it('projects the Candidate root children as the collapsed baseline', async () => {
    const context = makeCandidateContext()
    await handleProjection(baseRequest, context)
    expect(includeRefs(context.adhocView)).toEqual(['root.a', 'root.b', 'root.c'])
  })

  it('keeps candidate-only target sources in complete-with-diff mode', async () => {
    const loadSources = vi.fn(async () => ({ diagrams: async () => [], viewsService: { adhocView: vi.fn(async () => fakeView('full-model')) } }))
    const context = makeCandidateContext({
      entries: [{ kind: 'element-declaration', identity: 'a.child' }],
    })
    context.loadSources = loadSources
    await handleProjection({ ...baseRequest, mode: 'complete-with-diff' }, context)
    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'target' }, 'candidate-fp')
  })

  it('expands the Candidate baseline through expanded children selectors', async () => {
    const context = makeCandidateContext()
    await handleProjection({ ...baseRequest, expanded: ['a'] }, context)
    expect(includeRefs(context.adhocView)).toEqual(['root.a', 'root.b', 'root.c', 'root.a:children'])
  })

  it('focuses a Candidate element to its children context', async () => {
    const context = makeCandidateContext()
    await handleProjection({ ...baseRequest, focus: 'a' }, context)
    expect(includeRefs(context.adhocView)).toEqual(['root.a', 'root.a:children'])
  })

  it('uses the union sources and diff-driven includes for Candidate diff-only', async () => {
    const adhocView = vi.fn(async () => fakeView('full-model'))
    const loadSources = vi.fn(async () => ({ diagrams: async () => [], viewsService: { adhocView } }))
    const context = makeCandidateContext({
      entries: [
        { kind: 'element-declaration', identity: 'a.child' },
        { kind: 'relationship', identity: 'a|invokes|b' },
      ],
    })
    context.loadSources = loadSources
    await handleProjection({ ...baseRequest, mode: 'diff-only' }, context)

    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'union' }, 'union-fp')
    // Changed elements, their ancestors and changed relationship endpoints.
    expect(new Set(includeRefs(adhocView))).toEqual(new Set(['root', 'root.a', 'root.a.child', 'root.b']))
  })

  it('keeps contract-only Candidate hosts with their ancestors in diff-only', async () => {
    const context = makeCandidateContext({
      entries: [
        { kind: 'requirement', identity: 'a.child#Some Requirement' },
      ],
    })
    await handleProjection({ ...baseRequest, mode: 'diff-only' }, context)
    expect(new Set(includeRefs(context.adhocView))).toEqual(new Set(['root', 'root.a', 'root.a.child']))
  })

  it('scopes the Candidate diff-only visible set to the focused subtree', async () => {
    const context = makeCandidateContext({
      entries: [
        { kind: 'element-declaration', identity: 'a.child' },
        { kind: 'element-declaration', identity: 'c' },
      ],
    })
    await handleProjection({ ...baseRequest, mode: 'diff-only', focus: 'a' }, context)
    expect(new Set(includeRefs(context.adhocView))).toEqual(new Set(['root.a', 'root.a.child']))
  })

  it('falls back to the model view when the Candidate diff-only diff is empty', async () => {
    const context = makeCandidateContext({ entries: [] })
    await handleProjection({ ...baseRequest, mode: 'diff-only' }, context)
    // No diff-driven includes: the ordinary baseline (root children) is projected.
    expect(includeRefs(context.adhocView)).toEqual(['root.a', 'root.b', 'root.c'])
  })

  it('loads the before-after union sources for Candidate removed ghosts in diff-only', async () => {
    const adhocView = vi.fn(async (_predicates: unknown[], _projectId?: string) => fakeView('full-model'))
    const loadSources = vi.fn(async () => ({ diagrams: async () => [], viewsService: { adhocView } }))
    const context = {
      readManifest: async () => JSON.stringify({
        version: 5,
        modelFingerprint: FINGERPRINT,
        model: { contracts: {} },
        authoredViews: {},
        changes: {},
        candidate: {
          sourceFingerprint: 'candidate-fp',
          diffSourceFingerprint: 'union-fp',
          architecture,
          diffArchitecture: { elements: [
            { declaration: { identity: 'root', parent: null } },
            { declaration: { identity: 'removed', parent: 'root' } },
            ...architecture.elements,
          ] },
          likec4Sources: { 'model.c4': 'target' },
          likec4ElementPaths: paths,
          diffLikec4Sources: { 'model.c4': 'union' },
          diffLikec4ElementPaths: { ...paths, removed: 'root.removed' },
          diff: { entries: [{ kind: 'element-declaration', identity: 'removed' }] },
        },
      }),
      loadSources,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    }
    await handleProjection({ ...baseRequest, mode: 'diff-only' }, context)

    expect(loadSources).toHaveBeenCalledWith({ 'model.c4': 'union' }, 'union-fp')
    const predicates = adhocView.mock.calls[0]?.[0] as Array<{ include?: Array<{ ref: { model: string } }> }>
    const include = (predicates[0]?.include ?? []).map(item => item.ref.model)
    // The REMOVED ghost participates through the diff-driven visible set on the union architecture.
    expect(include).toContain('root.removed')
    expect(new Set(include)).toEqual(new Set(['root', 'root.removed']))
  })

  it('falls back to candidate-only target sources when the union layout fails', async () => {
    const unionAdhocView = vi.fn(async (_predicates: unknown[], _projectId?: string) => {
      throw new Error('Error during layout: adhoc')
    })
    const targetAdhocView = vi.fn(async (_predicates: unknown[], _projectId?: string) => fakeView('full-model'))
    const loadSources = vi.fn()
      .mockResolvedValueOnce({ diagrams: async () => [], viewsService: { adhocView: unionAdhocView } })
      .mockResolvedValueOnce({ diagrams: async () => [], viewsService: { adhocView: targetAdhocView } })
    const context = {
      readManifest: async () => JSON.stringify({
        version: 5,
        modelFingerprint: FINGERPRINT,
        model: { contracts: {} },
        authoredViews: {},
        changes: {},
        candidate: {
          sourceFingerprint: 'candidate-fp',
          diffSourceFingerprint: 'union-fp',
          architecture,
          diffArchitecture: { elements: [
            { declaration: { identity: 'root', parent: null } },
            ...architecture.elements,
          ] },
          likec4Sources: { 'model.c4': 'target' },
          likec4ElementPaths: paths,
          diffLikec4Sources: { 'model.c4': 'union' },
          diffLikec4ElementPaths: { ...paths },
          diff: { entries: [{ kind: 'element-declaration', identity: 'a.child' }] },
        },
      }),
      loadSources,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    }
    const result = await handleProjection({ ...baseRequest, mode: 'diff-only' }, context)

    expect(result.view.id).toBe('full-model')
    expect(loadSources).toHaveBeenCalledTimes(2)
    expect(unionAdhocView).toHaveBeenCalledTimes(1)
    expect(targetAdhocView).toHaveBeenCalledTimes(1)
    const predicates = targetAdhocView.mock.calls[0]?.[0] as Array<{ include?: Array<{ ref: { model: string } }> }>
    const include = (predicates[0]?.include ?? []).map(item => item.ref.model)
    expect(new Set(include)).toEqual(new Set(['root', 'root.a', 'root.a.child']))
  })

  it('throws 404 when model=candidate is requested without an active Candidate', async () => {
    const context = makeCandidateContext()
    context.readManifest = async () => JSON.stringify({
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: { contracts: {} },
      authoredViews: {},
      changes: {},
    })
    await expect(handleProjection(baseRequest, context)).rejects.toMatchObject({ statusCode: 404 })
  })
})

describe('official LikeC4 pipeline integration', () => {
  it('lays out Model and equivalent Authored roots identically', { timeout: 120_000 }, async () => {
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'specification.c4': 'specification {\n  element project\n  element capability\n}\n',
      'model.c4': [
        'model {',
        "  root = project 'Root' 'Root' {",
        "    a = capability 'A' 'A'",
        "    group = capability 'Group' 'Group' {",
        "      child = capability 'Child' 'Child'",
        '    }',
        '  }',
        '}',
        '',
      ].join('\n'),
      'relations.c4': 'model {}\n',
      'views.c4': 'views {\n  view model { include * }\n  view equivalent { include * }\n}\n',
    }
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: {
        sourceFingerprint: FINGERPRINT,
        architecture: { elements: [
          { declaration: { identity: 'root', parent: null } },
          { declaration: { identity: 'a', parent: 'root' } },
          { declaration: { identity: 'group', parent: 'root' } },
          { declaration: { identity: 'child', parent: 'group' } },
        ] },
        likec4Sources: sources,
        likec4ElementPaths: { root: 'root', a: 'root.a', group: 'root.group', child: 'root.group.child' },
      },
      authoredViews: {
        equivalent: { title: 'Equivalent', selection: ['root', 'a', 'group', 'child'], roots: ['root'], virtualRoot: false },
      },
      changes: {},
    }
    const makeContext = () => ({
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async (input: Record<string, string>) => (await import('@likec4/language-services/node')).fromSources(input),
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    })
    const request = { viewId: 'full-model' as const, model: 'semantic-model' as const, mode: 'complete' as const, focus: null, expanded: [], expectedFingerprint: FINGERPRINT }
    const [model, authored] = await Promise.all([
      handleProjection(request, makeContext()),
      handleProjection({ ...request, viewId: 'equivalent' }, makeContext()),
    ])

    expect(authored.view.nodes).toEqual(model.view.nodes)
  })

  it('diagrams() returns a layouted view with Graphviz geometry', { timeout: 120_000 }, async () => {
    const { fromSources } = await import('@likec4/language-services/node')
    const likec4 = await fromSources({
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'specification.c4': 'specification {\n  element project\n  element capability\n}\n',
      'model.c4': [
        "model {",
        "  a = project 'Alpha' 'Alpha project' {",
        "    metadata { elementId 'alpha' }",
        "  }",
        "  b = capability 'Beta' 'Beta capability' {",
        "    metadata { elementId 'beta' }",
        "  }",
        "}",
        "",
      ].join('\n'),
      'relations.c4': 'model {}\n',
      'views.c4': 'views {\n  view model {\n    include *\n  }\n}\n',
    })

    const diagrams = await likec4.diagrams()

    const modelView = diagrams.find(v => v.id === 'model')
    expect(modelView).toBeDefined()
    // Every node must have layout geometry from Graphviz.
    for (const node of modelView!.nodes) {
      expect(node.x, `${node.id} must have x`).toBeTypeOf('number')
      expect(node.y, `${node.id} must have y`).toBeTypeOf('number')
      expect(node.width, `${node.id} must have width`).toBeGreaterThan(0)
      expect(node.height, `${node.id} must have height`).toBeGreaterThan(0)
    }
    // The handler calls diagrams() on the same base; geometry cannot come from a custom renderer.
    expect(modelView!.nodes.some(n => n.x !== 0 || n.y !== 0)).toBe(true)
    await likec4.dispose()
  })

  it('keeps the Authored boundary on focus, expansion, singleton views and failed Candidate union layout', async () => {
    const { fromSources } = await import('@likec4/language-services/node')
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'model.c4': `specification { element part }
        model {
          root = part 'Root' {
            group = part 'Group' {
              keep = part 'Keep'
              excluded = part 'Excluded'
            }
            peer = part 'Peer'
          }
        }
        views { view sole { include * } }`,
    }
    const authoredViews = {
      scoped: { title: 'Scoped', selection: ['root', 'group', 'keep', 'peer'], roots: ['root'], virtualRoot: false },
      sole: { title: 'One', selection: ['root'], roots: ['root'], virtualRoot: false },
      'sole.item': { title: 'Same one', selection: ['root'], roots: ['root'], virtualRoot: false },
    }
    const architecture = { elements: Object.entries({ root: null, group: 'root', keep: 'group', excluded: 'group', peer: 'root' })
      .map(([identity, parent]) => ({ declaration: { identity, parent } })) }
    const likec4ElementPaths = { root: 'root', group: 'root.group', keep: 'root.group.keep', excluded: 'root.group.excluded', peer: 'root.peer' }
    const base = { architecture, authoredViews, likec4ElementPaths, likec4Sources: sources }
    const derived = { ...base, diffSourceFingerprint: 'union', diffLikec4Sources: sources, diffArchitecture: architecture,
      diffLikec4ElementPaths: likec4ElementPaths,
      diff: { entries: [{ kind: 'element-declaration', identity: 'excluded', operation: 'MODIFIED' }] } }
    const manifest = {
      version: 5, modelFingerprint: FINGERPRINT, model: base, authoredViews, candidate: derived, changes: { demo: derived },
    }
    const likec4 = await fromSources(sources, { throwIfInvalid: true })
    const failure = new Error('Union layout failed')
    const context = {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async () => likec4,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100),
      projectId: 'xirang',
    }
    const request = { viewId: 'scoped', focus: null, expanded: [] }
    const titles = async (result: ReturnType<typeof handleProjection>) => (await result).view.nodes.map(node => node.title).sort()
    try {
      for (const model of ['semantic-model', 'candidate', 'change:demo'] as const) {
        const modes = model === 'semantic-model' ? ['complete'] as const : ['complete', 'complete-with-diff', 'diff-only'] as const
        for (const mode of modes) {
          expect(await titles(handleProjection({ ...request, model, mode, focus: 'group' }, context))).toEqual(['Group', 'Keep'])
          expect(await titles(handleProjection({ ...request, model, mode, expanded: ['group'] }, context))).toEqual(['Group', 'Keep', 'Peer'])
        }
        for (const viewId of ['sole', 'sole.item']) {
          expect(await titles(handleProjection({ ...request, model, viewId, mode: 'complete' }, context))).toEqual(['Root'])
        }
      }
      derived.diff.entries.push(...['keep', 'peer'].map(identity => ({ kind: 'element-declaration', identity, operation: 'MODIFIED' })))
      const retry = {
        ...context,
        cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100),
        loadSources: async (_sources: Record<string, string>, fingerprint: string) => fingerprint === 'union'
          ? { diagrams: async () => [], viewsService: { adhocView: async () => { throw failure } } }
          : likec4,
      }
      const difference = { ...request, model: 'candidate', mode: 'diff-only' } as const
      expect(await titles(handleProjection(difference, retry))).toEqual(['Group', 'Keep', 'Peer', 'Root'])
      expect(await titles(handleProjection({ ...difference, focus: 'group' }, retry))).toEqual(['Group', 'Keep'])
      await expect(handleProjection({ ...difference, model: 'change:demo' }, retry)).rejects.toBe(failure)
    } finally {
      await likec4.dispose()
    }
  })

  it('keeps selected endpoints and their relationship without adding omitted ancestors in any Authored projection', async () => {
    const { fromSources } = await import('@likec4/language-services/node')
    const { readViewExport } = await import('./view-export')
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'model.c4': `specification { element part }
        model {
          root = part 'Root' {
            group = part 'Excluded container' {
              keep = part 'Keep'
              excluded = part 'Another excluded element'
            }
            peer = part 'Peer'
          }
          root.group.keep -> root.peer 'relates'
        }`,
    }
    const likec4ElementPaths = { root: 'root', group: 'root.group', keep: 'root.group.keep', excluded: 'root.group.excluded', peer: 'root.peer' }
    const architecture = { elements: Object.entries({ root: null, group: 'root', keep: 'group', excluded: 'group', peer: 'root' })
      .map(([identity, parent]) => ({ declaration: { identity, parent } })) }
    const authoredViews = { leaves: { title: 'Leaves', selection: ['keep', 'peer'], roots: ['keep', 'peer'], virtualRoot: true } }
    const base = { architecture, authoredViews, likec4ElementPaths, likec4Sources: sources }
    const derived = { ...base, diffSourceFingerprint: 'union', diffLikec4Sources: sources, diffArchitecture: architecture,
      diffLikec4ElementPaths: likec4ElementPaths,
      diff: { entries: [{ kind: 'section', identity: 'excluded#Rule', operation: 'MODIFIED' as const }] } }
    const manifest = { version: 5 as const, modelFingerprint: FINGERPRINT, model: base, authoredViews,
      candidate: derived, changes: { demo: derived } }
    const likec4 = await fromSources(sources, { throwIfInvalid: true })
    const context = {
      readManifest: async () => JSON.stringify(manifest), loadSources: async () => likec4,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100), projectId: 'xirang',
    }
    const request = { viewId: 'leaves', focus: null, expanded: [] } as const
    try {
      for (const model of ['semantic-model', 'candidate', 'change:demo'] as const) {
        for (const mode of (model === 'semantic-model' ? ['complete'] as const : ['complete', 'complete-with-diff', 'diff-only'] as const)) {
          const result = await handleProjection({ ...request, model, mode, expanded: [] }, context)
          expect(result.view.nodes.map(node => node.title).sort()).toEqual(['Keep', 'Peer'])
          expect(result.view.edges).toHaveLength(mode === 'diff-only' ? 0 : 1)
          expect(result.viewHasChanges).toBe(model === 'semantic-model' ? undefined : false)
        }
      }
      derived.diff.entries.push(...['keep', 'peer'].map(id => ({ kind: 'section', identity: `${id}#Rule`, operation: 'MODIFIED' as const })))
      const retry = {
        ...context, cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100),
        loadSources: async (_sources: Record<string, string>, fingerprint: string) => fingerprint === 'union'
          ? { diagrams: async () => [], viewsService: { adhocView: async () => { throw new Error('Union rejected') } } }
          : likec4,
      }
      const result = await handleProjection({ ...request, model: 'candidate', mode: 'diff-only', expanded: [] }, retry)
      expect(result.view.nodes.map(node => node.title).sort()).toEqual(['Keep', 'Peer'])
      expect(result.view.edges).toHaveLength(0)
      expect(result.viewHasChanges).toBe(true)
      const tree = await readViewExport(manifest, new URLSearchParams({ project: 'xirang', view: 'leaves', format: 'tree' }), async () => likec4)
      expect(JSON.stringify(tree)).toContain('Keep')
      expect(JSON.stringify(tree)).toContain('Peer')
      expect(JSON.stringify(tree)).not.toContain('Excluded container')
    } finally {
      await likec4.dispose()
    }
  })

  it.each(['ADDED', 'REMOVED'] as const)('renders a sole %s Authored relationship with mapped endpoints, not an unchanged reverse edge', async operation => {
    const unchanged = `root.peer -[invokes]-> root.group 'invokes'
      root.group -[invokes]-> root.peer 'invokes'`
    const { fromSources } = await import('@likec4/language-services/node')
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'model.c4': `specification {
          element part
          relationship invokes
        }
        model { root = part 'Root' {
          group = part 'Group' { hidden = part 'Hidden' }
          peer = part 'Peer'
          other = part 'Unchanged'
        } }`,
      'relations.c4': `model {
        root.group.hidden -[invokes]-> root.peer 'invokes'
        ${unchanged}
      }`,
    }
    const target = operation === 'REMOVED' ? { ...sources, 'relations.c4': `model { ${unchanged} }` } : sources
    const likec4ElementPaths = { root: 'root', group: 'root.group', hidden: 'root.group.hidden', peer: 'root.peer', other: 'root.other' }
    const architecture = { elements: Object.entries({ root: null, group: 'root', hidden: 'group', peer: 'root', other: 'root' })
      .map(([identity, parent]) => ({ declaration: { identity, parent } })) }
    const authoredViews = { scoped: { title: 'Scoped', selection: ['group', 'peer', 'other'], roots: ['group', 'peer', 'other'], virtualRoot: true } }
    const base = { architecture, authoredViews, likec4ElementPaths, likec4Sources: target }
    const triple = 'hidden|invokes|peer'
    const derived = { ...base, diffSourceFingerprint: 'union', diffLikec4Sources: sources, diffArchitecture: architecture,
      diffLikec4ElementPaths: likec4ElementPaths, diff: { entries: [{ kind: 'relationship', identity: triple, operation }] } }
    const manifest = { version: 5 as const, modelFingerprint: FINGERPRINT, model: base, authoredViews,
      candidate: derived, changes: { demo: derived } }
    const union = await fromSources(sources, { throwIfInvalid: true })
    const targetModel = target === sources ? union : await fromSources(target, { throwIfInvalid: true })
    const assertDiff = async (result: ReturnType<typeof handleProjection>, hasEdge: boolean) => {
      const { view, viewHasChanges } = await result
      expect(viewHasChanges).toBe(true)
      expect(view.nodes.map(node => node.title).sort()).toEqual(['Group', 'Peer'])
      expect(view.edges.map(edge => ({ source: edge.source, target: edge.target, metadata: 'metadata' in edge ? edge.metadata : undefined }))).toEqual(hasEdge ? [{
        source: 'root.group', target: 'root.peer', metadata: expect.objectContaining({
          xirangRelations: expect.arrayContaining([triple, 'group|invokes|peer']), xirangOperation: operation,
        }),
      }] : [])
      const expectedEdges = view.edges.map(edge => edge.id)
      expect(view.nodes.flatMap(node => node.inEdges)).toEqual(expectedEdges)
      expect(view.nodes.flatMap(node => node.outEdges)).toEqual(expectedEdges)
    }
    const request = { viewId: 'scoped', focus: null, expanded: [], mode: 'diff-only' } as const
    const context = {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async (_sources: Record<string, string>, fingerprint: string) => fingerprint === 'union' ? union : targetModel,
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100), projectId: 'xirang',
    }
    try {
      for (const model of ['candidate', 'change:demo'] as const) {
        await assertDiff(handleProjection({ ...request, model, expanded: [] }, context), true)
        for (const mode of ['complete', 'complete-with-diff'] as const) {
          const { view } = await handleProjection({ ...request, mode, model, expanded: [] }, context)
          expect(view.edges).toContainEqual(expect.objectContaining({ source: 'root.peer', target: 'root.group' }))
        }
      }
      const retry = { ...context, cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(100),
        loadSources: async (_sources: Record<string, string>, fingerprint: string) => fingerprint === 'union'
          ? { diagrams: async () => [], viewsService: { adhocView: async () => { throw new Error('Union rejected') } } }
          : targetModel,
      }
      await assertDiff(handleProjection({ ...request, model: 'candidate', expanded: [] }, retry), operation === 'ADDED')
    } finally {
      if (targetModel !== union) await targetModel.dispose()
      await union.dispose()
    }
  })

  it('lays out a virtualRoot Authored selection through official Graphviz without a synthetic Element', { timeout: 120_000 }, async () => {
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'specification.c4': 'specification {\n  element project\n  element capability\n}\n',
      'model.c4': [
        'model {',
        "  a = project 'Alpha' 'Alpha project' {",
        "    metadata { elementId 'alpha' }",
        '  }',
        "  b = capability 'Beta' 'Beta capability' {",
        "    metadata { elementId 'beta' }",
        '  }',
        '}',
        '',
      ].join('\n'),
      'relations.c4': 'model {}\n',
      'views.c4': 'views {\n  view full-model { include * }\n}\n',
    }
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: {
        sourceFingerprint: FINGERPRINT,
        architecture: { elements: [
          { declaration: { identity: 'alpha', parent: null } },
          { declaration: { identity: 'beta', parent: null } },
        ] },
        likec4Sources: sources,
        likec4ElementPaths: { alpha: 'a', beta: 'b' },
      },
      authoredViews: {
        multi: { title: 'Multi', selection: ['alpha', 'beta'], roots: ['alpha', 'beta'], virtualRoot: true },
      },
      changes: {},
    }
    const context = {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async (input: Record<string, string>) => (await import('@likec4/language-services/node')).fromSources(input),
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    }
    const result = await handleProjection(
      { viewId: 'multi', model: 'semantic-model', mode: 'complete', focus: null, expanded: [], expectedFingerprint: FINGERPRINT },
      context,
    )

    expect(result.view.id).toBe('multi')
    const modelRefs = result.view.nodes.map(node => node.modelRef)
    // Both independent roots are laid out by Graphviz and no synthetic virtual-root Element appears.
    expect(new Set(modelRefs)).toEqual(new Set(['a', 'b']))
    for (const node of result.view.nodes) {
      expect(node.x, `${node.id} must have x`).toBeTypeOf('number')
      expect(node.y, `${node.id} must have y`).toBeTypeOf('number')
      expect(node.width, `${node.id} must have width`).toBeGreaterThan(0)
      expect(node.height, `${node.id} must have height`).toBeGreaterThan(0)
    }
  })

  it('attaches stable triples from the parsed model without a super-linear computedModel', { timeout: 120_000 }, async () => {
    const sources = {
      'likec4.config.json': '{"name":"xirang","implicitViews":false,"defaultLandscapeView":false}',
      'specification.c4': 'specification {\n  element project\n  element capability\n  relationship invokes\n}\n',
      'model.c4': [
        'model {',
        "  a = project 'Alpha' 'Alpha project' {",
        "    metadata { elementId 'alpha' }",
        '  }',
        "  b = capability 'Beta' 'Beta capability' {",
        "    metadata { elementId 'beta' }",
        '  }',
        '}',
        '',
      ].join('\n'),
      'relations.c4': "model {\n  a -[invokes]-> b 'invokes'\n}\n",
      'views.c4': 'views {\n  view full-model { include * }\n}\n',
    }
    const manifest = {
      version: 5,
      modelFingerprint: FINGERPRINT,
      model: {
        sourceFingerprint: FINGERPRINT,
        architecture: { elements: [
          { declaration: { identity: 'alpha', parent: null } },
          { declaration: { identity: 'beta', parent: null } },
        ] },
        likec4Sources: sources,
        likec4ElementPaths: { alpha: 'a', beta: 'b' },
      },
      authoredViews: {},
      changes: {},
    }
    const context = {
      readManifest: async () => JSON.stringify(manifest),
      loadSources: async (input: Record<string, string>) => (await import('@likec4/language-services/node')).fromSources(input),
      cache: new ProjectionCache<Awaited<ReturnType<typeof handleProjection>>>(50),
      projectId: 'xirang',
    }
    const result = await handleProjection(
      { viewId: 'full-model', model: 'semantic-model', mode: 'complete', focus: null, expanded: [], expectedFingerprint: FINGERPRINT },
      context,
    )

    const edge = result.view.edges.find(candidate => candidate.source === 'a' && candidate.target === 'b')
    expect(edge).toBeDefined()
    expect((edge as unknown as { metadata?: { xirangRelations?: string[] } }).metadata?.xirangRelations)
      .toEqual(['alpha|invokes|beta'])
  })
})

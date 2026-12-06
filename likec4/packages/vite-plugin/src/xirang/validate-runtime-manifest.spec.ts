import { fromSources } from '@likec4/language-services/node'
import { expect, it } from 'vitest'
import { BaseModelCache } from './base-model-cache'
import { publishedSnapshotHash, validateRuntimeManifest } from './validate-runtime-manifest'
import type { XirangRuntimeManifestSnapshot } from './xirang-contract-handler'

it('versions accepted content across all sources, but not failed publication status', () => {
  const manifest: XirangRuntimeManifestSnapshot = {
    version: 5, modelFingerprint: 'formal', model: { contracts: { a: 'Formal' } }, authoredViews: {},
    candidate: { contracts: { a: 'Candidate', b: 'Second' } }, changes: { next: { contracts: { a: 'Change' } } },
  }
  const original = publishedSnapshotHash(manifest)
  const { candidate, ...otherSources } = manifest
  expect(publishedSnapshotHash({ ...otherSources, candidate: { ...candidate, contracts: { b: 'Second', a: 'Candidate' } } })).toBe(original)
  expect(publishedSnapshotHash({ ...manifest, refreshRevision: 3, diagnosticRevision: 8, refreshIssue: { message: 'Failed to publish' } })).toBe(original)
  expect(publishedSnapshotHash({ ...manifest, model: { ...manifest.model, valid: false, lastPublished: true } })).toBe(original)
  expect(publishedSnapshotHash({ ...manifest, model: { ...manifest.model, targetUnavailable: true } })).not.toBe(original)
  expect(publishedSnapshotHash({ ...manifest, candidate: { contracts: { a: 'Updated Candidate' } } })).not.toBe(original)
  expect(publishedSnapshotHash({ ...manifest, changes: { next: { contracts: { a: 'Updated Change' } } } })).not.toBe(original)
})

it('keeps the same version for distinct failed attempts that retain the published comparison', () => {
  const diff = { entries: [{ kind: 'section', identity: 'greeting', operation: 'MODIFIED' as const }] }
  const manifest: XirangRuntimeManifestSnapshot = {
    version: 5, modelFingerprint: 'formal', model: {}, authoredViews: {}, changes: { next: { diff } },
  }
  const original = publishedSnapshotHash(manifest)
  for (const message of ['Invalid Section', 'Unrecognized operation']) {
    const diagnostics = [{ message }]
    const failed = { valid: false, lastPublished: true, diagnostics, diff: { ...diff, valid: false, diagnostics } }
    expect(publishedSnapshotHash({ ...manifest, changes: { next: failed } })).toBe(original)
  }
  expect(publishedSnapshotHash({ ...manifest, changes: { next: { diff: { entries: [] } } } })).not.toBe(original)
})

it('versions the admitted preview, not the input fingerprints of unavailable Changes', () => {
  const snapshot = (rejected: string, plan = 'Plan') => {
    const diff = {
      entries: [{ kind: 'section', identity: 'visible', operation: 'MODIFIED' as const }],
      formalFingerprint: 'base', changeFingerprint: rejected,
    }
    const change = { diff, changePlan: { 'design.md': plan }, valid: false, targetUnavailable: true,
      sourceFingerprint: `unrenderable-${rejected}`, changeFingerprint: rejected }
    return { version: 5 as const, modelFingerprint: 'formal', model: {}, authoredViews: {}, changes: { next: change } }
  }
  expect(publishedSnapshotHash(snapshot('Nonexistent One'))).toBe(publishedSnapshotHash(snapshot('Nonexistent Two')))
  expect(publishedSnapshotHash(snapshot('Nonexistent One'))).not.toBe(publishedSnapshotHash(snapshot('Nonexistent One', 'New plan')))
})

it('retains only admitted sources after a rejected publication, never a proposed or failed target', async () => {
  const sources = (title: string) => ({ 'model.c4': `specification { element system } model { root = system "${title}" }` })
  const valid = (title: string) => ({ valid: true, semanticModelFingerprint: 'base', sourceFingerprint: title,
    likec4Sources: sources(title), contracts: { root: title } })
  const base: XirangRuntimeManifestSnapshot = {
    version: 5, modelFingerprint: 'formal', model: valid('Formal A'), authoredViews: {},
    candidate: valid('Candidate A'), changes: { next: valid('Change A') },
  }
  const invalid = (message: string) => ({ valid: false, semanticModelFingerprint: 'base', diagnostics: [{ message }] })
  const cache = new BaseModelCache(s => fromSources(s, { throwIfInvalid: true }))
  const load = (s: Record<string, string>, fp: string) => cache.get(fp, s)
  try {
    const { snapshot: admitted } = await validateRuntimeManifest(base, load)
    const corrupt = { 'model.c4': 'not a valid LikeC4 source' }
    await expect(validateRuntimeManifest({ ...base, model: { ...valid('Formal B'), sourceFingerprint: 'Formal A', likec4Sources: corrupt },
      candidate: valid('Candidate B'), changes: { next: valid('Change B') } }, load, admitted)).rejects.toThrow()
    await expect(validateRuntimeManifest({ ...base, candidate: { ...valid('Candidate B'), lastPublished: true } }, load, admitted))
      .rejects.toThrow('A proposed manifest cannot mark a source as previously published')
    const current = { ...base, candidate: invalid('Candidate C invalid'), changes: { next: invalid('Change C invalid') } }
    const { snapshot: first } = await validateRuntimeManifest(current, load)
    expect(first.candidate).toMatchObject({ valid: false, targetUnavailable: true, diagnostics: [{ message: 'Candidate C invalid' }] })
    expect(first.changes['next']).toMatchObject({ valid: false, targetUnavailable: true, diagnostics: [{ message: 'Change C invalid' }] })
    expect(first.candidate?.contracts).toBeUndefined()
    expect(first.changes['next']?.contracts).toBeUndefined()
    const { snapshot: retained } = await validateRuntimeManifest(current, load, admitted)
    expect(retained.candidate).toMatchObject({ ...invalid('Candidate C invalid'), lastPublished: true, contracts: { root: 'Candidate A' } })
    expect(retained.changes['next']).toMatchObject({ ...invalid('Change C invalid'), lastPublished: true, contracts: { root: 'Change A' } })
    expect(publishedSnapshotHash(retained)).toBe(publishedSnapshotHash(admitted))

    const damaged = { ...current, model: { ...valid('Empty fallback'), valid: false, targetUnavailable: true,
      diagnostics: [{ message: 'Formal C invalid' }] } }
    const { snapshot: cold } = await validateRuntimeManifest(damaged, load)
    expect(cold.model.targetUnavailable).toBe(true)
    expect(cold.model.lastPublished).toBeUndefined()
    const { snapshot: previous } = await validateRuntimeManifest(damaged, load, admitted)
    expect(previous.model).toMatchObject({ valid: false, lastPublished: true, contracts: { root: 'Formal A' },
      diagnostics: [{ message: 'Formal C invalid' }] })
    expect(previous.model.targetUnavailable).not.toBe(true)
  } finally {
    await cache.dispose()
  }
})

it('admits a new independent Candidate during warm Formal cache failure without replacing the last admitted Formal or Change', async () => {
  const source = (title: string) => ({ valid: true, likec4Sources: { 'model.c4': title }, contracts: { root: title } })
  const issue = { code: 'VIEW_CACHE_PUBLICATION_FAILED', message: 'Cache rename failed' }
  const load = async () => ({})
  const proposed: XirangRuntimeManifestSnapshot = {
    version: 5, modelFingerprint: 'formal', model: source('Formal A'), authoredViews: {},
    changes: { active: { ...source('Change A'), diff: { entries: [{ kind: 'element-declaration', identity: 'root', operation: 'MODIFIED' }] } } },
  }
  const { snapshot: previous } = await validateRuntimeManifest(proposed, load)
  const { snapshot: current } = await validateRuntimeManifest({
    ...proposed, formalPublicationIssue: issue,
    model: { ...source('Internal shell'), valid: false, targetUnavailable: true, diagnostics: [issue] },
    candidate: { ...source('Candidate B'), comparisonUnavailable: true, diagnostics: [{ ...issue, source: 'formal' }] },
    changes: { active: source('Unadmitted Change B') },
  }, load, previous)
  expect(current.model).toMatchObject({ lastPublished: true, diagnostics: [issue], contracts: { root: 'Formal A' } })
  expect(current.changes['active']).toMatchObject({ lastPublished: true, diff: previous.changes['active']?.diff,
    diagnostics: [{ ...issue, source: 'formal' }], contracts: { root: 'Change A' } })
  expect(current.candidate).toMatchObject({ comparisonUnavailable: true, diagnostics: [{ ...issue, source: 'formal' }], contracts: { root: 'Candidate B' } })
  expect(current.candidate?.lastPublished).toBeUndefined()
  expect(current.candidate?.diff).toBeUndefined()
  expect(publishedSnapshotHash(current)).not.toBe(publishedSnapshotHash(previous))
})

it('admits the current Candidate lifecycle without a rejected native Formal layout', async () => {
  const source = (title: string) => ({ valid: true, likec4Sources: { 'model.c4': title }, contracts: { root: title } })
  const derived = (title: string) => ({ ...source(title), diffLikec4Sources: { 'diff.c4': title },
    diff: { entries: [{ kind: 'element-declaration', identity: 'root', operation: 'MODIFIED' as const }] } })
  const proposal: XirangRuntimeManifestSnapshot = {
    version: 5, authoredViews: {}, modelFingerprint: 'formal', model: source('Formal A'),
    candidate: derived('Candidate A'), changes: { active: derived('Change A') },
  }
  const load = async (sources: Record<string, string>) => sources
  const { snapshot: start, formal } = await validateRuntimeManifest(proposal, load)
  const broken = { ...proposal, model: source('Failed Formal B'), changes: { active: derived('Unadmitted Change B') } }
  const preparation = { last: formal, prepare: async () => { throw new Error('Native layout rejected Formal B') } }
  const admit = async (next: XirangRuntimeManifestSnapshot, previous = start) =>
    (await validateRuntimeManifest(next, load, previous, preparation)).snapshot
  const same = await admit(broken)
  expect(publishedSnapshotHash(same)).toBe(publishedSnapshotHash(start))
  expect(same.model).toMatchObject({ lastPublished: true, contracts: { root: 'Formal A' } })
  expect(same.candidate).toMatchObject({ lastPublished: true, diff: start.candidate?.diff, contracts: { root: 'Candidate A' } })

  const changed = await admit({ ...broken, candidate: derived('Current Candidate B') }, same)
  expect(changed.changes['active']).toMatchObject({ lastPublished: true, diff: start.changes['active']?.diff, contracts: { root: 'Change A' } })
  expect(changed.candidate).toMatchObject({ valid: true, comparisonUnavailable: true, contracts: { root: 'Current Candidate B' },
    diagnostics: [{ source: 'formal', message: 'Native layout rejected Formal B' }] })
  expect(changed.candidate?.diff).toBeUndefined()
  expect(changed.candidate?.lastPublished).toBeUndefined()
  const repeated = await admit({ ...broken, candidate: derived('Current Candidate B') }, changed)
  expect(publishedSnapshotHash(repeated)).toBe(publishedSnapshotHash(changed))
  expect(repeated.candidate?.lastPublished).toBeUndefined()

  const invalid = await admit({ ...broken, candidate: { valid: false, diagnostics: [{ message: 'Invalid Candidate' }] } }, repeated)
  expect(invalid.candidate).toMatchObject({ targetUnavailable: true, valid: false,
    diagnostics: expect.arrayContaining([{ message: 'Invalid Candidate' }]) })
  expect(invalid.candidate?.contracts).toBeUndefined()
  const { candidate: _removed, ...missing } = broken
  expect((await admit(missing, invalid)).candidate).toBeUndefined()

  const recovered = (await validateRuntimeManifest({ ...proposal, candidate: derived('Current Candidate B') }, load, repeated)).snapshot
  expect(recovered.model.lastPublished).toBeUndefined()
  expect(recovered.candidate?.diff).toBeDefined()
  expect(recovered.candidate?.comparisonUnavailable).toBeUndefined()
})

it.each(['cache replacement', 'native layout'] as const)('keeps active Change membership current after failed Formal %s', async failure => {
  const source = (title: string) => ({ valid: true, likec4Sources: { 'model.c4': title }, contracts: { root: title } })
  const change = (id: string, title: string) => ({ ...source(title), change: id, changePlan: { 'proposal.md': title } })
  const base: XirangRuntimeManifestSnapshot = {
    version: 5, authoredViews: {}, modelFingerprint: 'formal', model: source('Formal A'),
    changes: { stable: change('stable', 'Admitted stable'), removed: change('removed', 'Archived'),
      unverified: { valid: false, change: 'unverified', diagnostics: [{ message: 'Earlier error' }] } },
  }
  const load = async (sources: Record<string, string>) => sources
  const { snapshot: previous, formal } = await validateRuntimeManifest(base, load)
  const next = { ...base, model: source('Formal B'), changes: {
    stable: change('stable', 'Pending stable'), added: change('added', 'New plan'), unverified: change('unverified', 'Current plan'),
  } }
  const rejected = failure === 'cache replacement'
    ? await validateRuntimeManifest({ ...next, model: { ...source('Shell'), targetUnavailable: true },
      formalPublicationIssue: { message: failure } }, load, previous)
    : await validateRuntimeManifest(next, load, previous, { last: formal, prepare: async () => { throw new Error(failure) } })
  expect(Object.keys(rejected.snapshot.changes).sort()).toEqual(['added', 'stable', 'unverified'])
  expect(rejected.snapshot.changes['stable']).toMatchObject({ lastPublished: true, valid: false, contracts: { root: 'Admitted stable' } })
  for (const id of ['added', 'unverified']) {
    expect(rejected.snapshot.changes[id]).toMatchObject({ change: id, valid: false, targetUnavailable: true,
      comparisonUnavailable: true, changePlan: next.changes[id as 'added' | 'unverified'].changePlan,
      diagnostics: [expect.objectContaining({ source: 'formal', message: failure })] })
    expect(rejected.snapshot.changes[id]?.likec4Sources).toBeUndefined()
    expect(rejected.snapshot.changes[id]?.lastPublished).toBeUndefined()
  }
  const { snapshot: recovered } = await validateRuntimeManifest(next, load, rejected.snapshot)
  expect(Object.keys(recovered.changes).sort()).toEqual(['added', 'stable', 'unverified'])
  expect(recovered.changes['added']).toMatchObject({ valid: true, contracts: { root: 'New plan' } })
  expect(recovered.changes['stable']?.lastPublished).toBeUndefined()
})

it('publishes only diagnostic data from targets that have never been admitted', async () => {
  const partial = (title: string) => ({
    id: 'candidate', label: 'Candidate', valid: false,
    diagnostics: [{ message: 'Containment cycle' }],
    architecture: { elements: [{ declaration: { identity: 'loop', parent: 'loop', title } }] },
    authoredViews: { pending: { title, selection: ['loop'], roots: [], virtualRoot: true } },
    diff: { entries: [{ kind: 'section', identity: title, operation: 'ADDED' as const }] },
    diffArchitecture: { elements: [{ declaration: { identity: 'loop', parent: 'loop' } }] },
    contracts: { loop: title },
  })
  const manifest = (title: string): XirangRuntimeManifestSnapshot => ({
    version: 5, modelFingerprint: 'formal', model: { likec4Sources: {} }, authoredViews: {},
    candidate: partial(title),
    changes: { next: { ...partial(title), change: 'next', changePlan: { 'design.md': 'Keep the plan' } } },
  })
  const load = async () => ({})
  const first = (await validateRuntimeManifest(manifest('First invalid attempt'), load)).snapshot
  const second = (await validateRuntimeManifest(manifest('Second invalid attempt'), load, first)).snapshot
  expect(first.candidate).toEqual({ id: 'candidate', label: 'Candidate', valid: false, targetUnavailable: true,
    diagnostics: [{ message: 'Containment cycle' }] })
  expect(first.changes['next']).toEqual({ ...first.candidate, change: 'next', changePlan: { 'design.md': 'Keep the plan' } })
  expect(publishedSnapshotHash(second)).toBe(publishedSnapshotHash(first))
})

it('rejects invalid generated targets and comparisons without discarding independent valid sources', async () => {
  const valid = {
    'model.c4': 'specification { element system } model { root = system "Root" }',
    'views.c4': 'views { view overview { include * autoLayout TopBottom } }',
  }
  const invalid = { ...valid, 'views.c4': valid['views.c4'].replace('TopBottom', 'nonsense') }
  const manifest: XirangRuntimeManifestSnapshot = {
    version: 5, modelFingerprint: 'formal', model: { likec4Sources: valid }, authoredViews: {},
    candidate: { valid: true, sourceFingerprint: 'candidate', likec4Sources: valid, diffSourceFingerprint: 'union', diffLikec4Sources: invalid },
    changes: {
      broken: { valid: true, sourceFingerprint: 'broken', likec4Sources: invalid },
      good: { valid: true, sourceFingerprint: 'good', likec4Sources: valid },
    },
  }
  const cache = new BaseModelCache(sources => fromSources(sources, { throwIfInvalid: true }))
  try {
    const { snapshot } = await validateRuntimeManifest(manifest, (sources, fp) => cache.get(fp, sources))
    expect(snapshot.model.likec4Sources).toEqual(valid)
    expect(snapshot.candidate).toMatchObject({ valid: true, comparisonUnavailable: true, likec4Sources: valid })
    expect(snapshot.candidate?.diffLikec4Sources).toBeUndefined()
    expect(snapshot.candidate?.diagnostics?.[0]?.message).toContain('nonsense')
    expect(snapshot.changes['broken']).toMatchObject({ valid: false, targetUnavailable: true })
    expect(snapshot.changes['broken']?.diagnostics?.[0]?.message).toContain('views.c4')
    expect(snapshot.changes['broken']?.likec4Sources).toBeUndefined()
    expect(snapshot.changes['good']).toMatchObject({ valid: true, likec4Sources: valid })
    expect(snapshot.changes['good']?.renderFingerprint).toBeTruthy()
  } finally {
    await cache.dispose()
  }
})

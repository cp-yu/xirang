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
    expect(snapshot.changes['good']).toMatchObject(manifest.changes['good']!)
    expect(snapshot.changes['good']?.renderFingerprint).toBeTruthy()
  } finally {
    await cache.dispose()
  }
})

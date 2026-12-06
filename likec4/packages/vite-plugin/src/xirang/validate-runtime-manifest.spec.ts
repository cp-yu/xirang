import { fromSources } from '@likec4/language-services/node'
import { expect, it } from 'vitest'
import { BaseModelCache } from './base-model-cache'
import { validateRuntimeManifest } from './validate-runtime-manifest'
import type { XirangRuntimeManifestSnapshot } from './xirang-contract-handler'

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

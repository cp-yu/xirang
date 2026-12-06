import type { ProjectId } from '@likec4/core/types'
import { XirangSnapshotMismatch } from '@likec4/diagram'
import { xirangDiagnosticRevisionHeader, xirangSnapshotHeader } from '@likec4/vite-plugin/protocol'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchViewExport } from './view-export'

const load = () => fetchViewExport('xirang' as ProjectId, { view: 'full-model', model: 'semantic-model' }, 'dot', {
  hash: 'published',
  diagnosticRevision: 3,
}, new AbortController().signal)

function respond(status: number, hash: string, revision: number, body: { error: string } | { source: string }) {
  vi.stubGlobal('fetch', async () => new Response(JSON.stringify(body), {
    status,
    headers: { [xirangSnapshotHeader]: hash, [xirangDiagnosticRevisionHeader]: String(revision) },
  }))
}

afterEach(() => vi.unstubAllGlobals())

describe('fetchViewExport', () => {
  it.each([2, 4])('rejects a diagnostic from revision %i even when the content hash matches', async revision => {
    respond(422, 'published', revision, { error: 'Invalid declaration' })
    await expect(load()).rejects.toBeInstanceOf(XirangSnapshotMismatch)
  })

  it('returns the current error instead of discarding it', async () => {
    respond(422, 'published', 3, { error: 'Current error' })
    await expect(load()).rejects.toThrow('Current error')
  })

  it('accepts successful content by hash, independently of the diagnostic revision', async () => {
    respond(200, 'published', 2, { source: 'matching content' })
    await expect(load()).resolves.toEqual({ source: 'matching content' })
    respond(200, 'superseded', 3, { source: 'superseded content' })
    await expect(load()).rejects.toBeInstanceOf(XirangSnapshotMismatch)
  })
})

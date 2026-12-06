import type { XirangContractContent, XirangRuntimeManifest, XirangContractLoader } from '@likec4/diagram'
import { xirangChangeManifestChangedEvent } from '@likec4/vite-plugin/protocol'
import { assertSnapshotResponse } from './assertSnapshotResponse'

export interface XirangHotChannel {
  on(event: string, listener: (payload: any) => void): void
  off(event: string, listener: (payload: any) => void): void
}

export class HttpContractLoader implements XirangContractLoader {
  constructor(
    private readonly fetcher: typeof fetch = fetch,
    private readonly hot?: XirangHotChannel,
  ) {}

  /** 404 is the "no Contract" answer, not a failure: one Element carries at most one Contract. */
  async load(project: string, element: string, signal: AbortSignal, source?: string, snapshotHash?: string): Promise<XirangContractContent | null> {
    const query = new URLSearchParams({ project, element })
    if (source !== undefined) query.set('source', source)
    const response = await this.fetcher.call(globalThis, `/__xirang/contract?${query}`, { signal })
    assertSnapshotResponse(response, snapshotHash)
    const payload = await response.json() as XirangContractContent | { error?: string }
    if (!response.ok) {
      if (response.status === 404) return null
      throw new Error('error' in payload && payload.error ? payload.error : `Unable to load Contract (${response.status})`)
    }
    if (!payload || typeof payload !== 'object' || !('element' in payload) || !('md' in payload)
      || payload.element !== element || typeof payload.md !== 'string'
      || ('links' in payload && (!Array.isArray(payload.links) || payload.links.some(link =>
        !link || typeof link !== 'object' || typeof link.href !== 'string'
        || (link.element !== undefined && typeof link.element !== 'string')
        || (link.fragment !== undefined && typeof link.fragment !== 'string')
        || (link.external !== undefined && link.external !== true))))) {
      throw new Error('Invalid Contract response')
    }
    return payload
  }

  async manifest(signal: AbortSignal): Promise<XirangRuntimeManifest> {
    const response = await this.fetcher.call(globalThis, '/__xirang/changes', { signal })
    const payload = await response.json() as unknown
    if (!response.ok) {
      const errorPayload = payload as { error?: unknown }
      throw new Error(typeof errorPayload.error === 'string' ? errorPayload.error : `Unable to load active changes (${response.status})`)
    }
    if (!payload || typeof payload !== 'object'
      || (payload as { version?: unknown }).version !== 5
      || !('model' in payload) || !('authoredViews' in payload) || !('changes' in payload)) {
      throw new Error('Invalid active change response')
    }
    return payload as unknown as XirangRuntimeManifest
  }

  subscribeManifest(listener: () => void): () => void {
    if (!this.hot) return () => undefined
    this.hot.on(xirangChangeManifestChangedEvent, listener)
    return () => this.hot?.off(xirangChangeManifestChangedEvent, listener)
  }
}

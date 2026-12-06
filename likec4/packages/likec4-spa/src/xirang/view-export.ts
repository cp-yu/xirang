import type { ProjectId } from '@likec4/core/types'
import { assertSnapshotResponse } from './assertSnapshotResponse'

export type ViewExportFormat = 'dot' | 'd2' | 'mmd' | 'puml' | 'drawio'
export type ViewExport = { source: string; svg?: string }

export async function fetchViewExport(
  project: ProjectId,
  view: string,
  format: ViewExportFormat,
  snapshotHash: string,
  signal: AbortSignal,
): Promise<ViewExport> {
  const params = new URLSearchParams({ project, view, format })
  const response = await fetch(`/__xirang/export?${params}`, { signal })
  assertSnapshotResponse(response, snapshotHash)
  const payload = await response.json() as ViewExport & { error?: string }
  if (!response.ok) throw new Error(payload.error ?? `Unable to export view (${response.status})`)
  return payload
}

/** Standalone LikeC4 builds still read their bundled, immutable exports. */
export async function loadStaticViewExport(project: ProjectId, view: string, format: ViewExportFormat): Promise<ViewExport> {
  switch (format) {
    case 'dot': {
      const { dotSource, svgSource } = await (await import('likec4:dot')).loadDotSources(project)
      return { source: dotSource(view), svg: svgSource(view) }
    }
    case 'd2': {
      const { d2Source } = await (await import('likec4:d2')).loadD2Sources(project)
      return { source: d2Source(view) }
    }
    case 'mmd': {
      const { mmdSource } = await (await import('likec4:mmd')).loadMmdSources(project)
      return { source: mmdSource(view) }
    }
    case 'puml': {
      const { pumlSource } = await (await import('likec4:puml')).loadPumlSources(project)
      return { source: pumlSource(view) }
    }
    case 'drawio': {
      const { drawioEditUrl } = await (await import('likec4:drawio')).loadDrawioSources(project)
      return { source: drawioEditUrl(view) }
    }
  }
}

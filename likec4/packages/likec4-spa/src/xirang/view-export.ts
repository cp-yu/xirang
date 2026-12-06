import type { ProjectId } from '@likec4/core/types'
import type { ViewTreeNode } from '@likec4/generators'
import { XirangSnapshotMismatch } from '@likec4/diagram'
import { xirangDiagnosticRevisionHeader } from '@likec4/vite-plugin/protocol'
import { useSearch } from '@tanstack/react-router'
import { assertSnapshotResponse } from './assertSnapshotResponse'

export type StaticExportFormat = 'dot' | 'd2' | 'mmd' | 'puml' | 'drawio'
export type ViewExportFormat = StaticExportFormat | 'tree'
export type ViewExport = { source: string; svg?: string }
export type ExportPayload<F extends ViewExportFormat> = F extends 'tree' ? { tree: ViewTreeNode[] } : ViewExport

export function useViewExportSelection(routeView: string) {
  const { view, model } = useSearch({ from: '__root__' })
  return { view: view === 'full-model' ? routeView : view, model: model ?? 'semantic-model' }
}

export async function fetchViewExport<F extends ViewExportFormat>(
  project: ProjectId,
  selection: { view: string; model: string },
  format: F,
  snapshot: { hash: string; diagnosticRevision: number | undefined },
  signal: AbortSignal,
): Promise<ExportPayload<F>> {
  const params = new URLSearchParams({ project, ...selection, format })
  const response = await fetch(`/__xirang/export?${params}`, { signal })
  assertSnapshotResponse(response, snapshot.hash)
  if (!response.ok && snapshot.diagnosticRevision !== undefined
    && response.headers.get(xirangDiagnosticRevisionHeader) !== String(snapshot.diagnosticRevision)) {
    throw new XirangSnapshotMismatch()
  }
  const payload = await response.json() as ExportPayload<F> & { error?: string }
  if (!response.ok) throw new Error(payload.error ?? `Unable to export view (${response.status})`)
  return payload
}

/** Standalone LikeC4 builds still read their bundled, immutable exports. */
export async function loadStaticViewExport(project: ProjectId, view: string, format: StaticExportFormat): Promise<ViewExport> {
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

import type { ProjectId } from '@likec4/core/types'
import { useXirangViewSources, XirangSnapshotMismatch } from '@likec4/diagram'
import { Alert, Loader } from '@mantine/core'
import { notFound } from '@tanstack/react-router'
import { type ReactNode, useEffect, useState } from 'react'
import { fetchViewExport, loadStaticViewExport, type ViewExport, type ViewExportFormat } from '../xirang/view-export'

type ExportRequest = { project: ProjectId; view: string; format: Exclude<ViewExportFormat, 'drawio'> }

export async function loadViewExport(project: ProjectId, view: string, format: ExportRequest['format']) {
  const request = { project, view, format }
  if ('__OPSX_RUNTIME__' in globalThis) return { request, data: null }
  try {
    const data = await loadStaticViewExport(project, view, format)
    return { request, data }
  } catch (error) {
    console.error(error)
    throw notFound()
  }
}

export function ViewExportPage({ request, data, children }: {
  request: ExportRequest
  data: ViewExport | null
  children: (data: ViewExport) => ReactNode
}) {
  const { manifest, refreshManifest } = useXirangViewSources()
  if (data) return children(data)
  const snapshotHash = manifest?.snapshotHash
  if (!snapshotHash) return <Loader />
  return (
    <PublishedViewExport
      key={JSON.stringify([snapshotHash, request.project, request.view, request.format])}
      request={request}
      snapshotHash={snapshotHash}
      refreshManifest={refreshManifest}
    >
      {children}
    </PublishedViewExport>
  )
}

function PublishedViewExport({ request: { project, view, format }, snapshotHash, refreshManifest, children }: {
  request: ExportRequest
  snapshotHash: string
  refreshManifest: () => void
  children: (data: ViewExport) => ReactNode
}) {
  const [result, setResult] = useState<ViewExport | { error: string }>()
  useEffect(() => {
    const controller = new AbortController()
    fetchViewExport(project, view, format, snapshotHash, controller.signal).then(data => {
      if (!controller.signal.aborted) setResult(data)
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return
      if (error instanceof XirangSnapshotMismatch) refreshManifest()
      else setResult({ error: error instanceof Error ? error.message : String(error) })
    })
    return () => controller.abort()
  }, [project, view, format, snapshotHash, refreshManifest])
  if (!result) return <Loader />
  if ('error' in result) return <Alert color="red" role="alert">{result.error}</Alert>
  return children(result)
}

import type { ProjectId } from '@likec4/core/types'
import { useXirangViewSources, xirangDiagnosticMessage, XirangSnapshotMismatch } from '@likec4/diagram'
import { Alert, Box, Loader, Stack } from '@mantine/core'
import { notFound } from '@tanstack/react-router'
import { type ReactNode, useEffect, useState } from 'react'
import { type ExportPayload, fetchViewExport, loadStaticViewExport, type StaticExportFormat, useViewExportSelection, type ViewExportFormat } from '../xirang/view-export'

type PageFormat = Exclude<ViewExportFormat, 'drawio'>
type ExportRequest<F extends PageFormat> = { project: ProjectId; view: string; format: F }

export async function loadViewExport<F extends Exclude<StaticExportFormat, 'drawio'>>(project: ProjectId, view: string, format: F) {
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

export function ViewExportPage<F extends PageFormat>({ request, data, children }: {
  request: ExportRequest<F>
  data: ExportPayload<F> | null
  children: (data: ExportPayload<F>) => ReactNode
}) {
  const { manifest } = useXirangViewSources()
  const { model, view } = useViewExportSelection(request.view)
  if (data) return children(data)
  const snapshotHash = manifest?.snapshotHash
  if (!snapshotHash) return <Loader />
  return (
    <PublishedViewExport
      key={JSON.stringify([snapshotHash, request.project, model, view, request.format])}
      request={{ ...request, model, view }}
      snapshotHash={snapshotHash}
    >
      {children}
    </PublishedViewExport>
  )
}

function PublishedViewExport<F extends PageFormat>({ request: { project, model, view, format }, snapshotHash, children }: {
  request: ExportRequest<F> & { model: string }
  snapshotHash: string
  children: (data: ExportPayload<F>) => ReactNode
}) {
  const { manifest, refreshManifest } = useXirangViewSources()
  const diagnosticRevision = manifest?.diagnosticRevision
  const [data, setData] = useState<ExportPayload<F>>()
  const [failure, setFailure] = useState<{ message: string; diagnosticRevision: number | undefined }>()
  useEffect(() => {
    const controller = new AbortController()
    fetchViewExport(project, { model, view }, format, { hash: snapshotHash, diagnosticRevision }, controller.signal).then(data => {
      if (!controller.signal.aborted) setData(data)
    }).catch((error: unknown) => {
      if (controller.signal.aborted) return
      if (error instanceof XirangSnapshotMismatch) refreshManifest()
      else setFailure({ message: error instanceof Error ? error.message : String(error), diagnosticRevision })
    })
    return () => controller.abort()
  }, [project, model, view, format, snapshotHash, diagnosticRevision, refreshManifest])

  const source = model === 'semantic-model' ? manifest?.model : model === 'candidate' ? manifest?.candidate
    : model.startsWith('change:') ? manifest?.changes[model.slice('change:'.length)] : undefined
  const refreshIssue = manifest?.refreshIssue
  const diagnostics = source?.diagnostics ?? []
  const error = failure && failure.diagnosticRevision === diagnosticRevision ? failure.message : undefined
  const showExportError = error && error !== diagnostics.map(issue => issue.message).join('\n')
  return (
    <Stack h="100%" gap={0}>
      {(refreshIssue || diagnostics.length > 0 || source?.comparisonUnavailable) && (
        <Alert color="yellow" role="alert" mx="sm" mt={{ base: 48, md: 'sm' }}>
          <Stack gap="xs">
            {refreshIssue && <span>{refreshIssue.message}</span>}
            {diagnostics.map((issue, index) => <span key={index}>{xirangDiagnosticMessage(issue)}</span>)}
            {source?.comparisonUnavailable && <span>Formal comparison unavailable</span>}
            {data && (refreshIssue || source?.lastPublished) && <span>Showing the last published view, not the current result.</span>}
          </Stack>
        </Alert>
      )}
      <Box style={{ flex: 1, minHeight: 0 }}>
        {data ? children(data) : error ? showExportError && (
          <Alert color="red" role="alert" mx="sm" mt={{ base: 48, md: 'sm' }}>{error}</Alert>
        ) : <Loader />}
      </Box>
    </Stack>
  )
}

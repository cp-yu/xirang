import { Box, Stack, Text } from '@mantine/core'
import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { ContractMarkdown } from './ContractMarkdown'
import {
  type XirangContractContent,
  type XirangContractLoader,
  type XirangViewSource,
  useXirangContractLoader,
  useXirangViewSources,
  XirangSnapshotMismatch,
  xirangViewSourceRevision,
} from '../../xirang/ContractLoaderContext'

export type ContractLoadState = { status: 'idle' } | ({ project: string; element: string; scope?: string } & (
  | { status: 'loading' }
  | { status: 'success'; content: XirangContractContent | null }
  | { status: 'error'; message: string }
))

export class XirangContractLoadController {
  private abortController: AbortController | undefined
  private requestId = 0

  constructor(private readonly update: (state: ContractLoadState) => void) {}

  load(loader: XirangContractLoader, project: string, element: string, change?: string, snapshot?: {
    hash: string
    scope: string
    refresh: () => void
  }): void {
    this.abortController?.abort()
    const abortController = this.abortController = new AbortController()
    const requestId = ++this.requestId
    const target = { project, element, ...(snapshot ? { scope: snapshot.scope } : {}) }
    this.update({ status: 'loading', ...target })
    const result = snapshot
      ? loader.load(project, element, abortController.signal, change, snapshot.hash)
      : loader.load(project, element, abortController.signal, change)
    result.then(
      content => {
        if (requestId === this.requestId && !abortController.signal.aborted) {
          this.update({ status: 'success', ...target, content })
        }
      },
      error => {
        if (requestId !== this.requestId || abortController.signal.aborted) {
          return
        }
        if (snapshot && error instanceof XirangSnapshotMismatch) {
          snapshot.refresh()
          return
        }
        this.update({
          status: 'error',
          ...target,
          message: error instanceof Error ? error.message : 'Unable to load Contract',
        })
      },
    )
  }

  dispose(): void {
    this.requestId++
    this.abortController?.abort()
    this.abortController = undefined
  }
}

export interface StructuredContractDiff {
  requirements: Array<{
    identity: string
    title: string
    operation: 'ADDED' | 'MODIFIED' | 'REMOVED'
    before: string
    after: string
  }>
  diagnostics: XirangViewSource['diagnostics']
}

interface RequirementLike {
  body?: string
  acceptanceCases?: Array<{ name?: string; body?: string }>
}

/** Full Section text: Section body plus every Acceptance Case (`acceptanceCases` in the diff payload), so one Section renders as one diff. */
function requirementText(value: unknown): string {
  const requirement = value as RequirementLike | undefined
  if (!requirement || typeof requirement !== 'object') return ''
  const lines: string[] = []
  if (typeof requirement.body === 'string' && requirement.body.trim() !== '') {
    lines.push(requirement.body)
  }
  for (const acceptanceCase of requirement.acceptanceCases ?? []) {
    lines.push('', `#### Acceptance Case: ${acceptanceCase.name ?? ''}`)
    if (typeof acceptanceCase.body === 'string' && acceptanceCase.body.trim() !== '') {
      lines.push('', acceptanceCase.body)
    }
  }
  return lines.join('\n').trim()
}

/** Requirement identity is `<element identity>#<name>`, so the host Element is the only filter key. */
export function getStructuredContractDiff(source: XirangViewSource, element: string): StructuredContractDiff {
  const prefix = `${element}#`
  const requirements = (source.diff?.entries ?? [])
    .filter(entry => entry.kind === 'section' && entry.identity.startsWith(prefix))
  return {
    requirements: requirements.map(entry => ({
      identity: entry.identity,
      title: entry.identity.slice(entry.identity.indexOf('#') + 1),
      operation: entry.operation,
      before: requirementText(entry.before),
      after: requirementText(entry.after),
    })),
    diagnostics: source.diagnostics.filter(diagnostic => diagnostic.identity?.startsWith(prefix) ?? false),
  }
}

export function ContractsTab({
  project,
  element,
  active,
  navigation,
  onNavigate,
}: {
  project: string
  element: string
  active: boolean
  navigation?: { fragment?: string } | null
  onNavigate: (element: string, fragment?: string) => void
}) {
  const loader = useXirangContractLoader()
  const runtime = useXirangViewSources()
  const [state, setState] = useState<ContractLoadState>({ status: 'idle' })
  const controller = useMemo(() => new XirangContractLoadController(setState), [])
  const revision = xirangViewSourceRevision(runtime.selected)
  // `selected.change` carries the source-encoded model value (`candidate` or `change:<name>`).
  const selectedSource = runtime.selected.source === 'semantic-model' ? undefined : runtime.selected.change
  const hash = runtime.manifest?.snapshotHash
  const scope = hash ? JSON.stringify([hash, selectedSource]) : undefined
  const { refreshManifest } = runtime
  const displayState = state.status === 'idle'
      || (state.project === project && state.element === element && state.scope === scope)
    ? state
    : { status: 'idle' as const }

  useEffect(() => {
    setState({ status: 'idle' })
    controller.dispose()
  }, [controller, element, project])

  useEffect(() => {
    if (!active || !loader) {
      return
    }
    controller.load(loader, project, element, selectedSource, hash && scope ? { hash, scope, refresh: refreshManifest } : undefined)
    return () => controller.dispose()
  }, [active, controller, element, hash, loader, project, refreshManifest, revision, scope, selectedSource])

  return (
    <Stack gap="sm" h="100%" data-xirang-contracts data-xirang-view-source={runtime.selected.id}>
      {displayState.status === 'loading' && <ContractPath path={displayState.element}>Loading…</ContractPath>}
      {displayState.status === 'error' && (
        <ContractPath path={displayState.element} color="red">{displayState.message}</ContractPath>
      )}
      {displayState.status === 'success' && !displayState.content && (
        <ContractPath path={displayState.element} color="red">Contract not found</ContractPath>
      )}
      {displayState.status === 'success' && displayState.content && (
        <>
          <Text size="xs" c="dimmed" style={{ userSelect: 'all' }}>
            {displayState.content.element}
          </Text>
          <Box data-xirang-contract-content style={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
            <ContractMarkdown content={displayState.content} navigation={navigation} onNavigate={onNavigate} />
          </Box>
        </>
      )}
    </Stack>
  )
}

function ContractPath({
  path,
  color = 'dimmed',
  children,
}: {
  path: string
  color?: string
  children: ReactNode
}) {
  return (
    <Stack gap={4}>
      <Text size="xs" c="dimmed" style={{ userSelect: 'all' }}>{path}</Text>
      <Text size="sm" c={color}>{children}</Text>
    </Stack>
  )
}

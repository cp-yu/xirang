import { ViewId } from '@likec4/core/types'
import {
  clearXirangExportSnapshotFromStorage,
  getXirangExportSnapshot,
  useLikeC4Projects,
  useXirangViewSources,
  XirangSnapshotMismatch,
  writeXirangExportSnapshotToStorage,
} from '@likec4/diagram'
import {
  Alert,
  Button,
  Divider,
  Menu,
  MenuDropdown,
  MenuItem,
  MenuLabel,
  MenuTarget,
  useMantineTheme,
} from '@mantine/core'
import { useDisclosure, useMediaQuery } from '@mantine/hooks'
import { IconChevronDown, IconShare } from '@tabler/icons-react'
import {
  Link,
  useMatches,
} from '@tanstack/react-router'
import { AnimatePresence } from 'motion/react'
import { memo, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useCurrentProject, useCurrentViewId } from '../../hooks'
import type { SearchParams } from '../../searchParams'
import { encodeSemanticBrowserUrl, useSemanticBrowserSelection } from '../../xirang/SemanticBrowserController'
import { fetchViewExport, loadStaticViewExport } from '../../xirang/view-export'
import { ColorSchemeToggle } from '../ColorSchemeToggle'
import { NavigationPanel } from './NavigationPanel'
import { SelectProject } from './SelectProject'
import { ShareModal } from './ShareModal'
import { useHeaderVisible } from './state'

export const Header = memo(() => {
  const projects = useLikeC4Projects()
  const isReactDiagramRoute = useMatches({
    select(matches) {
      return matches.some(({ routeId }) =>
        routeId === '/_single/view/$viewId/'
        || routeId === '/project/$projectId/view/$viewId/'
      )
    },
  })
  const { breakpoints } = useMantineTheme()
  const isTablet = useMediaQuery(`(min-width: ${breakpoints.md})`) ?? false
  const [opened, { open, close }] = useDisclosure(false)

  const headerVisible = useHeaderVisible()

  return (
    <>
      <AnimatePresence initial={false}>
        {headerVisible && (
          <NavigationPanel.Root
            panelPosition="right"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}>
            <NavigationPanel.Body gap={'2'}>
              {isReactDiagramRoute
                ? (
                  <>
                    <SelectProject />
                    {projects.length <= 1 && (
                      <Button
                        size={isTablet ? 'sm' : 'xs'}
                        leftSection={<IconShare size={14} />}
                        onClick={open}>
                        Share
                      </Button>
                    )}
                    <ExportButton />
                  </>
                )
                : (
                  <Button
                    component={Link}
                    to={'../'}
                    size={isTablet ? 'sm' : 'xs'}
                    variant="subtle"
                    color="gray">
                    Back to diagram
                  </Button>
                )}

              <Divider orientation="vertical" visibleFrom="md" />
              <ColorSchemeToggle />
            </NavigationPanel.Body>
          </NavigationPanel.Root>
        )}
      </AnimatePresence>
      {headerVisible && opened && <ShareModal onClose={close} />}
    </>
  )
})

const enableDownload = <P extends Record<string, unknown>>(params: P): P & { download: true } => ({
  ...params,
  download: true,
})

const enableJpegDownload = <P extends Record<string, unknown>>(params: P): P & { download: true; format: 'jpeg' } => ({
  ...params,
  download: true,
  format: 'jpeg' as const,
})

const drawioRetry = 'The view changed. Export to Draw.io again after it refreshes.'

function ExportButton() {
  const isInsideProject = useMatches({
    select: matches => matches.some(({ routeId }) => routeId === '/project/$projectId'),
  })
  const [isDrawioLoading, setIsDrawioLoading] = useState(false)
  const [drawioIssue, setDrawioIssue] = useState<string | { message: string; requestKey: string }>()
  const project = useCurrentProject()
  const viewId = useCurrentViewId()
  const { manifest, refreshManifest } = useXirangViewSources()
  const snapshotHash = manifest?.snapshotHash
  const diagnosticRevision = manifest?.diagnosticRevision
  const waitingForPublication = '__OPSX_RUNTIME__' in globalThis && !snapshotHash
  const selection = useSemanticBrowserSelection()
  const model = selection?.modelSelection ?? 'semantic-model'
  const view = selection?.viewSelection ?? viewId
  const requestKey = JSON.stringify([project.id, model, view, snapshotHash, diagnosticRevision])
  const fileParams = { viewId: selection ? ViewId('full-model') : viewId }
  const fileSearch = (previous: SearchParams) => selection
    ? { ...previous, view: 'full-model', model: undefined, mode: undefined, focus: undefined, ...encodeSemanticBrowserUrl(selection) }
    : previous
  const drawioRequest = useRef<AbortController>(null)
  useLayoutEffect(() => {
    if (!drawioRequest.current) {
      setDrawioIssue(issue => typeof issue === 'string' ? issue : undefined)
      return
    }
    drawioRequest.current.abort()
    drawioRequest.current = null
    setIsDrawioLoading(false)
    setDrawioIssue(drawioRetry)
  }, [requestKey])
  useLayoutEffect(() => () => drawioRequest.current?.abort(), [])

  /**
   * Carries the current Xirang view state (source, mode, focus, expansion) to the export tab:
   * window.open keeps an opener so the new tab clones sessionStorage, letting the PNG/JPG export
   * page reproduce the on-screen view.
   */
  const handleImageExport = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const snapshot = getXirangExportSnapshot()
    if (!snapshot?.projection) {
      clearXirangExportSnapshotFromStorage()
      return
    }
    writeXirangExportSnapshotToStorage(snapshot)
    // target=_blank implies rel=noopener in modern browsers, which prevents sessionStorage
    // cloning into the export tab; window.open keeps the opener so the clone happens.
    event.preventDefault()
    const href = event.currentTarget?.getAttribute('href')
    if (href) {
      window.open(href, '_blank')
    }
  }, [])

  const handleDrawioExport = useCallback(async () => {
    const request = new AbortController()
    drawioRequest.current = request
    try {
      setDrawioIssue(undefined)
      setIsDrawioLoading(true)
      const { source } = snapshotHash
        ? await fetchViewExport(project.id, { model, view }, 'drawio', { hash: snapshotHash, diagnosticRevision }, request.signal)
        : await loadStaticViewExport(project.id, viewId, 'drawio')
      if (!request.signal.aborted) window.open(source, '_blank', 'noopener,noreferrer')
    } catch (error) {
      if (request.signal.aborted) return
      if (error instanceof XirangSnapshotMismatch) {
        setDrawioIssue(drawioRetry)
        refreshManifest()
      } else {
        setDrawioIssue({ message: error instanceof Error ? error.message : String(error), requestKey })
      }
    } finally {
      if (drawioRequest.current === request) {
        drawioRequest.current = null
        setIsDrawioLoading(false)
      }
    }
  }, [model, project.id, refreshManifest, snapshotHash, diagnosticRevision, requestKey, view, viewId])

  const menu = (
    <Menu shadow="md" width={200} trigger="click-hover" openDelay={200}>
      <MenuTarget>
        <Button
          variant="subtle"
          size="sm"
          color="gray"
          px={'sm'}
          rightSection={<IconChevronDown opacity={0.5} size={14} />}>
          Export
        </Button>
      </MenuTarget>

      <MenuDropdown>
        <MenuLabel>Current view</MenuLabel>
        <MenuItem
          onClick={handleImageExport}
          renderRoot={(props) => (
            <Link
              target="_blank"
              to={isInsideProject ? '/project/$projectId/export/$viewId/' : '/export/$viewId/'}
              search={enableDownload}
              {...props} />
          )}
        >
          Export as .png
        </MenuItem>
        <MenuItem
          onClick={handleImageExport}
          renderRoot={(props) => (
            <Link
              target="_blank"
              to={isInsideProject ? '/project/$projectId/export/$viewId/' : '/export/$viewId/'}
              search={enableJpegDownload}
              {...props} />
          )}
        >
          Export as .jpg
        </MenuItem>
        <MenuItem
          renderRoot={(props) => (
            <Link
              to={isInsideProject ? '/project/$projectId/view/$viewId/dot/' : '/view/$viewId/dot/'}
              params={fileParams}
              search={fileSearch}
              {...props} />
          )}
        >
          Export as .dot
        </MenuItem>
        <MenuItem
          renderRoot={(props) => (
            <Link
              to={isInsideProject ? '/project/$projectId/view/$viewId/d2' : '/view/$viewId/d2'}
              params={fileParams}
              search={fileSearch}
              {...props} />
          )}
        >
          Export as .d2
        </MenuItem>
        <MenuItem
          renderRoot={(props) => (
            <Link
              to={isInsideProject ? '/project/$projectId/view/$viewId/mmd' : '/view/$viewId/mmd'}
              params={fileParams}
              search={fileSearch}
              {...props} />
          )}>
          Export as .mmd
        </MenuItem>
        <MenuItem
          renderRoot={(props) => (
            <Link
              to={isInsideProject ? '/project/$projectId/view/$viewId/puml' : '/view/$viewId/puml'}
              params={fileParams}
              search={fileSearch}
              {...props} />
          )}>
          Export as .puml
        </MenuItem>
        <MenuItem
          renderRoot={(props) => (
            <Link
              to={isInsideProject ? '/project/$projectId/view/$viewId/tree' : '/view/$viewId/tree'}
              params={fileParams}
              search={fileSearch}
              {...props} />
          )}>
          Export hierarchy tree
        </MenuItem>
        <MenuItem disabled={isDrawioLoading || waitingForPublication} onClick={handleDrawioExport}>Export to Draw.io</MenuItem>
        <MenuItem disabled>Export to Miro</MenuItem>
        <MenuItem disabled>Export to Notion</MenuItem>
        {
          /*
        <MenuDivider />
        <MenuLabel>All views</MenuLabel>
        <MenuItem disabled>
          Download as ZIP
        </MenuItem> */
        }
      </MenuDropdown>
    </Menu>
  )
  const issue = typeof drawioIssue === 'string' ? drawioIssue
    : drawioIssue?.requestKey === requestKey ? drawioIssue.message : undefined
  return (
    <>
      {issue && (
        <Alert color="yellow" role="alert" withCloseButton onClose={() => setDrawioIssue(undefined)}>{issue}</Alert>
      )}
      {menu}
    </>
  )
}

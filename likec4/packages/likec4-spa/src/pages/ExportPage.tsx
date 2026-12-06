// SPDX-License-Identifier: MIT
//
// Copyright (c) 2023-2026 Denis Davydkov
// Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
//
// Portions of this file have been modified by NVIDIA CORPORATION & AFFILIATES.

import { type LayoutedView, type NodeNotation, type RichTextOrEmpty, RichText } from '@likec4/core'
import {
  LikeC4Diagram,
  pickViewBounds,
  readXirangExportSnapshotFromStorage,
  type XirangExportSnapshot,
  useLikeC4Styles,
  useXirangViewSources,
} from '@likec4/diagram'
import { ElementShape, Markdown } from '@likec4/diagram/custom'
import { Box } from '@likec4/styles/jsx'
import { Alert, LoadingOverlay } from '@mantine/core'
import { useSearch } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useCurrentView, useTransparentBackground } from '../hooks'
import {
  computeExportPageLayout,
  EXPORT_DESCRIPTION_BODY_TOP_GAP,
  EXPORT_DESCRIPTION_BOTTOM_PADDING,
  EXPORT_DESCRIPTION_INSET,
  EXPORT_DESCRIPTION_TITLE_LINE_HEIGHT,
  EXPORT_DESCRIPTION_TOP_PADDING,
  EXPORT_NOTATION_ITEM_HEIGHT,
} from './export-layout'
import { isExportSearchFlagEnabled } from './export-page-params'

type PaletteCssVars =
  & CSSProperties
  & Record<
    '--likec4-palette-fill' | '--likec4-palette-stroke' | '--likec4-palette-hiContrast' | '--likec4-palette-loContrast',
    string
  >

/**
 * Downloads a generated object URL or data URL through a temporary browser link.
 */
function triggerDownload(url: string, filename: string) {
  const link = document.createElement('a')
  link.setAttribute('download', filename)
  link.href = url
  document.body.appendChild(link)
  link.click()
  return new Promise<void>(resolve =>
    setTimeout(() => {
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
      resolve()
    }, 1000)
  )
}

/**
 * Converts the export viewport into a PNG file and starts a browser download.
 */
async function downloadAsPng({
  pngFilename,
  viewport,
}: {
  pngFilename: string
  viewport: HTMLElement
}) {
  try {
    const { toBlob } = await import('html-to-image')
    const blob = await toBlob(viewport, {
      backgroundColor: 'transparent',
      cacheBust: true,
      imagePlaceholder: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
    })
    if (!blob) {
      throw new Error('Failed to create PNG blob')
    }

    const url = URL.createObjectURL(blob)
    await triggerDownload(url, `${pngFilename}.png`)
    window.close()
  } catch (err) {
    console.error(err)
    window.alert(`Failed to export to PNG, check the console for more details.`)
  }
}

/**
 * Converts the export viewport into a JPEG file and starts a browser download.
 */
async function downloadAsJpeg({
  filename,
  viewport,
  quality = 0.8,
}: {
  filename: string
  viewport: HTMLElement
  quality?: number
}) {
  try {
    const { toJpeg } = await import('html-to-image')
    const backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--mantine-color-body')
    const dataUrl = await toJpeg(viewport, {
      backgroundColor,
      quality,
      cacheBust: true,
      // 1x1 transparent GIF used as fallback when remote images fail to load
      imagePlaceholder: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==',
    })
    await triggerDownload(dataUrl, `${filename}.jpg`)
    window.close()
  } catch (err) {
    console.error(err)
    window.alert(`Failed to export to JPEG, check the console for more details.`)
  }
}

/**
 * Applies the interactive view state (source and display mode) to the export page's
 * Xirang controller state once before rendering the frozen projection snapshot.
 */
function ApplyXirangExportState({
  snapshot,
  onApplied,
}: {
  snapshot: XirangExportSnapshot
  onApplied: () => void
}) {
  const { select, setMode } = useXirangViewSources()
  useEffect(() => {
    select(snapshot.view)
    setMode(snapshot.mode)
    onApplied()
    // Apply once with the frozen snapshot; the export page has no live navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

/**
 * Renders the single-view export page used by browser downloads and CLI screenshots.
 */
export function ExportPage() {
  const [diagram] = useCurrentView()
  const { manifest } = useXirangViewSources()
  const { format } = useSearch({ strict: false })
  const isJpeg = format === 'jpeg'

  useTransparentBackground(!isJpeg)

  // Frozen at mount: the interactive view state cloned into this tab by the Header export,
  // with the machine seed values derived exactly once alongside the snapshot read.
  const [seed] = useState(() => {
    const stored = readXirangExportSnapshotFromStorage()
    const snapshot = stored?.projection ? stored : null
    return {
      snapshot,
      focus: snapshot?.focus ?? undefined,
      expanded: snapshot ? new Set(snapshot.expanded) : undefined,
    }
  })

  if (!diagram) {
    return <div>Loading...</div>
  }

  if (manifest?.snapshotHash && seed.snapshot && seed.snapshot.snapshotHash !== manifest.snapshotHash) {
    return <Alert color="yellow" role="alert">This view has changed. Return to the diagram and export it again.</Alert>
  }
  const exportDiagram = seed.snapshot?.projection ?? diagram
  return <GuardedExportPage diagram={exportDiagram} isJpeg={isJpeg} seed={seed} />
}

/**
 * Renders the measured export viewport for a loaded diagram.
 */
function GuardedExportPage({
  diagram,
  isJpeg,
  seed,
}: {
  diagram: LayoutedView
  isJpeg: boolean
  seed: {
    snapshot: XirangExportSnapshot | null
    focus: string | undefined
    expanded: Set<string> | undefined
  }
}) {
  const { snapshot, focus: initialFocusIdentity, expanded: initialExpanded } = seed
  const {
    padding = 20,
    download = false,
    description = false,
    quality,
    dynamic,
    notation = false,
  } = useSearch({
    strict: false,
  })
  const viewportRef = useRef<HTMLDivElement>(null)
  const loadingOverlayRef = useRef<HTMLDivElement>(null)

  // to track if download has already occurred
  const downloadedRef = useRef(false)
  // The download waits until the snapshot is applied so the captured pixels are the final view;
  // a missing snapshot (direct export URL open) means no gating.
  const snapshotAppliedRef = useRef(snapshot === null)
  const initializedRef = useRef(false)

  const bounds = pickViewBounds(diagram, dynamic)
  const viewDescription = RichText.from(diagram.description)
  const showDescription = isExportSearchFlagEnabled(description) && viewDescription.nonEmpty
  const viewTitle = diagram.title ?? diagram.id
  const notationEntries = diagram.notation?.nodes ?? []
  const showNotation = isExportSearchFlagEnabled(notation) && notationEntries.length > 0
  const layout = computeExportPageLayout({
    bounds,
    padding,
    description: showDescription ? { title: viewTitle, text: viewDescription.text } : null,
    notationEntries: showNotation ? notationEntries.length : 0,
  })

  const downloadDiagram = () => {
    if (!download || !snapshotAppliedRef.current) {
      return
    }
    const viewport = viewportRef.current
    if (!viewport || !diagram || downloadedRef.current) {
      return
    }
    const loadingOverlay = loadingOverlayRef.current
    if (loadingOverlay) {
      loadingOverlay.style.display = 'none'
    }
    downloadedRef.current = true
    if (isJpeg) {
      void downloadAsJpeg({
        filename: diagram.id,
        viewport,
        quality: quality ?? 0.8,
      })
    } else {
      void downloadAsPng({
        pngFilename: diagram.id,
        viewport,
      })
    }
  }
  const downloadDiagramRef = useRef(downloadDiagram)
  downloadDiagramRef.current = downloadDiagram

  // Single scheduling site: downloads once both the snapshot is applied and the diagram is
  // initialized, so the captured pixels are the final view. A missing snapshot means no gating.
  const maybeScheduleDownload = () => {
    if (!download || !snapshotAppliedRef.current || !initializedRef.current || downloadedRef.current) {
      return
    }
    window.setTimeout(downloadDiagramRef.current, 500)
  }
  const maybeScheduleDownloadRef = useRef(maybeScheduleDownload)
  maybeScheduleDownloadRef.current = maybeScheduleDownload

  const handleSnapshotApplied = useCallback(() => {
    snapshotAppliedRef.current = true
    maybeScheduleDownloadRef.current()
  }, [])

  return (
    <Box
      ref={viewportRef}
      data-testid="export-page"
      css={{
        position: 'fixed',
        top: '0',
        left: '0',
        padding: '0',
        margin: '0',
        overflow: 'hidden',
        zIndex: 2,
      }}
      style={{
        marginRight: 'auto',
        marginBottom: 'auto',
        minWidth: layout.width,
        width: layout.width,
        minHeight: layout.height,
        height: layout.height,
        background: isJpeg ? 'var(--mantine-color-body)' : 'transparent',
      }}>
      {download && <LoadingOverlay ref={loadingOverlayRef} visible />}
      <Box
        data-testid="export-diagram-area"
        css={{
          position: 'absolute',
          overflow: 'hidden',
        }}
        style={{
          top: layout.diagram.top,
          left: layout.diagram.left,
          width: layout.diagram.width,
          height: layout.height - layout.diagram.top,
        }}>
        <LikeC4Diagram
          view={diagram}
          fitView={false}
          fitViewPadding={{
            top: '0px',
            bottom: '0px',
            left: '0px',
            right: '0px',
          }}
          background={isJpeg ? 'solid' : 'transparent'}
          reduceGraphics={false}
          dynamicViewVariant={dynamic}
          className={'likec4-static-view'}
          pannable={false}
          zoomable={false}
          controls={false}
          enableNotations={false}
          enableElementDetails={false}
          enableRelationshipDetails={false}
          enableRelationshipBrowser={false}
          enableDynamicViewWalkthrough={false}
          enableFocusMode={false}
          enableSearch={false}
          nodesSelectable={false}
          enableElementTags={false}
          static
          initialFocusIdentity={initialFocusIdentity}
          initialExpanded={initialExpanded}
          onInitialized={() => {
            if (!viewportRef.current) {
              console.error('viewportRef.current is null')
              return
            }
            const x = Math.round(-bounds.x + padding)
            const y = Math.round(-bounds.y + padding)

            const viewports = [...viewportRef.current.querySelectorAll<HTMLDivElement>('.react-flow__viewport')]
            viewports.forEach((el) => {
              el.style.transform = 'translate(' + x + 'px, ' + y + 'px)'
            })

            initializedRef.current = true
            maybeScheduleDownloadRef.current()
          }}
        />
        {snapshot && (
          <ApplyXirangExportState snapshot={snapshot} onApplied={handleSnapshotApplied} />
        )}
      </Box>
      {layout.description && (
        <ExportDescriptionPanel
          title={viewTitle}
          description={viewDescription}
          layout={layout.description}
        />
      )}
      {layout.notation && (
        <ExportNotationPanel
          entries={notationEntries}
          layout={layout.notation}
        />
      )}
    </Box>
  )
}

/**
 * Renders the optional Markdown description panel above the exported diagram.
 */
function ExportDescriptionPanel({
  title,
  description,
  layout,
}: Readonly<{
  title: string
  description: RichTextOrEmpty
  layout: NonNullable<ReturnType<typeof computeExportPageLayout>['description']>
}>) {
  const panelStyle: CSSProperties = {
    ...layout,
    position: 'absolute',
    boxSizing: 'border-box',
    overflow: 'hidden',
    border: '1px solid var(--mantine-color-default-border)',
    borderRadius: 6,
    background: 'var(--mantine-color-body)',
    boxShadow: '0 4px 18px rgb(0 0 0 / 14%)',
    color: 'var(--mantine-color-text)',
  }
  const titleStyle: CSSProperties = {
    paddingTop: EXPORT_DESCRIPTION_TOP_PADDING,
    paddingBottom: EXPORT_DESCRIPTION_BODY_TOP_GAP,
    paddingLeft: EXPORT_DESCRIPTION_INSET,
    paddingRight: EXPORT_DESCRIPTION_INSET,
    fontSize: 15,
    fontWeight: 600,
    lineHeight: `${EXPORT_DESCRIPTION_TITLE_LINE_HEIGHT}px`,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  }
  const descriptionStyle: CSSProperties = {
    maxHeight: layout.height
      - EXPORT_DESCRIPTION_TOP_PADDING
      - EXPORT_DESCRIPTION_TITLE_LINE_HEIGHT
      - EXPORT_DESCRIPTION_BODY_TOP_GAP
      - EXPORT_DESCRIPTION_BOTTOM_PADDING,
    overflow: 'hidden',
    paddingLeft: EXPORT_DESCRIPTION_INSET,
    paddingRight: EXPORT_DESCRIPTION_INSET,
    paddingBottom: EXPORT_DESCRIPTION_BOTTOM_PADDING,
  }

  return (
    <Box
      data-testid="export-description"
      style={panelStyle}>
      <Box style={titleStyle}>{title}</Box>
      <Markdown
        value={description}
        hideIfEmpty
        fontSize="sm"
        textScale={0.9}
        style={descriptionStyle}
      />
    </Box>
  )
}

/**
 * Renders the optional notation panel next to the exported diagram.
 */
function ExportNotationPanel({
  entries,
  layout,
}: Readonly<{
  entries: readonly NodeNotation[]
  layout: NonNullable<ReturnType<typeof computeExportPageLayout>['notation']>
}>) {
  const panelStyle: CSSProperties = {
    ...layout,
    position: 'absolute',
    boxSizing: 'border-box',
    overflow: 'hidden',
    border: '1px solid var(--mantine-color-default-border)',
    borderRadius: 6,
    background: 'var(--mantine-color-body)',
    boxShadow: '0 4px 18px rgb(0 0 0 / 14%)',
    color: 'var(--mantine-color-text)',
  }
  const headerStyle: CSSProperties = {
    height: 36,
    display: 'flex',
    alignItems: 'center',
    paddingLeft: 12,
    paddingRight: 12,
    fontSize: 13,
    fontWeight: 600,
    borderBottom: '1px solid var(--mantine-color-default-border)',
  }

  return (
    <Box
      data-testid="export-notation"
      style={panelStyle}>
      <Box style={headerStyle}>Notation</Box>
      <Box
        style={{
          padding: 12,
        }}>
        {entries.map((entry, index) => <ExportNotationItem key={`${entry.title}-${index}`} entry={entry} />)}
      </Box>
    </Box>
  )
}

/**
 * Renders one notation entry with its representative element shape and labels.
 */
function ExportNotationItem({ entry }: Readonly<{ entry: NodeNotation }>) {
  const styles = useLikeC4Styles()
  const elementColors = styles.colors(entry.color).elements
  const colorVars: PaletteCssVars = {
    '--likec4-palette-fill': elementColors.fill,
    '--likec4-palette-stroke': elementColors.stroke,
    '--likec4-palette-hiContrast': elementColors.hiContrast,
    '--likec4-palette-loContrast': elementColors.loContrast,
  }
  const itemStyle: CSSProperties = {
    ...colorVars,
    display: 'grid',
    gridTemplateColumns: '64px 1fr',
    columnGap: 10,
    alignItems: 'center',
    height: EXPORT_NOTATION_ITEM_HEIGHT,
    overflow: 'hidden',
  }
  const kindsStyle: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 3,
    marginBottom: 5,
    maxHeight: 31,
    overflow: 'hidden',
  }
  const kindStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    height: 14,
    maxWidth: '100%',
    paddingLeft: 4,
    paddingRight: 4,
    borderRadius: 2,
    background: 'var(--likec4-palette-fill)',
    color: 'var(--likec4-palette-hiContrast)',
    fontSize: 9.5,
    fontWeight: 500,
    lineHeight: 1,
    textTransform: 'lowercase',
    whiteSpace: 'nowrap',
  }
  const titleStyle: CSSProperties = {
    overflow: 'hidden',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: 2,
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.2,
  }

  return (
    <Box
      data-likec4-color={entry.color}
      style={itemStyle}>
      <Box
        style={{
          position: 'relative',
          width: 56,
          height: 38,
        }}>
        <ElementShape
          data={{
            shape: entry.shape,
            width: 300,
            height: 200,
          }}
          showSelectionOutline={false}
        />
      </Box>
      <Box
        css={{
          minWidth: 0,
        }}>
        <Box
          style={kindsStyle}>
          {entry.kinds.map(kind => (
            <Box
              key={kind}
              as="span"
              style={kindStyle}>
              {kind}
            </Box>
          ))}
        </Box>
        <Box style={titleStyle}>{entry.title}</Box>
      </Box>
    </Box>
  )
}

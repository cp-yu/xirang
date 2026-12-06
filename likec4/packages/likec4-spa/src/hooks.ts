import type { LayoutedView, LayoutType, ViewId } from '@likec4/core/types'
import { useUpdateEffect, useXirangViewSources } from '@likec4/diagram'
import { useStore } from '@nanostores/react'
import { useIsomorphicLayoutEffect } from '@react-hookz/web'
import { type MakeRouteMatchUnion, useMatches, useParams } from '@tanstack/react-router'
import { deepEqual } from 'fast-equals'
import { type Project, useLikeC4Projects } from 'likec4:projects'
import { useEffect, useMemo, useState } from 'react'
import { useLikeC4ModelAtom } from './context/safeCtx'

// To get the transparent background
// We need to add a class to the HTML element
export function useTransparentBackground(enabled = true) {
  useIsomorphicLayoutEffect(() => {
    const htmlEl = document.body.parentElement
    if (!htmlEl || enabled !== true) return
    // see ../../likec4.css
    const classname = 'transparent-bg'
    htmlEl.classList.add(classname)
    return () => {
      htmlEl.classList.remove(classname)
    }
  }, [enabled])
}

export function useLikeC4Views(): ReadonlyArray<LayoutedView> {
  const $likec4model = useLikeC4ModelAtom()
  const model = useStore($likec4model)
  return useMemo(() => [...model.views()].map(view => view.$layouted), [model])
}

export function useCurrentViewId(): ViewId {
  const viewId = useParams({
    select: params => params.viewId,
    strict: false,
  })
  return (viewId ?? 'index') as ViewId
}

/**
 * Returns the current view and a function to set the layout type.
 */
export function useCurrentView(): [LayoutedView | null, (layoutType: LayoutType) => void] {
  const viewId = useCurrentViewId()
  const $likec4model = useLikeC4ModelAtom()
  const { manifest } = useXirangViewSources()
  const native = useStore($likec4model)
  const [layoutType, setLayoutType] = useState<LayoutType>('manual')

  useUpdateEffect(() => {
    setLayoutType('manual')
  }, [viewId])

  const [view, setView] = useState(() => $likec4model.get().findView(viewId)?.$layouted ?? null)
  useEffect(() => {
    if (manifest?.nativeModel) return
    return $likec4model.subscribe((next, old) => {
      setView(current => {
        const vm = next.findView(viewId)
        if (!vm) {
          // If the view is not found, but it's the current view, keep it
          return current?.id === viewId ? current : null
        }
        const nextView = layoutType === 'auto' ? vm.$view : vm.$layouted
        if (deepEqual(current, nextView)) {
          return current
        }
        return nextView
      })
    })
  }, [$likec4model, viewId, layoutType, manifest?.nativeModel])

  if (manifest?.nativeModel) {
    const entry = native.findView(viewId)
    return [(layoutType === 'auto' ? entry?.$view : entry?.$layouted) ?? null, setLayoutType]
  }
  return [view, setLayoutType] as const
}

export function useCurrentProject(): Project {
  const projects = useLikeC4Projects()
  const projectId = useMatches({
    select: selectProjectIdFromContext,
  })
  return (projectId && projects.find(p => p.id === projectId)) || projects[0]
}

function selectProjectIdFromContext(matches: Array<MakeRouteMatchUnion>) {
  return matches.find(m => m.routeId === '/project/$projectId')?.params?.projectId
    ?? matches.at(-1)?.context.projectId
    ?? undefined
}

import {
  createBrowserHistory,
  createHashHistory,
  createRouter as createTanstackRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { basepath, useHashHistory } from 'likec4:app-config'
import { projects } from 'likec4:projects'
import { map } from 'remeda'
import { NotFound } from './components/NotFound'
import { LikeC4ProjectsContext } from './context/LikeC4ProjectsContext'
import { routeTree } from './routeTree.gen'

type RouteTree = typeof routeTree

// A reload starts folded. Keep everything else on this entry, including the
// router's history index, so Back/Forward can still restore other entries.
if ((performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'reload'
  && window.history.state?.xirang) {
  const { xirang: _expanded, ...state } = window.history.state
  window.history.replaceState(state, '')
}

const router = createTanstackRouter<RouteTree, 'always', true>({
  routeTree,
  context: {
    projectId: projects[0].id,
    projects: map(projects, p => p.id),
  },
  InnerWrap: LikeC4ProjectsContext,
  basepath,
  trailingSlash: 'always',
  defaultViewTransition: false,
  history: useHashHistory ? createHashHistory() : createBrowserHistory(),
  defaultStaleTime: Infinity,
  defaultNotFoundComponent: () => {
    return <NotFound />
  },
})

declare module '@tanstack/react-router' {
  export interface Register {
    router: typeof router
  }
}

export function Routes() {
  return <RouterProvider router={router} />
}

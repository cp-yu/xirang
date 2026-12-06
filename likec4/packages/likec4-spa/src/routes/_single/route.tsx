import { createFileRoute, Outlet } from '@tanstack/react-router'
import { loadModel } from 'likec4:model'
import { ErrorComponent } from '../../components/ErrorComponent'
import { ViewOutlet } from '../../components/ViewOutlet'
import { LikeC4IconRendererContext } from '../../context/LikeC4IconRendererContext'
import { LikeC4ModelContext } from '../../context/LikeC4ModelContext'

export const Route = createFileRoute('/_single')({
  staleTime: Infinity,
  loaderDeps() {
    return []
  },
  loader: async ({ context }) => {
    const projectId = context.projectId
    // The managed HTML already contains native metadata in the same release as comparisons.
    if ('__OPSX_RUNTIME__' in globalThis) return { $likec4model: undefined, projectId }
    const data = await loadModel(projectId)
    return {
      $likec4model: data.$likec4model,
      projectId,
    }
  },
  component: RouteComponent,
  errorComponent: ErrorComponent,
})

function RouteComponent() {
  const { $likec4model, projectId } = Route.useLoaderData()
  return (
    <ViewOutlet>
      <LikeC4IconRendererContext projectId={projectId}>
        <LikeC4ModelContext likec4model={$likec4model}>
          <Outlet />
        </LikeC4ModelContext>
      </LikeC4IconRendererContext>
    </ViewOutlet>
  )
}

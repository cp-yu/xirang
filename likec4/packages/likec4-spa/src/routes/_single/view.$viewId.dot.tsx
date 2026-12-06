import { createFileRoute } from '@tanstack/react-router'
import { ViewAsDot } from '../../pages/ViewAsDot'
import { loadViewExport, ViewExportPage } from '../../pages/ViewExportPage'

export const Route = createFileRoute('/_single/view/$viewId/dot')({
  component: Page,
  staleTime: Infinity,
  loader: ({ params, context }) => loadViewExport(context.projectId, params.viewId, 'dot'),
})

function Page() {
  const { request, data } = Route.useLoaderData()
  return (
    <ViewExportPage request={request} data={data}>
      {({ source, svg }) => <ViewAsDot dot={source} dotSvg={svg ?? ''} />}
    </ViewExportPage>
  )
}

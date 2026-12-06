import { createFileRoute } from '@tanstack/react-router'
import { ViewAsMmd } from '../../pages/ViewAsMmd'
import { loadViewExport, ViewExportPage } from '../../pages/ViewExportPage'

export const Route = createFileRoute('/project/$projectId/view/$viewId/mmd')({
  component: Page,
  staleTime: Infinity,
  loader: ({ params, context }) => loadViewExport(context.projectId, params.viewId, 'mmd'),
})

function Page() {
  const { request, data } = Route.useLoaderData()
  return (
    <ViewExportPage request={request} data={data}>
      {({ source }) => <ViewAsMmd viewId={request.view} mmdSource={source} />}
    </ViewExportPage>
  )
}

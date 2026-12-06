import { createFileRoute } from '@tanstack/react-router'
import { ViewAsPuml } from '../../pages/ViewAsPuml'
import { loadViewExport, ViewExportPage } from '../../pages/ViewExportPage'

export const Route = createFileRoute('/project/$projectId/view/$viewId/puml')({
  component: Page,
  staleTime: Infinity,
  loader: ({ params, context }) => loadViewExport(context.projectId, params.viewId, 'puml'),
})

function Page() {
  const { request, data } = Route.useLoaderData()
  return (
    <ViewExportPage request={request} data={data}>
      {({ source }) => <ViewAsPuml pumlSource={source} />}
    </ViewExportPage>
  )
}

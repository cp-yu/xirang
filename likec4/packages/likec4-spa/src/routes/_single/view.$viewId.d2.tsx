import { createFileRoute } from '@tanstack/react-router'
import { ViewAsD2 } from '../../pages/ViewAsD2'
import { loadViewExport, ViewExportPage } from '../../pages/ViewExportPage'

export const Route = createFileRoute('/_single/view/$viewId/d2')({
  component: Page,
  staleTime: Infinity,
  loader: ({ params, context }) => loadViewExport(context.projectId, params.viewId, 'd2'),
})

function Page() {
  const { request, data } = Route.useLoaderData()
  return (
    <ViewExportPage request={request} data={data}>
      {({ source }) => <ViewAsD2 d2Source={source} />}
    </ViewExportPage>
  )
}

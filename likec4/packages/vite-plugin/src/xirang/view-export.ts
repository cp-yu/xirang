import { generateD2, generateDrawio, generateDrawioEditUrl, generateMermaid, generatePuml } from '@likec4/generators'
import type { LikeC4LanguageServices } from '@likec4/language-services'
import { assertXirangProject, XirangContractError } from './xirang-contract-handler'

/** Use the accepted Formal runtime, never the independently cached virtual modules. */
export async function readViewExport(runtime: LikeC4LanguageServices, params: URLSearchParams) {
  const project = params.get('project')
  const viewId = params.get('view')
  const format = params.get('format')
  if (!project || !viewId) throw new XirangContractError(400, 'Missing project or view')
  const projects = runtime.projects()
  assertXirangProject(project, projects)
  const projectId = projects.find(item => item.id === project)!.id
  switch (format) {
    case 'dot': {
      const result = (await runtime.views.viewsAsGraphvizOut(projectId)).find(view => view.id === viewId)
      if (result) return { source: result.dot, svg: result.svg }
      break
    }
    case 'drawio': {
      const view = [...(await runtime.layoutedModel(projectId)).views()].find(view => view.id === viewId)
      if (view) return { source: generateDrawioEditUrl(generateDrawio(view)) }
      break
    }
    case 'd2':
    case 'mmd':
    case 'puml': {
      const view = [...(await runtime.computedModel(projectId)).views()].find(view => view.id === viewId)
      if (view) return { source: (format === 'd2' ? generateD2 : format === 'mmd' ? generateMermaid : generatePuml)(view) }
      break
    }
    default:
      throw new XirangContractError(400, 'Unknown export format')
  }
  throw new XirangContractError(404, 'View not found')
}

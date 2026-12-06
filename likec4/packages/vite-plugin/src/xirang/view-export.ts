import { computeAdhocView } from '@likec4/core/compute-view'
import { LikeC4Model } from '@likec4/core/model'
import { ViewId } from '@likec4/core/types'
import { buildViewTree, generateD2, generateDrawio, generateDrawioEditUrl, generateMermaid, generatePuml } from '@likec4/generators'
import type { LikeC4LanguageServices } from '@likec4/language-services'
import { type XirangRuntimeManifestSnapshot, XirangContractError } from './xirang-contract-handler'
import { boundedAuthoredPredicates } from './authored-view-predicates'

/** All managed file formats use one complete View of the selected target, never a focused/diff projection. */
export async function readViewExport(
  snapshot: XirangRuntimeManifestSnapshot,
  params: URLSearchParams,
  loadSources: (sources: Record<string, string>, fingerprint: string) => Promise<{ languageServices: LikeC4LanguageServices }>,
) {
  const project = params.get('project')
  const viewId = params.get('view')
  const format = params.get('format')
  if (!project || !viewId) throw new XirangContractError(400, 'Missing project or view')
  if (format !== 'dot' && format !== 'drawio' && format !== 'd2' && format !== 'mmd' && format !== 'puml' && format !== 'tree') {
    throw new XirangContractError(400, 'Unknown export format')
  }
  const model = params.get('model') ?? 'semantic-model'
  const change = model.startsWith('change:') ? model.slice('change:'.length) : ''
  if (model !== 'semantic-model' && model !== 'candidate' && !change) {
    throw new XirangContractError(400, 'Invalid model selection')
  }
  const source = model === 'semantic-model' ? snapshot.model : model === 'candidate' ? snapshot.candidate
    : Object.hasOwn(snapshot.changes, change) ? snapshot.changes[change] : undefined
  if (!source) throw new XirangContractError(404, 'Selected model not found')
  if (source.targetUnavailable || !source.likec4Sources) {
    throw new XirangContractError(422, source.diagnostics?.map(issue => issue.message).join('\n') || 'The selected model is unavailable')
  }
  const full = viewId === 'full-model'
  const authored = model === 'semantic-model' ? snapshot.authoredViews : source.authoredViews
  const selection = !full && authored && Object.hasOwn(authored, viewId) ? authored[viewId] : undefined
  if (!full && !selection?.selection.length) throw new XirangContractError(404, 'View not found in the selected model')

  const { languageServices } = await loadSources(source.likec4Sources, source.sourceFingerprint ?? snapshot.modelFingerprint)
  const projectId = languageServices.projects().find(item => item.id === project)?.id
  if (!projectId) throw new XirangContractError(404, 'Project not found')
  const computed = await languageServices.computedModel(projectId)
  const paths = selection?.selection.map(identity => source.likec4ElementPaths?.[identity] ?? identity)
  const view = selection && paths
    ? {
      ...computeAdhocView(computed, boundedAuthoredPredicates(paths.map(model => ({ ref: { model } })), new Set(paths))),
      _type: 'element' as const,
      hash: '',
      id: ViewId(viewId),
      title: selection.title,
    }
    : computed.findView(viewId)?.$view
  if (view?._type !== 'element') throw new XirangContractError(404, 'View not found in the selected model')

  switch (format) {
    case 'tree':
      return { tree: buildViewTree(view) }
    case 'dot': {
      const { dot, svg } = await languageServices.views.layouter.svg({ view, styles: computed.$styles })
      return { source: dot, svg }
    }
    case 'drawio': {
      const { diagram } = await languageServices.views.layouter.layout({ view, styles: computed.$styles })
      return { source: generateDrawioEditUrl(generateDrawio({ $view: diagram, $styles: computed.$styles })) }
    }
    default: {
      const model = LikeC4Model.create({ ...computed.$data, views: { [view.id]: view } })
      return { source: (format === 'd2' ? generateD2 : format === 'mmd' ? generateMermaid : generatePuml)(model.view(view.id)) }
    }
  }
}

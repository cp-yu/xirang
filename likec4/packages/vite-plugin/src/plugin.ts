import { promises as fs } from 'node:fs'
import type { ProjectId } from '@likec4/core/types'
import type { LikeC4LanguageServices } from '@likec4/language-services'
import { fromSources, fromWorkspace } from '@likec4/language-services/node'
import { loggable } from '@likec4/log'
import type { AnyTextAdapter } from '@tanstack/ai'
import pDebounce from 'p-debounce'
import { funnel, hasAtLeast, isBoolean, isDeepEqual, map } from 'remeda'
import type {
  Plugin,
  PluginOption,
} from 'vite'
import { detectAI } from './ai/detect-ai'
import { iconBundlePlugin } from './icon-bundle-plugin'
import { logger } from './logger'
import { assertXirangManifest, assertXirangProject, parseXirangContractSource, readXirangContract, XirangContractError, type XirangRuntimeManifestSnapshot } from './xirang/xirang-contract-handler'
import { BaseModelCache } from './xirang/base-model-cache'
import { publishedSnapshotHash, validateRuntimeManifest } from './xirang/validate-runtime-manifest'
import { ProjectionCache } from './xirang/projection-cache'
import { readViewExport } from './xirang/view-export'
import { handleProjection, parseProjectionRequest, type ProjectionResponse } from './xirang/xirang-projection-handler'
import { enablePluginRPC } from './rpc'
import { xirangChangeManifestChangedEvent, xirangDiagnosticRevisionHeader, xirangSnapshotHeader } from './rpc/protocol'
import { splitErrorMessage } from './rpc/sendError'
import { type ProjectsData, type SharedVirtualModuleOptions, k } from './virtuals/_shared'
import { type AppConfig, createAppConfigModule } from './virtuals/app-config'
import { d2Module, projectD2Module } from './virtuals/d2'
import { dotModule, projectDotSourcesModule } from './virtuals/dot'
import { drawioModule, projectDrawioModule } from './virtuals/drawio'
import { iconsModule, projectIconsModule } from './virtuals/icons'
import { mmdModule, projectMmdSourcesModule } from './virtuals/mmd'
import { modelModule, projectModelModule } from './virtuals/model'
import { projectsModule } from './virtuals/projects'
import { projectsOverviewModule } from './virtuals/projectsOverview'
import { projectPumlModule, pumlModule } from './virtuals/puml'
import { projectReactModule, singleProjectReactModule } from './virtuals/react'
import { rpcModule } from './virtuals/rpc'
import { singleProjectModule } from './virtuals/single-project'

export interface AIOptions<TAdapter extends AnyTextAdapter = AnyTextAdapter> {
  /**
   * The AI adapter to use
   *
   * @see https://tanstack.com/ai/latest/docs/getting-started/overview#adapters
   * @example
   * ```ts
   * import { openRouterText } from '@tanstack/ai-openrouter'
   *
   * export default defineConfig({
   *   plugins: [
   *     likec4VitePlugin({
   *       ai: {
   *         adapter: openRouterText("openai/gpt-5")
   *       },
   *     }),
   *   ],
   * })
   * ```
   */
  adapter: TAdapter
  /** Model-specific provider options (type comes from adapter) */
  modelOptions?: TAdapter['~types']['providerOptions']
  maxTokens?: number
}

type SharedOptions = {
  /**
   * AI configuration, by default enabled with automatic detection based on environment variables.
   * You can also provide explicit configuration.
   * Or set to `disabled` to disable AI.
   *
   * @default 'auto' (automatic detection based on environment variables)
   *
   * @see https://tanstack.com/ai/latest/docs/getting-started/overview#adapters
   * @example
   * ```ts
   * import { openRouterText } from '@tanstack/ai-openrouter'
   *
   * export default defineConfig({
   *   plugins: [
   *     likec4VitePlugin({
   *       ai: {
   *         adapter: openRouterText("openai/gpt-5")
   *       },
   *     }),
   *   ],
   * })
   * ```
   */
  ai?: 'disabled' | 'auto' | AIOptions | undefined

  /**
   * Define vite environments where this plugin should be active
   * By default, the plugin is active in all environments
   */
  environments?: string | string[]

  /**
   * Configuration for the static application
   */
  appConfig?: AppConfig

  /** Runtime manifest selector for semantic diff and Contract projections. */
  xirangChangeManifest?: string
}

export type LikeC4VitePluginOptions =
  & SharedOptions
  & ({
    /**
     * Initializes a LikeC4 instance from the specified workspace path.
     * By default it is vite project root.
     */
    workspace?: string
    /**
     * By default, if LikeC4 model is invalid, errors are printed to the console.
     * Disable this behavior by setting this option to false.
     *
     * @default true
     */
    printErrors?: boolean
    /**
     * If true, initialization will return rejected promise with the LikeC4 instance.
     * Use `likec4.getErrors()` to get the errors.
     * @default false
     */
    throwIfInvalid?: boolean
    /**
     * Whether to use the `dot` binary for layouting or the WebAssembly version.
     * @default 'wasm'
     */
    graphviz?: 'wasm' | 'binary'

    /**
     * Whether to watch for changes in the workspace.
     * @default true if vite mode is 'development', false otherwise
     */
    watch?: boolean

    /**
     * The log level to use.
     * @default 'warning'
     */
    logLevel?: 'trace' | 'debug' | 'info' | 'warning' | 'error' | undefined

    // This option is not allowed when using `workspace`
    languageServices?: never
  } | {
    /**
     * If you have instance of {@link LikeC4LanguageServices}
     * you can pass `languageServices` from it.
     */
    languageServices: LikeC4LanguageServices
    workspace?: never
    printErrors?: never
    throwIfInvalid?: never
    graphviz?: never
    watch?: never
    logLevel?: never
  })

/**
 * Virtual modules per LikeC4 project that should trigger HMR when model changes
 */
const hmrProjectVirtuals = [
  projectModelModule,
  projectIconsModule,
  projectD2Module,
  projectDotSourcesModule,
  projectMmdSourcesModule,
  projectPumlModule,
  projectDrawioModule,
]
/**
 * All virtual modules per LikeC4 project ()
 */
const projectVirtuals = [
  ...hmrProjectVirtuals,
  projectReactModule,
]

const _virtuals = [
  projectsModule,
  modelModule,
  projectsOverviewModule,
  singleProjectModule,
  singleProjectReactModule,
  d2Module,
  dotModule,
  mmdModule,
  pumlModule,
  drawioModule,
  iconsModule,
  rpcModule,
]

const VITE_PLUGIN_LIKEC4 = 'vite-plugin-likec4'

function requestStartupFallback(message: string): Promise<unknown> {
  const send = process.send?.bind(process)
  if (!send) return Promise.reject(new Error('No Xirang parent to provide startup diagnostics'))
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      process.off('message', onMessage)
      process.off('disconnect', onDisconnect)
    }
    const onDisconnect = () => {
      cleanup()
      reject(new Error('Xirang parent disconnected during startup'))
    }
    const onMessage = (event: unknown) => {
      if (!event || typeof event !== 'object') return
      const response = event as { type?: string; manifest?: unknown; error?: string }
      if (response.type !== 'xirang-startup-fallback') return
      cleanup()
      if (response.manifest) resolve(response.manifest)
      else reject(new Error(response.error ?? 'No Xirang startup fallback available'))
    }
    process.on('message', onMessage)
    process.once('disconnect', onDisconnect)
    send({ type: 'xirang-request-startup-fallback', message }, error => {
      if (error) {
        cleanup()
        reject(error)
      }
    })
  })
}

export function LikeC4VitePlugin({
  environments,
  appConfig,
  xirangChangeManifest,
  ai: _ai = 'auto',
  ...pluginOpts
}: LikeC4VitePluginOptions): PluginOption {
  let likec4: LikeC4LanguageServices
  let formalRuntime: LikeC4LanguageServices | undefined
  let acceptedManifest: XirangRuntimeManifestSnapshot | undefined
  let assetsDir: string
  let rpcEnabled = false
  let ai: AIOptions | undefined = undefined
  let shouldDisposeOnStop = pluginOpts.watch ?? false

  const virtuals = [
    ..._virtuals,
    createAppConfigModule(appConfig),
  ]

  const initAI = async () => {
    if (isBoolean(_ai)) {
      throw new Error(
        'Invalid AI configuration: true is not allowed, use an object with adapter configuration or false to disable AI',
      )
    }
    if (_ai === 'disabled') {
      return undefined
    }
    if (_ai === 'auto') {
      return await detectAI()
    }
    return _ai
  }

  /**
   * Helper function to merge shared options with module-specific options
   */
  function moduleopts<T>(
    value: Omit<T, keyof SharedVirtualModuleOptions> & Partial<Record<keyof SharedVirtualModuleOptions, never>>,
  ): SharedVirtualModuleOptions & T {
    const isAIAvailable = !!ai
    return {
      rpcEnabled,
      isAIAvailable,
      ai,
      assetsDir,
      get likec4() { return formalRuntime ?? likec4 },
      logger,
      ...value,
    }
  }

  /**
   * Returns a function that detects changes in the projects data
   * @returns true if the projects data has changed, false otherwise
   */
  const projectsChangeDetector = () => {
    const selectDataToCompare = map((p) => ({
      id: p.id,
      title: p.title,
      folder: p.folder.toString(),
      landingPage: p.config.landingPage,
    })) satisfies (data: ProjectsData) => any
    let _last: any
    return <T extends ProjectsData>(update: T): boolean => {
      const _next = selectDataToCompare(update)
      // Initialize _last on first call
      _last ??= _next
      if (isDeepEqual(_last, _next)) {
        return false
      }
      _last = _next
      return true
    }
  }

  const mainPlugin: Plugin = {
    name: VITE_PLUGIN_LIKEC4,

    sharedDuringBuild: true,

    applyToEnvironment(env) {
      return environments ? environments.includes(env.name) : true
    },

    async configResolved(config) {
      const isDev = rpcEnabled = config.command === 'serve'

      if (pluginOpts.languageServices) {
        likec4 = pluginOpts.languageServices
      } else {
        const watch = shouldDisposeOnStop = isDev && (pluginOpts.watch ?? true)

        const instance = await fromWorkspace(pluginOpts.workspace ?? config.root, {
          manualLayouts: true,
          graphviz: pluginOpts.graphviz ?? 'wasm',
          configureLogger: 'console',
          logLevel: pluginOpts.logLevel ?? 'warning',
          printErrors: pluginOpts.printErrors ?? true,
          throwIfInvalid: pluginOpts.throwIfInvalid ?? false,
          watch,
        })

        likec4 = instance.languageServices
      }
      assetsDir = likec4.workspaceUri.fsPath

      // Initialize AI only if RPC is enabled
      if (rpcEnabled) {
        ai = await initAI()
      }
    },

    resolveId: {
      filter: {
        id: /^likec4:/,
      },
      handler(id) {
        for (const module of projectVirtuals) {
          const projectId = module.matches(id)
          if (projectId) {
            return module.virtualId(projectId)
          }
        }
        for (const module of virtuals) {
          if (module.id === id) {
            return module.virtualId
          }
        }
        return null
      },
    },

    load: {
      filter: {
        id: /likec4:plugin/,
      },
      async handler(id) {
        for (const module of projectVirtuals) {
          const projectId = module.matches(id)
          if (projectId) {
            const project = likec4.project(projectId)
            return await module.load.call(
              this,
              moduleopts({ project }),
            )
          }
        }
        for (const module of virtuals) {
          if (module.virtualId === id) {
            const projects = likec4.projects()
            // Early return if no projects
            if (!hasAtLeast(projects, 1)) {
              return null
            }
            return await module.load.call(
              this,
              moduleopts({ projects }),
            )
          }
        }
        return null
      },
    },

    transformIndexHtml(html) {
      if (!acceptedManifest) return html
      const payload = JSON.stringify(acceptedManifest)
        .replaceAll('<', '\\u003c')
        .replaceAll('\u2028', '\\u2028')
        .replaceAll('\u2029', '\\u2029')
      return {
        html,
        tags: [{
          tag: 'script',
          children: `globalThis.__OPSX_RUNTIME__=${payload}`,
          injectTo: 'head-prepend',
        }],
      }
    },

    async configureServer(server) {
      if (!rpcEnabled) {
        return
      }
      // Enable RPC via HMR
      enablePluginRPC.call(
        this,
        moduleopts({ server }),
      )

      if (xirangChangeManifest) {
        const xirangProjectionCache = new ProjectionCache<ProjectionResponse>(200)
        const xirangBaseModelCache = new BaseModelCache(sources => fromSources(sources, { throwIfInvalid: true }))
        let acceptedFile = ''
        let acceptedRevision = 0
        let admittedFormal: Awaited<ReturnType<typeof fromSources>> | undefined
        let failureRevision = 0
        let diagnosticRevision = 0
        let refresh = Promise.resolve()
        let sourceUsers = 0
        let activeFingerprints = new Set<string>()
        const pruneSources = () => sourceUsers === 0
          ? xirangBaseModelCache.retainFingerprints(activeFingerprints)
          : Promise.resolve()
        const notify = () => server.hot.send(xirangChangeManifestChangedEvent, {})
        const reportFailure = (revision: number, issue: NonNullable<XirangRuntimeManifestSnapshot['refreshIssue']>) => {
          if (!acceptedManifest || revision <= acceptedRevision || revision < failureRevision) return
          failureRevision = revision
          acceptedManifest = { ...acceptedManifest, refreshIssue: issue, diagnosticRevision: ++diagnosticRevision }
          notify()
        }
        const onParentMessage = (message: unknown) => {
          if (!message || typeof message !== 'object') return
          const event = message as { type?: string; revision?: number; issue?: XirangRuntimeManifestSnapshot['refreshIssue'] }
          if (event.type === 'xirang-refresh-failed' && Number.isSafeInteger(event.revision) && typeof event.issue?.message === 'string') {
            reportFailure(event.revision!, event.issue)
          }
        }
        const loadSources = (sources: Record<string, string>, fingerprint: string) => xirangBaseModelCache.get(fingerprint, sources)
        const withSources = async <T>(read: () => Promise<T>): Promise<T> => {
          sourceUsers++
          try {
            return await read()
          } finally {
            sourceUsers--
            void pruneSources()
          }
        }
        const accept = (manifest: unknown, raw?: string) => withSources(async () => {
          assertXirangManifest(manifest)
          const revision = manifest.refreshRevision ?? 0
          const previous = acceptedManifest
          if (revision < failureRevision || (previous && revision <= acceptedRevision)) return
          let nativeModel = previous?.nativeModel
          const { snapshot, formal } = await validateRuntimeManifest<Awaited<ReturnType<typeof fromSources>>>(manifest, loadSources, previous, {
            ...(admittedFormal ? { last: admittedFormal } : {}),
            async prepare(source, fingerprint) {
              if (previous?.modelFingerprint !== fingerprint || !nativeModel) nativeModel = (await source.layoutedModel()).$data
            },
          })
          if (revision < failureRevision) return
          if (!nativeModel) throw new Error('The Xirang runtime has no admitted native model')
          // The landing model and manifest are published together; no independently hot-loaded model in the Browser.
          acceptedManifest = { ...snapshot, nativeModel, diagnosticRevision: ++diagnosticRevision, snapshotHash: publishedSnapshotHash(snapshot) }
          acceptedFile = raw ?? ''
          acceptedRevision = revision
          admittedFormal = formal
          formalRuntime = formal.languageServices
          activeFingerprints = new Set([snapshot.modelFingerprint,
            ...[snapshot.model, snapshot.candidate, ...Object.values(snapshot.changes)].flatMap(source =>
              [source?.sourceFingerprint, source?.diffSourceFingerprint].filter((value): value is string => !!value)),
          ])
          xirangProjectionCache.retainFingerprints(activeFingerprints)
          if (previous) notify()
        })
        let startupFile: string | undefined
        let degradedStartup = false
        try {
          startupFile = await fs.readFile(xirangChangeManifest, 'utf8')
          await accept(JSON.parse(startupFile), startupFile)
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error)
          try {
            // Keep startup diagnostics and independent targets available even without a readable, valid manifest file.
            await accept(await requestStartupFallback(message), startupFile)
            degradedStartup = true
          } catch (fallbackError) {
            await xirangBaseModelCache.dispose()
            throw new AggregateError([error, fallbackError], 'Unable to admit the Xirang manifest or its diagnostic fallback')
          }
        }
        process.on('message', onParentMessage)
        server.httpServer?.once('close', () => {
          process.off('message', onParentMessage)
          void xirangBaseModelCache.dispose()
        })

        server.middlewares.use('/__xirang/changes', async (req, res) => {
          try {
            if (req.method !== 'GET') {
              throw new XirangContractError(405, 'Method not allowed')
            }
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.setHeader('Cache-Control', 'no-store')
            const snapshot = acceptedManifest!
            res.setHeader(xirangSnapshotHeader, snapshot.snapshotHash!)
            res.end(JSON.stringify(snapshot))
          } catch (error) {
            const xirangError = error instanceof XirangContractError
              ? error
              : new XirangContractError(500, 'Unable to read active change manifest')
            res.statusCode = xirangError.statusCode
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: xirangError.message }))
          }
        })
        const refreshManifest = (changedPath: string, reconciling = false) => {
          if (changedPath !== xirangChangeManifest) return
          refresh = refresh.then(async () => {
            let revision = acceptedRevision + 1
            try {
              const raw = await fs.readFile(xirangChangeManifest, 'utf8')
              if (raw === acceptedFile) return
              const manifest = JSON.parse(raw) as { refreshRevision?: number }
              revision = manifest.refreshRevision ?? revision
              await accept(manifest, raw)
            } catch (error) {
              // Rechecking the same failed startup file must not replace the original diagnosis.
              if (reconciling && degradedStartup) return
              const message = error instanceof Error ? error.message : String(error)
              reportFailure(revision, { level: 'ERROR', code: 'VIEW_RUNTIME_REFRESH_FAILED', message })
              logger.error(message)
            }
          })
        }
        const notifyManifest = (changedPath: string) => refreshManifest(changedPath)
        server.watcher.add(xirangChangeManifest)
        server.watcher.on('add', notifyManifest)
        server.watcher.on('change', notifyManifest)
        refreshManifest(xirangChangeManifest, true)

        server.middlewares.use('/__xirang/contract', async (req, res) => {
          const snapshot = acceptedManifest!
          res.setHeader(xirangSnapshotHeader, snapshot.snapshotHash!)
          res.setHeader('Cache-Control', 'no-store')
          try {
            if (req.method !== 'GET') {
              throw new XirangContractError(405, 'Method not allowed')
            }
            const requestUrl = new URL(req.url ?? '/', 'http://localhost')
            const source = parseXirangContractSource(requestUrl.searchParams)
            const project = requestUrl.searchParams.get('project')
            const element = requestUrl.searchParams.get('element')
            if (!project || !element) {
              throw new XirangContractError(400, 'Missing project or element')
            }
            assertXirangProject(project, likec4.projects())
            const contract = readXirangContract(
              snapshot,
              source,
              element,
            )
            res.statusCode = contract ? 200 : 404
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.setHeader('Cache-Control', 'no-store')
            res.end(JSON.stringify(contract ?? { error: 'Contract not found' }))
          } catch (error) {
            const xirangError = error instanceof XirangContractError
              ? error
              : new XirangContractError(500, 'Unable to read Contract')
            res.statusCode = xirangError.statusCode
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: xirangError.message }))
          }
        })

        server.middlewares.use('/__xirang/export', async (req, res) => {
          const snapshot = acceptedManifest!
          res.setHeader(xirangSnapshotHeader, snapshot.snapshotHash!)
          res.setHeader(xirangDiagnosticRevisionHeader, String(snapshot.diagnosticRevision))
          res.setHeader('Cache-Control', 'no-store')
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          try {
            if (req.method !== 'GET') throw new XirangContractError(405, 'Method not allowed')
            const params = new URL(req.url ?? '/', 'http://localhost').searchParams
            const result = await withSources(() => readViewExport(snapshot, params, loadSources))
            res.end(JSON.stringify(result))
          } catch (error) {
            const xirangError = error instanceof XirangContractError
              ? error
              : new XirangContractError(500, 'Unable to export view')
            res.statusCode = xirangError.statusCode
            res.end(JSON.stringify({ error: xirangError.message }))
          }
        })

        server.middlewares.use('/__xirang/projection', async (req, res) => {
          try {
            if (req.method !== 'POST') {
              throw new XirangContractError(405, 'Method not allowed')
            }
            const chunks: Buffer[] = []
            await new Promise<void>((resolve, reject) => {
              req.on('data', (chunk: Buffer) => chunks.push(chunk))
              req.on('end', resolve)
              req.on('error', reject)
            })
            const snapshot = acceptedManifest!
            res.setHeader(xirangSnapshotHeader, snapshot.snapshotHash!)
            res.setHeader('Cache-Control', 'no-store')
            const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown
            const parsed = parseProjectionRequest(body)
            if (!parsed.ok) {
              res.statusCode = parsed.statusCode
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify({ error: parsed.message }))
              return
            }
            const project = likec4.projects()[0]!
            const result = await withSources(() => handleProjection(parsed.request, {
              readManifest: async () => JSON.stringify(snapshot),
              loadSources,
              cache: xirangProjectionCache,
              projectId: project.id,
            }))
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify(result))
          } catch (error) {
            const xirangError = error instanceof XirangContractError
              ? error
              : new XirangContractError(500, 'Unable to compute projection')
            res.statusCode = xirangError.statusCode
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: xirangError.message }))
          }
        })
      }

      if (ai) {
        logger.info(
          k.dim('enabling') + ' ' + k.magenta('AI Chat'),
        )
        const { enableAIServer } = await import('./ai/enableServer')
        enableAIServer.call(
          this,
          moduleopts({ server }),
        )
      }
      // Call when server is ready
      return () => {
        if (xirangChangeManifest) return
        const hotChannel = server.hot

        const isProjectsChange = projectsChangeDetector()

        const reloadModule = async (id: string): Promise<boolean> => {
          const md = server.moduleGraph.getModuleById(id)
          if (!md || md.importers.size === 0) {
            return false
          }
          try {
            await server.reloadModule(md)
            return true
          } catch (err) {
            logger.error(loggable(err))
            return false
          }
        }

        const hasErrors = () => {
          const [error] = likec4.getErrors()
          if (!error) {
            return false
          }
          try {
            hotChannel.send({
              type: 'error',
              err: {
                name: 'LikeC4ValidationError',
                ...splitErrorMessage(error.message),
                plugin: 'vite-plugin-likec4',
                loc: {
                  file: error.sourceFsPath,
                  line: error.line,
                  column: error.range.start.character + 1,
                },
              },
            })
            logger.trace(
              k.dim('sent LikeC4ValidationError'),
            )
          } catch (err) {
            logger.error(loggable(err))
          }
          return true
        }

        const reloadProjects = async () => {
          const projects = likec4.projects()
          // Update on project data change?
          if (isProjectsChange(projects)) {
            logger.trace(
              k.dim('onProjectsUpdate - change detected'),
            )
            await reloadModule(projectsModule.virtualId)
            await reloadModule(iconsModule.virtualId)
            await reloadModule(modelModule.virtualId)
            if (projects.length > 1) {
              await reloadModule(projectsOverviewModule.virtualId)
            }
          } else {
            logger.trace(
              k.dim('onProjectsUpdate - no change'),
            )
          }
        }
        likec4.projectsManager.onProjectsUpdate(
          pDebounce(reloadProjects, 100),
        )

        likec4.builder.onModelParsed(onModelParsedBatched(async (projects) => {
          if (hasErrors()) {
            return
          }
          for (const projectId of projects) {
            logger.trace(
              k.dim('onModelParsed project') + ' ' + k.cyan(projectId),
            )
            for (const projectModule of hmrProjectVirtuals) {
              await reloadModule(projectModule.virtualId(projectId))
            }
          }
        }))
      }
    },

    async buildEnd() {
      if (shouldDisposeOnStop) {
        await likec4.dispose()
      }
    },
  }

  return [
    iconBundlePlugin({
      environments: environments ? [environments].flat() : undefined,
      workspace: pluginOpts.workspace ?? pluginOpts.languageServices?.workspacePath,
    }),
    mainPlugin,
  ]
}

function onModelParsedBatched(
  callback: (projects: ReadonlySet<ProjectId>) => Promise<void>,
): (project: ProjectId) => void {
  return funnel(
    (accumulator: Set<ProjectId>) => {
      callback(accumulator).catch((error) => {
        logger.error(loggable(error))
      })
    },
    {
      reducer: (accumulator, project: ProjectId) => {
        accumulator ??= new Set<ProjectId>()
        accumulator.add(project)
        return accumulator
      },
      triggerAt: 'end',
      minQuietPeriodMs: 130,
      maxBurstDurationMs: 500,
    },
  ).call
}

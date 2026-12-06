import { LikeC4Model } from '@likec4/core/model'
import { LikeC4ModelProvider, useXirangViewSources } from '@likec4/diagram'
import { useStore } from '@nanostores/react'
import { atom, type ReadableAtom } from 'nanostores'
import { type PropsWithChildren, useMemo } from 'react'
import { LikeC4ModelDataContextProvider } from './safeCtx'

export function LikeC4ModelContext(
  { likec4model, children }: PropsWithChildren<{
    likec4model: ReadableAtom<LikeC4Model.Layouted> | undefined
  }>,
) {
  const { manifest } = useXirangViewSources()
  const data = manifest?.nativeModel
  const modelStore = useMemo(() => data ? atom(LikeC4Model.create(data)) : likec4model, [data, likec4model])
  if (!modelStore) return null
  return <ModelProvider modelStore={modelStore}>{children}</ModelProvider>
}

function ModelProvider({ modelStore, children }: PropsWithChildren<{ modelStore: ReadableAtom<LikeC4Model.Layouted> }>) {
  const model = useStore(modelStore)

  return (
    <LikeC4ModelDataContextProvider value={modelStore}>
      <LikeC4ModelProvider likec4model={model}>
        {children}
      </LikeC4ModelProvider>
    </LikeC4ModelDataContextProvider>
  )
}

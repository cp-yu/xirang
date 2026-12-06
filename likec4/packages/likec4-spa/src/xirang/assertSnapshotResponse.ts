import { XirangSnapshotMismatch } from '@likec4/diagram'
import { xirangSnapshotHeader } from '@likec4/vite-plugin/protocol'

/** A successful or absent resource can only be applied to the snapshot it came from. */
export function assertSnapshotResponse(response: Response, expected: string | undefined): void {
  if (expected === undefined) return
  const actual = response.headers.get(xirangSnapshotHeader)
  if (actual === null) throw new Error('Missing Semantic Browser snapshot hash')
  if (actual !== expected) throw new XirangSnapshotMismatch()
}

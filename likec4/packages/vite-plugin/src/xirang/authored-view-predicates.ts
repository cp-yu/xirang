import type { AdhocViewPredicate } from '@likec4/core/compute-view'

/** Native relationship computation can synthesize containers above exact includes. Exclude only
 * those ancestors: excluding all out-of-scope refs also drops edges aggregated to visible nodes. */
export function boundedAuthoredPredicates(
  includes: Array<{ ref: { model: string } }>,
  allowed: ReadonlySet<string>,
): AdhocViewPredicate[] {
  const excluded = new Set<string>()
  for (const { ref: { model } } of includes) {
    let ancestor = model
    for (let split = ancestor.lastIndexOf('.'); split > 0; split = ancestor.lastIndexOf('.')) {
      ancestor = ancestor.slice(0, split)
      if (!allowed.has(ancestor)) excluded.add(ancestor)
    }
  }
  return [{ include: includes }, ...(excluded.size > 0
    ? [{ exclude: [...excluded].map(model => ({ ref: { model } })) }]
    : [])]
}

/**
 * useFuzzy.ts — tiny subsequence fuzzy matcher.
 *
 * No dependency, no index — just a scored subsequence match good enough for a
 * command palette of dozens-to-hundreds of items. Contiguous runs and word-start
 * hits score higher, so "np" finds "New Project" above "Open Panel". Pure
 * function; the composable only memoises it against a reactive query.
 */

import { computed, type ComputedRef, type Ref, unref } from 'vue'

export interface FuzzyMatch<T> {
  readonly item: T
  readonly score: number
  readonly indices: ReadonlyArray<number>
}

export function fuzzyScore(query: string, target: string): { score: number; indices: number[] } | null {
  const q = query.toLowerCase()
  const t = target.toLowerCase()
  if (q.length === 0) return { score: 1, indices: [] }

  const indices: number[] = []
  let score = 0
  let qi = 0
  let prevMatch = -2

  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] !== q[qi]) continue
    indices.push(ti)
    // reward adjacency and word boundaries — the feel of a good palette.
    if (ti === prevMatch + 1) score += 3
    else score += 1
    if (ti === 0 || t[ti - 1] === ' ' || t[ti - 1] === '-' || t[ti - 1] === '/') score += 2
    prevMatch = ti
    qi++
  }

  if (qi < q.length) return null
  // shorter targets, all else equal, rank higher.
  return { score: score - target.length * 0.01, indices }
}

export function useFuzzy<T>(
  items: Ref<ReadonlyArray<T>> | ReadonlyArray<T>,
  query: Ref<string> | string,
  toText: (item: T) => string,
): ComputedRef<ReadonlyArray<FuzzyMatch<T>>> {
  return computed(() => {
    const q = unref(query)
    const list = unref(items)
    const matches: FuzzyMatch<T>[] = []
    for (const item of list) {
      const result = fuzzyScore(q, toText(item))
      if (result) matches.push({ item, score: result.score, indices: result.indices })
    }
    return matches.sort((a, b) => b.score - a.score)
  })
}

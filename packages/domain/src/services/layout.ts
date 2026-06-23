/**
 * layout.ts — pure ordering operations.
 *
 * The editor reorders blocks and collection members constantly; rather than
 * scatter array surgery through the UI, every move is one named, total,
 * immutable function here. Each returns a new array — never splices in place —
 * so the reactive layer can diff old against new for animation (see @cargo/motion).
 */

import { type Block } from '../entities/block'
import { fail, ok, type Result } from '../shared/result'

/** Move the item at `from` to `to`, returning a new array. Bounds-checked. */
export function move<T>(
  items: ReadonlyArray<T>,
  from: number,
  to: number,
): Result<ReadonlyArray<T>> {
  if (!inRange(from, items.length) || !inRange(to, items.length)) {
    return fail('OUT_OF_RANGE', `Index out of range for length ${items.length}.`)
  }
  if (from === to) return ok(items)
  const next = [...items]
  const [moved] = next.splice(from, 1)
  if (moved === undefined) return fail('OUT_OF_RANGE', 'Nothing to move.')
  next.splice(to, 0, moved)
  return ok(next)
}

export function insertAt<T>(
  items: ReadonlyArray<T>,
  index: number,
  item: T,
): ReadonlyArray<T> {
  const clamped = Math.max(0, Math.min(index, items.length))
  return [...items.slice(0, clamped), item, ...items.slice(clamped)]
}

export function removeAt<T>(
  items: ReadonlyArray<T>,
  index: number,
): ReadonlyArray<T> {
  if (!inRange(index, items.length)) return items
  return items.filter((_, i) => i !== index)
}

/** Replace by identity — used to commit a block edit without reordering. */
export function replaceBlock(
  blocks: ReadonlyArray<Block>,
  next: Block,
): ReadonlyArray<Block> {
  return blocks.map((b) => (b.id === next.id ? next : b))
}

function inRange(index: number, length: number): boolean {
  return Number.isInteger(index) && index >= 0 && index < length
}

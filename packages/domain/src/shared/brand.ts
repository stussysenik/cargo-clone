/**
 * brand.ts — nominal typing on top of structural TypeScript.
 *
 * A `SiteId` and a `ProjectId` are both strings at runtime, but the compiler
 * treats them as incompatible so you can never pass one where the other is
 * expected. IDs are minted through a single injectable `IdSource`, keeping the
 * domain pure: nothing here calls `crypto` or `Date` directly.
 */

declare const brand: unique symbol

export type Brand<T, B extends string> = T & { readonly [brand]: B }

/** Strongly-typed identifiers. Same runtime shape, distinct compile-time types. */
export type SiteId = Brand<string, 'SiteId'>
export type PageId = Brand<string, 'PageId'>
export type ProjectId = Brand<string, 'ProjectId'>
export type CollectionId = Brand<string, 'CollectionId'>
export type MediaId = Brand<string, 'MediaId'>
export type BlockId = Brand<string, 'BlockId'>

/** A monotonic-ish creation timestamp, branded so it can't be plain arithmetic. */
export type Timestamp = Brand<number, 'Timestamp'>

/**
 * The single seam where impurity (randomness, clock) is injected. The app wires
 * a real implementation; tests pass a deterministic counter. The domain itself
 * stays a pure function of its inputs.
 */
export interface IdSource {
  readonly next: () => string
  readonly now: () => number
}

export const brandId = <B extends string>(raw: string): Brand<string, B> =>
  raw as Brand<string, B>

export const stamp = (n: number): Timestamp => n as Timestamp

/** Default browser/node implementation — used at the edge, never inside logic. */
export const systemIdSource: IdSource = {
  next: () => globalThis.crypto.randomUUID(),
  now: () => Date.now(),
}

/**
 * types.ts — the type layer.
 *
 * Derives the entire type surface *from the values*, so the types can never
 * drift from what actually ships. Template-literal types turn token keys into
 * CSS custom-property names at compile time; `DeepReadonly` enforces the
 * immutability the runtime already practises.
 */

import type {
  duration,
  easing,
  fontSize,
  radius,
  space,
} from './primitives'
import type { SemanticTheme } from './semantic'

/** Recursively immutable — the philosophy made checkable. */
export type DeepReadonly<T> = T extends (infer U)[]
  ? ReadonlyArray<DeepReadonly<U>>
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T

/** Key unions, derived — never hand-maintained. */
export type SpaceKey = keyof typeof space
export type FontSizeKey = keyof typeof fontSize
export type RadiusKey = keyof typeof radius
export type DurationKey = keyof typeof duration
export type EasingKey = keyof typeof easing

/** Flatten the semantic theme into dot-paths: `surface.canvas`, `ink.muted`… */
type Leaves<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string
    ? `${Prefix}${K}`
    : Leaves<T[K], `${Prefix}${K}.`>
}[keyof T & string]

export type SemanticPath = Leaves<SemanticTheme>

/** The naming convention, encoded once as a type. `--cg-` is the namespace. */
export type CssVarName<Path extends string> =
  `--cg-${ReplaceDot<Path>}`

type ReplaceDot<S extends string> = S extends `${infer H}.${infer T}`
  ? `${H}-${ReplaceDot<T>}`
  : S

/** A resolved CSS variable reference, e.g. `var(--cg-surface-canvas)`. */
export type CssVarRef<Path extends string> = `var(${CssVarName<Path>})`

/** Branded unit strings so a px value can't be passed where a rem is wanted. */
declare const unitBrand: unique symbol
export type Unit<U extends string> = string & { readonly [unitBrand]: U }
export type Rem = Unit<'rem'>
export type Ms = Unit<'ms'>

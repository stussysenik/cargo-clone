/**
 * emit.ts — the functions.
 *
 * Pure, total, referentially-transparent transforms over the frozen token
 * graph. No file above this one runs code; this is where data becomes CSS.
 * Each function takes tokens in and returns a string/object out — same input,
 * same output, no I/O, no mutation.
 */

import { primitives } from './primitives'
import { type SemanticTheme, type ThemeName, themes } from './semantic'
import type { CssVarName, CssVarRef } from './types'

/** Walk a nested string-record into `[dot.path, value]` pairs. Pure recursion. */
function flatten(
  node: Readonly<Record<string, unknown>>,
  prefix = '',
): ReadonlyArray<readonly [string, string]> {
  return Object.entries(node).flatMap(([key, value]) => {
    const path = prefix === '' ? key : `${prefix}.${key}`
    return typeof value === 'string'
      ? [[path, value] as const]
      : flatten(value as Record<string, unknown>, path)
  })
}

/** `surface.canvas` → `--cg-surface-canvas`. The naming convention, executable. */
export function toCssVarName(path: string): string {
  return `--cg-${path.replace(/\./g, '-')}`
}

/**
 * Typed accessor: `cssVar('surface.canvas')` → `'var(--cg-surface-canvas)'`,
 * with the literal return type carried through. This is what components import.
 */
export function cssVar<P extends string>(path: P): CssVarRef<P> {
  return `var(${toCssVarName(path) as CssVarName<P>})` as CssVarRef<P>
}

/** Emit one theme's semantic roles as a sorted block of `--cg-*` declarations. */
export function emitThemeVars(theme: SemanticTheme): string {
  // A SemanticTheme has known keys, not an index signature; assert into the
  // structural record `flatten` walks.
  return flatten(theme as unknown as Readonly<Record<string, unknown>>)
    .map(([path, value]) => `  ${toCssVarName(path)}: ${value};`)
    .sort()
    .join('\n')
}

/** Emit the primitive scales (space, radius, motion…) once, theme-independent. */
export function emitPrimitiveVars(): string {
  const groups: ReadonlyArray<readonly [string, Readonly<Record<string, string>>]> = [
    ['space', primitives.space],
    ['radius', primitives.radius],
    ['font-size', primitives.fontSize],
    ['leading', primitives.leading],
    ['tracking', primitives.tracking],
    ['duration', primitives.duration],
    ['easing', primitives.easing],
    ['shadow', primitives.shadow],
  ]
  return groups
    .flatMap(([name, scale]) =>
      Object.entries(scale).map(([key, value]) => `  --cg-${name}-${key}: ${value};`),
    )
    .join('\n')
}

/**
 * Produce the full stylesheet: `:root` carries primitives + the default theme,
 * and each theme also gets a `[data-theme="…"]` selector for runtime switching.
 */
export function emitStylesheet(defaultTheme: ThemeName = 'noir'): string {
  const root = themes[defaultTheme]
  const themeBlocks = (Object.entries(themes) as [ThemeName, SemanticTheme][])
    .map(
      ([name, theme]) =>
        `[data-theme="${name}"] {\n${emitThemeVars(theme)}\n}`,
    )
    .join('\n\n')

  return [
    `:root {\n${emitPrimitiveVars()}\n\n${emitThemeVars(root)}\n}`,
    themeBlocks,
  ].join('\n\n')
}

/** Shape the primitive scales into the object UnoCSS expects under `theme`. */
export function toUnoTheme() {
  return {
    colors: {
      // Semantic roles resolve through CSS vars so utilities follow the theme.
      surface: varGroup('surface', themes.noir.surface),
      ink: varGroup('ink', themes.noir.ink),
      line: varGroup('line', themes.noir.line),
      accent: varGroup('accent', themes.noir.accent),
      signal: varGroup('signal', themes.noir.signal),
    },
    spacing: primitives.space,
    borderRadius: primitives.radius,
    fontFamily: primitives.fontFamily,
    fontSize: primitives.fontSize,
    fontWeight: primitives.fontWeight,
    lineHeight: primitives.leading,
    letterSpacing: primitives.tracking,
    boxShadow: primitives.shadow,
    zIndex: primitives.zIndex,
    breakpoints: primitives.breakpoint,
    // Both the `transition*` keys and the bare `duration`/`easing` keys are set:
    // preset-wind's `duration-*` / `ease-*` rules read the latter.
    duration: primitives.duration,
    easing: primitives.easing,
    transitionDuration: primitives.duration,
    transitionTimingFunction: primitives.easing,
  } as const
}

/** Map a semantic group to `var(--cg-*)` refs so utilities are theme-reactive. */
function varGroup(
  group: string,
  source: Readonly<Record<string, string>>,
): Readonly<Record<string, string>> {
  return Object.fromEntries(
    Object.keys(source).map((key) => [key, `var(--cg-${group}-${key})`]),
  )
}

/**
 * semantic.ts — meaning assigned to raw material.
 *
 * Every value here is a *reference* into `primitives`, never a literal. This is
 * the only place roles ("surface", "ink", "line") are bound to material, so a
 * rebrand is a diff in one file. Two themes ship: `noir` (cinematic dark, the
 * default) and `bone` (editorial light). Both satisfy the same `SemanticTheme`
 * shape, which guarantees a theme can never be partially defined.
 */

import { palette } from './primitives'

/** The role contract every theme must fill — structural, not material. */
export interface SemanticTheme {
  readonly surface: {
    readonly canvas: string
    readonly raised: string
    readonly sunken: string
    readonly inverse: string
  }
  readonly ink: {
    readonly strong: string
    readonly base: string
    readonly muted: string
    readonly faint: string
    readonly onAccent: string
    readonly inverse: string
  }
  readonly line: {
    readonly hairline: string
    readonly subtle: string
    readonly strong: string
  }
  readonly accent: {
    readonly base: string
    readonly hover: string
    readonly muted: string
    readonly contrast: string
  }
  readonly signal: {
    readonly positive: string
    readonly caution: string
    readonly critical: string
  }
}

export const noir = {
  surface: {
    canvas: palette.ink[900],
    raised: palette.ink[800],
    sunken: palette.ink[0],
    inverse: palette.bone[25],
  },
  ink: {
    strong: palette.ink[25],
    base: palette.ink[100],
    muted: palette.ink[300],
    faint: palette.ink[400],
    onAccent: palette.bone[25],
    inverse: palette.ink[900],
  },
  line: {
    hairline: 'rgba(251,251,249,0.08)',
    subtle: 'rgba(251,251,249,0.14)',
    strong: 'rgba(251,251,249,0.28)',
  },
  accent: {
    base: palette.accent[300],
    hover: palette.accent[100],
    muted: palette.accent[700],
    contrast: palette.ink[900],
  },
  signal: palette.signal,
} as const satisfies SemanticTheme

export const bone = {
  surface: {
    canvas: palette.bone[25],
    raised: palette.bone[50],
    sunken: palette.bone[100],
    inverse: palette.ink[900],
  },
  ink: {
    strong: palette.ink[900],
    base: palette.ink[700],
    muted: palette.ink[400],
    faint: palette.ink[300],
    onAccent: palette.bone[25],
    inverse: palette.bone[25],
  },
  line: {
    hairline: 'rgba(10,10,11,0.08)',
    subtle: 'rgba(10,10,11,0.14)',
    strong: 'rgba(10,10,11,0.24)',
  },
  accent: {
    base: palette.accent[500],
    hover: palette.accent[700],
    muted: palette.accent[100],
    contrast: palette.bone[25],
  },
  signal: palette.signal,
} as const satisfies SemanticTheme

/** The shipped theme registry. `noir` is the default cinematic mode. */
export const themes = { noir, bone } as const

export type ThemeName = keyof typeof themes
export const DEFAULT_THEME: ThemeName = 'noir'

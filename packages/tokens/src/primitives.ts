/**
 * primitives.ts — the raw material.
 *
 * Context-free values only. No primitive references another; nothing here knows
 * what it is *for*. Semantics live one layer up in `semantic.ts`. Everything is
 * frozen at the type level via `as const` so the entire token graph is immutable
 * and literal-typed end to end.
 *
 *   primitives ─▶ semantic ─▶ component
 */

/** Reference palette — perceptually-spaced neutrals plus a single restrained accent. */
export const palette = {
  ink: {
    0: '#000000',
    900: '#0a0a0b',
    800: '#121214',
    700: '#1b1b1f',
    600: '#2a2a30',
    500: '#3d3d45',
    400: '#5a5a64',
    300: '#8a8a93',
    200: '#b8b8bf',
    100: '#dedee2',
    50: '#f2f2f0',
    25: '#fbfbf9',
  },
  bone: {
    900: '#1a1814',
    100: '#ece7df',
    50: '#f4f0e9',
    25: '#faf7f2',
  },
  accent: {
    // A muted oxidised copper — luxury without loudness.
    700: '#5e4632',
    500: '#9a6f4e',
    300: '#c79a78',
    100: '#e8d3c0',
  },
  signal: {
    positive: '#3f6b52',
    caution: '#9a7d3f',
    critical: '#8a3f3f',
  },
} as const

/** Modular spacing scale — a perfect-fourth-ish rhythm in rem. */
export const space = {
  0: '0',
  px: '0.0625rem',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.5rem',
  6: '2rem',
  7: '3rem',
  8: '4rem',
  9: '6rem',
  10: '8rem',
  11: '12rem',
} as const

/** Type scale — editorial, with generous display sizes for cinematic headers. */
export const fontSize = {
  xs: '0.75rem',
  sm: '0.8125rem',
  base: '1rem',
  md: '1.125rem',
  lg: '1.375rem',
  xl: '1.75rem',
  '2xl': '2.5rem',
  '3xl': '3.75rem',
  '4xl': '5.5rem',
  '5xl': '8rem',
} as const

export const fontFamily = {
  sans: "'Inter Tight', ui-sans-serif, system-ui, sans-serif",
  serif: "'Newsreader', ui-serif, Georgia, serif",
  mono: "'JetBrains Mono', ui-monospace, 'SF Mono', monospace",
} as const

export const fontWeight = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
} as const

export const leading = {
  none: '1',
  tight: '1.08',
  snug: '1.25',
  normal: '1.5',
  relaxed: '1.7',
} as const

export const tracking = {
  tighter: '-0.04em',
  tight: '-0.02em',
  normal: '0',
  wide: '0.04em',
  widest: '0.18em',
} as const

export const radius = {
  none: '0',
  xs: '0.125rem',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '1rem',
  full: '999px',
} as const

/** Soft, diffuse shadows — light handled like a film gaffer, never harsh. */
export const shadow = {
  none: 'none',
  sheet: '0 1px 2px rgba(10,10,11,0.04), 0 8px 24px rgba(10,10,11,0.06)',
  lift: '0 2px 8px rgba(10,10,11,0.08), 0 24px 64px rgba(10,10,11,0.12)',
  inset: 'inset 0 0 0 1px rgba(10,10,11,0.06)',
} as const

/** Cinematic motion — slow, eased, deliberate. Durations in ms-as-string. */
export const duration = {
  instant: '0ms',
  fast: '160ms',
  base: '280ms',
  slow: '520ms',
  cinematic: '900ms',
} as const

export const easing = {
  // Custom curves tuned for "silent luxury": settle, don't bounce.
  standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
  entrance: 'cubic-bezier(0.16, 1, 0.3, 1)',
  exit: 'cubic-bezier(0.7, 0, 0.84, 0)',
  linear: 'linear',
} as const

export const zIndex = {
  base: '0',
  raised: '10',
  sticky: '100',
  overlay: '1000',
  modal: '1100',
  toast: '1200',
} as const

export const breakpoint = {
  sm: '40rem',
  md: '52rem',
  lg: '64rem',
  xl: '80rem',
  '2xl': '100rem',
} as const

/** The single frozen primitive graph. */
export const primitives = {
  palette,
  space,
  fontSize,
  fontFamily,
  fontWeight,
  leading,
  tracking,
  radius,
  shadow,
  duration,
  easing,
  zIndex,
  breakpoint,
} as const

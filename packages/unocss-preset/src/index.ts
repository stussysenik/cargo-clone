/**
 * @cargo/unocss-preset — the layered styling engine, as one preset.
 *
 *   Pico            classless semantic base for bare HTML
 *     ⊕ pico-bridge remaps Pico's vars onto our tokens
 *     ⊕ UnoCSS      atomic engine + attributify, theme driven by @cargo/tokens
 *     ⊕ shortcuts   Tachyons-style + cinematic component vocabulary
 *     ⊕ CVA         (in @cargo/ui) stateful component variants on top
 *
 * No layer fights another: each owns a tier (base → utilities → components).
 */

import { emitStylesheet, toUnoTheme } from '@cargo/tokens'
import type { Preset } from 'unocss'
import { PICO_BRIDGE } from './pico-bridge'
import { shortcuts } from './shortcuts'

export interface CargoPresetOptions {
  /** Default theme baked into `:root`. Runtime switching still works via attrs. */
  readonly defaultTheme?: 'noir' | 'bone'
}

/**
 * The Cargo UnoCSS preset. Carries the token theme, the emitted CSS-variable
 * stylesheet (so utilities and Pico share one source of truth), the Pico bridge,
 * and the shortcut vocabulary. Drop it into `presets: [...]` after `presetWind`.
 */
export function presetCargo(options: CargoPresetOptions = {}): Preset {
  const { defaultTheme = 'noir' } = options
  return {
    name: '@cargo/unocss-preset',
    theme: toUnoTheme(),
    shortcuts,
    preflights: [
      // 1 — token variables (primitives + themes) as the foundation.
      { getCSS: () => emitStylesheet(defaultTheme) },
      // 2 — Pico inherits those tokens.
      { getCSS: () => PICO_BRIDGE },
      // 3 — a few house defaults Pico doesn't cover.
      { getCSS: () => HOUSE_BASE },
    ],
    rules: [
      // Token-aware tracking/leading utilities beyond the scale presets.
      [/^track-(tighter|tight|normal|wide|widest)$/, ([, k]) => ({ 'letter-spacing': `var(--cg-tracking-${k})` })],
      [/^lead-(none|tight|snug|normal|relaxed)$/, ([, k]) => ({ 'line-height': `var(--cg-leading-${k})` })],
    ],
  }
}

const HOUSE_BASE = `
* { -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
html { scroll-behavior: smooth; }
body { background: var(--cg-surface-canvas); color: var(--cg-ink-base); }
::selection { background: var(--cg-accent-base); color: var(--cg-accent-contrast); }
[hidden] { display: none !important; }
`.trim()

export { PICO_BRIDGE } from './pico-bridge'
export { shortcuts } from './shortcuts'

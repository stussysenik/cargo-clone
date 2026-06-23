/**
 * colorway.ts — a project's chosen palette pairing.
 *
 * Fashion and industrial-design portfolios are colour-led, so a project carries
 * an explicit foreground/background pairing validated as hex. The value object
 * also computes a naive relative luminance so the UI can pick legible ink without
 * a round-trip to the design system.
 */

import { fail, ok, type Result } from '../shared/result'

export interface Colorway {
  readonly background: string
  readonly foreground: string
}

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i

function isHex(value: string): boolean {
  return HEX.test(value.trim())
}

export const Colorway = {
  make(background: string, foreground: string): Result<Colorway> {
    if (!isHex(background)) {
      return fail('INVALID_COLOR', `"${background}" is not a valid hex colour.`, 'background')
    }
    if (!isHex(foreground)) {
      return fail('INVALID_COLOR', `"${foreground}" is not a valid hex colour.`, 'foreground')
    }
    return ok({
      background: background.trim().toLowerCase(),
      foreground: foreground.trim().toLowerCase(),
    })
  },

  /** Relative luminance in [0,1]; used to decide light-on-dark vs dark-on-light. */
  luminance(hex: string): number {
    const { r, g, b } = expand(hex)
    const lin = (c: number): number => {
      const s = c / 255
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  },

  isDark(hex: string): boolean {
    return Colorway.luminance(hex) < 0.4
  },
} as const

function expand(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  return {
    r: Number.parseInt(full.slice(0, 2), 16),
    g: Number.parseInt(full.slice(2, 4), 16),
    b: Number.parseInt(full.slice(4, 6), 16),
  }
}

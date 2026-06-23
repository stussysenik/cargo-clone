/**
 * aspect-ratio.ts — a media proportion as a first-class value.
 *
 * Cargo layouts live and die by proportion, so the ratio is modelled, not left
 * as two loose numbers. Named cinematic presets sit alongside arbitrary ratios,
 * and a `Result` factory keeps degenerate values (zero, negative) unrepresentable.
 */

import { fail, ok, type Result } from '../shared/result'

export interface AspectRatio {
  readonly w: number
  readonly h: number
}

/** Curated presets — the proportions a cinematic portfolio actually reaches for. */
export const RATIO_PRESETS = {
  square: { w: 1, h: 1 },
  portrait: { w: 4, h: 5 },
  classic: { w: 4, h: 3 },
  photo: { w: 3, h: 2 },
  wide: { w: 16, h: 9 },
  cinema: { w: 2.39, h: 1 },
  editorial: { w: 5, h: 7 },
} as const satisfies Record<string, AspectRatio>

export type RatioPreset = keyof typeof RATIO_PRESETS

export const AspectRatio = {
  make(w: number, h: number): Result<AspectRatio> {
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) {
      return fail('INVALID_ASPECT_RATIO', 'Width and height must be positive numbers.')
    }
    return ok({ w, h })
  },

  preset(name: RatioPreset): AspectRatio {
    return RATIO_PRESETS[name]
  },

  /** Decimal ratio for `aspect-ratio` CSS / layout maths. */
  decimal(ratio: AspectRatio): number {
    return ratio.w / ratio.h
  },

  /** CSS-ready string, e.g. `16 / 9`. */
  toCss(ratio: AspectRatio): string {
    return `${ratio.w} / ${ratio.h}`
  },
} as const

/**
 * uno.config.ts — the styling stack assembled.
 *
 * Order is the architecture: `presetWind3` supplies the atomic engine and
 * Tailwind/Tachyons-lineage utilities, `presetAttributify` enables attribute
 * styling (`<div text="ink-muted sm">`), and `presetCargo` lays the token theme,
 * Pico bridge and house shortcuts on top. Components add stateful variants via
 * CVA. No layer overwrites another — each owns its tier.
 */

import { defineConfig, presetAttributify, presetWind3 } from 'unocss'
import { presetCargo } from '@cargo/unocss-preset'

export default defineConfig({
  presets: [
    presetWind3(),
    presetAttributify(),
    presetCargo({ defaultTheme: 'noir' }),
  ],
  // Scan the workspace packages too, so @cargo/ui's classes are generated.
  content: {
    pipeline: {
      include: [
        /\.(vue|ts)($|\?)/,
        '../../packages/ui/src/**/*.{vue,ts}',
        '../../packages/unocss-preset/src/**/*.ts',
      ],
    },
  },
})

/**
 * @cargo/ui — the cinematic component kit.
 *
 * Three tiers, mirroring the styling layers:
 *   layout/      structural primitives (Stack, Row, Grid, Frame)
 *   primitives/  styled atoms with CVA variants (Button, Text, Badge, inputs)
 *   overlay/     composed surfaces (Dialog, CommandPalette, DevPanel)
 *
 * Variant matrices (the `variants/` data) and composables are re-exported so the
 * app can author commands, theme switches and motion swaps without reaching into
 * subpaths.
 */

// layout
export { default as Stack } from './layout/Stack.vue'
export { default as Row } from './layout/Row.vue'
export { default as Grid } from './layout/Grid.vue'
export { default as Frame } from './layout/Frame.vue'

// primitives
export { default as Button } from './primitives/Button.vue'
export { default as Text } from './primitives/Text.vue'
export { default as Badge } from './primitives/Badge.vue'
export { default as Kbd } from './primitives/Kbd.vue'
export { default as Switch } from './primitives/Switch.vue'
export { default as Slider } from './primitives/Slider.vue'
export { default as Field } from './primitives/Field.vue'

// overlay
export { default as Dialog } from './overlay/Dialog.vue'
export { default as CommandPalette } from './overlay/CommandPalette.vue'
export { default as DevPanel } from './overlay/DevPanel.vue'

// variant data (for documentation surfaces like the component lab)
export { button, type ButtonVariants } from './variants/button'
export { text, type TextVariants } from './variants/text'
export { badge, type BadgeVariants } from './variants/badge'
export { cva, cx, type VariantProps } from './cva'

// command contract
export { type Command, commandHaystack } from './overlay/command'

// composables
export { useFuzzy, fuzzyScore, type FuzzyMatch } from './composables/useFuzzy'
export { useHotkey } from './composables/useHotkey'
export { useTheme, type ThemeName } from './composables/useTheme'
export { useMotion, vMotion } from './composables/useMotion'

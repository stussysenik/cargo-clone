/**
 * button.ts — Button styling as data.
 *
 * No JSX, no template — just the variant matrix. The component in
 * `primitives/Button.vue` is a thin shell that applies this and forwards events.
 * Read this file alone and you know every visual state a button can be in.
 */

import { cva, type VariantProps } from '../cva'

export const button = cva(
  'row center gap-2 cursor-pointer select-none border-0 will-fade ' +
    'font-sans tracking-tight rounded-sm outline-none ' +
    'focus-visible:ring-2 focus-visible:ring-accent-base focus-visible:ring-offset-2 ' +
    'focus-visible:ring-offset-surface-canvas disabled:opacity-40 disabled:cursor-not-allowed',
  {
    variants: {
      intent: {
        primary: 'bg-accent-base text-accent-contrast hover:bg-accent-hover',
        ghost: 'bg-transparent text-ink-base hover:bg-surface-raised',
        outline: 'bg-transparent text-ink-base ring-1 ring-line-subtle hover:ring-line-strong',
        quiet: 'bg-transparent text-ink-muted hover:text-ink-strong',
        contrast: 'bg-surface-inverse text-ink-inverse hover:opacity-90',
      },
      size: {
        sm: 'h-7 px-3 text-xs',
        md: 'h-9 px-4 text-sm',
        lg: 'h-11 px-6 text-md',
      },
      block: { true: 'w-full', false: '' },
    },
    defaultVariants: { intent: 'primary', size: 'md', block: false },
  },
)

export type ButtonVariants = VariantProps<typeof button>

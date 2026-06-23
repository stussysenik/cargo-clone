/**
 * text.ts — the typographic scale as variants.
 *
 * Pairs with a polymorphic `<Text as="h1">`, so semantics (the element) and
 * style (the variant) are chosen independently — an `h2` can read as a caption,
 * a `span` as a display. This separation is what keeps headings accessible while
 * the art direction stays free.
 */

import { cva, type VariantProps } from '../cva'

export const text = cva('m-0', {
  variants: {
    variant: {
      display: 'display-1',
      'display-2': 'display-2',
      heading: 'heading',
      subhead: 'subhead',
      body: 'body',
      caps: 'caps',
      caption: 'font-sans text-sm text-ink-muted leading-snug',
      quote: 'font-serif text-xl italic leading-snug text-ink-base',
    },
    tone: {
      strong: 'text-ink-strong',
      base: 'text-ink-base',
      muted: 'text-ink-muted',
      faint: 'text-ink-faint',
      accent: 'text-accent-base',
    },
    balance: { true: 'text-balance', false: '' },
  },
  defaultVariants: { variant: 'body', balance: false },
})

export type TextVariants = VariantProps<typeof text>

/**
 * badge.ts — status pills, including the publish-status colours from the domain.
 *
 * The `status` variant intentionally mirrors `PublishStatus` in @cargo/domain so
 * a project's state renders consistently wherever it appears (gallery, editor,
 * palette). One vocabulary, surfaced as colour.
 */

import { cva, type VariantProps } from '../cva'

export const badge = cva(
  'row center gap-1 rounded-full font-medium tracking-wide uppercase whitespace-nowrap',
  {
    variants: {
      status: {
        draft: 'text-ink-muted ring-1 ring-line-subtle',
        scheduled: 'text-signal-caution ring-1 ring-signal-caution/40',
        published: 'text-signal-positive ring-1 ring-signal-positive/40',
        neutral: 'text-ink-base bg-surface-raised',
        accent: 'text-accent-contrast bg-accent-base',
      },
      size: {
        sm: 'h-5 px-2 text-[0.625rem]',
        md: 'h-6 px-2.5 text-xs',
      },
    },
    defaultVariants: { status: 'neutral', size: 'sm' },
  },
)

export type BadgeVariants = VariantProps<typeof badge>

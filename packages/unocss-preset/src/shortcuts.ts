/**
 * shortcuts.ts — the vocabulary.
 *
 * Two registers live here. First, Tachyons-style atomic aliases (`stack`, `row`,
 * `center`) for layout that reads as intent. Second, cinematic component
 * shortcuts (`frame`, `caps`, `display-1`) that bake the house style into a
 * single token — so a heading is `class="display-1"` everywhere, and restyling
 * every heading is a one-line edit here. CVA handles *stateful* variants in
 * @cargo/ui; these are the static, structural ones.
 */

import type { UserShortcuts } from 'unocss'

export const shortcuts: UserShortcuts = [
  // ── layout primitives (Tachyons lineage) ───────────────────────────────
  ['stack', 'flex flex-col'],
  ['row', 'flex flex-row items-center'],
  ['center', 'flex items-center justify-center'],
  ['between', 'flex items-center justify-between'],
  ['wrap', 'flex flex-wrap'],
  ['fill', 'w-full h-full'],
  ['absolute-fill', 'absolute inset-0'],

  // ── surfaces & lines ───────────────────────────────────────────────────
  ['frame', 'relative overflow-hidden bg-surface-raised'],
  ['sheet', 'bg-surface-raised shadow-sheet rounded-md'],
  ['hairline-b', 'border-b border-line-hairline'],
  ['hairline-t', 'border-t border-line-hairline'],
  ['ring-line', 'ring-1 ring-line-subtle'],

  // ── editorial type ─────────────────────────────────────────────────────
  ['display-1', 'font-sans text-5xl font-light tracking-tighter leading-none text-ink-strong'],
  ['display-2', 'font-sans text-4xl font-light tracking-tighter leading-none text-ink-strong'],
  ['heading', 'font-sans text-2xl font-medium tracking-tight leading-tight text-ink-strong'],
  ['subhead', 'font-serif text-lg leading-snug text-ink-base'],
  ['body', 'font-sans text-base leading-relaxed text-ink-base'],
  ['caps', 'uppercase tracking-widest text-xs font-medium text-ink-muted'],
  ['muted', 'text-ink-muted'],

  // ── motion-ready ───────────────────────────────────────────────────────
  ['will-fade', 'transition-opacity duration-base ease-standard'],
  ['will-move', 'transition-transform duration-slow ease-standard'],

  // ── regex shortcut: tachyons-style square aspect helpers ───────────────
  [/^aspect-(\d+)x(\d+)$/, ([, w, h]) => `aspect-[${w}/${h}]`],
]

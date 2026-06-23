/**
 * cva.ts — the variant authoring primitive.
 *
 * Class Variance Authority lets a component's *stateful* styling be expressed as
 * typed data: a base, a matrix of variants, and defaults. `VariantProps` then
 * derives the prop types from that data, so the component's API and its styles
 * can never disagree. We re-export through here so every variant file imports
 * from one place and `cx` (our class joiner) travels with it.
 */

import { cva, type VariantProps } from 'class-variance-authority'
import { clsx, type ClassValue } from 'clsx'

export { cva }
export type { VariantProps }

/** Class joiner. UnoCSS resolves order, so a plain clsx is correct here. */
export function cx(...inputs: ClassValue[]): string {
  return clsx(inputs)
}

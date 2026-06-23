/**
 * slug.ts — a URL-safe identifier that is *correct by construction*.
 *
 * You cannot hold a `Slug` that isn't a valid slug: the only way to obtain one
 * is through `Slug.make`, which returns a `Result`. This is the value-object
 * discipline — validation happens once, at the boundary, and the rest of the
 * codebase trusts the type.
 */

import { type Brand } from '../shared/brand'
import { fail, ok, type Result } from '../shared/result'

export type Slug = Brand<string, 'Slug'>

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MAX_LENGTH = 80

export const Slug = {
  make(raw: string): Result<Slug> {
    const candidate = raw.trim().toLowerCase()
    if (candidate.length === 0) {
      return fail('INVALID_SLUG', 'A slug cannot be empty.', 'slug')
    }
    if (candidate.length > MAX_LENGTH) {
      return fail('INVALID_SLUG', `A slug must be ${MAX_LENGTH} characters or fewer.`, 'slug')
    }
    if (!SLUG_PATTERN.test(candidate)) {
      return fail(
        'INVALID_SLUG',
        'Use lowercase letters, numbers and single hyphens between words.',
        'slug',
      )
    }
    return ok(candidate as Slug)
  },

  /** Best-effort coercion of arbitrary text into a valid slug. Always succeeds. */
  fromText(text: string): Slug {
    const coerced = text
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, MAX_LENGTH)
    return (coerced.length > 0 ? coerced : 'untitled') as Slug
  },
} as const

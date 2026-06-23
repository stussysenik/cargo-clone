/**
 * media-asset.ts — an uploaded image/video, described not stored.
 *
 * The domain holds metadata and intent; bytes live elsewhere (a CDN, object
 * store). Keeping the asset headless means the same model serves a Nuxt render,
 * a static export, or a native app without change.
 */

import { type AspectRatio } from '../value-objects/aspect-ratio'
import { type MediaId, type Timestamp } from '../shared/brand'

export type MediaKind = 'image' | 'video'

export interface MediaAsset {
  readonly id: MediaId
  readonly kind: MediaKind
  readonly url: string
  readonly alt: string
  readonly intrinsic: AspectRatio
  readonly dominant: string
  readonly createdAt: Timestamp
}

export interface CreateMediaInput {
  readonly id: MediaId
  readonly kind: MediaKind
  readonly url: string
  readonly alt?: string
  readonly intrinsic: AspectRatio
  readonly dominant?: string
  readonly createdAt: Timestamp
}

/** Pure factory: total, deterministic given its input. No throwing, no I/O. */
export function createMedia(input: CreateMediaInput): MediaAsset {
  return {
    id: input.id,
    kind: input.kind,
    url: input.url,
    alt: input.alt ?? '',
    intrinsic: input.intrinsic,
    dominant: input.dominant ?? '#1b1b1f',
    createdAt: input.createdAt,
  }
}

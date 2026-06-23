/**
 * collection.ts — an ordered grouping of projects (a "set" / index).
 *
 * Holds references (`ProjectId[]`), never the projects themselves, so a project
 * can belong to several collections without duplication and ordering is owned in
 * exactly one place. Reordering is delegated to the layout service to keep this
 * file declarative.
 */

import { type CollectionId, type ProjectId, type Timestamp } from '../shared/brand'
import { type Slug } from '../value-objects/slug'

export type CollectionLayout = 'grid' | 'masonry' | 'index' | 'carousel' | 'list'

export interface Collection {
  readonly id: CollectionId
  readonly slug: Slug
  readonly title: string
  readonly layout: CollectionLayout
  readonly members: ReadonlyArray<ProjectId>
  readonly createdAt: Timestamp
  readonly updatedAt: Timestamp
}

export interface CreateCollectionInput {
  readonly id: CollectionId
  readonly slug: Slug
  readonly title: string
  readonly layout?: CollectionLayout
  readonly at: Timestamp
}

export function createCollection(input: CreateCollectionInput): Collection {
  return {
    id: input.id,
    slug: input.slug,
    title: input.title.trim(),
    layout: input.layout ?? 'grid',
    members: [],
    createdAt: input.at,
    updatedAt: input.at,
  }
}

export const COLLECTION_LAYOUTS: ReadonlyArray<CollectionLayout> = [
  'grid',
  'masonry',
  'index',
  'carousel',
  'list',
]

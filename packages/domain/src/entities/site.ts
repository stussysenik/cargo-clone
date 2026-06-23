/**
 * site.ts — the aggregate root.
 *
 * Everything a published Cargo site needs hangs off here: its theme, its media
 * library, its projects and the collections that order them. Entities are stored
 * as `ReadonlyMap`s keyed by branded id — O(1) lookup, and the branding stops a
 * `ProjectId` from ever indexing the collection map by accident.
 */

import { type Collection } from './collection'
import { type MediaAsset } from './media-asset'
import { type Project } from './project'
import {
  type CollectionId,
  type MediaId,
  type ProjectId,
  type SiteId,
  type Timestamp,
} from '../shared/brand'
import { type Slug } from '../value-objects/slug'

/** Which design-system theme a site renders under. Mirrors `@cargo/tokens`. */
export type SiteTheme = 'noir' | 'bone'

export interface SiteMeta {
  readonly title: string
  readonly tagline: string
  readonly author: string
}

export interface Site {
  readonly id: SiteId
  readonly slug: Slug
  readonly meta: SiteMeta
  readonly theme: SiteTheme
  readonly projects: ReadonlyMap<ProjectId, Project>
  readonly collections: ReadonlyMap<CollectionId, Collection>
  readonly media: ReadonlyMap<MediaId, MediaAsset>
  readonly homepage: CollectionId | null
  readonly createdAt: Timestamp
  readonly updatedAt: Timestamp
}

export interface CreateSiteInput {
  readonly id: SiteId
  readonly slug: Slug
  readonly meta: SiteMeta
  readonly theme?: SiteTheme
  readonly at: Timestamp
}

export function createSite(input: CreateSiteInput): Site {
  return {
    id: input.id,
    slug: input.slug,
    meta: input.meta,
    theme: input.theme ?? 'noir',
    projects: new Map(),
    collections: new Map(),
    media: new Map(),
    homepage: null,
    createdAt: input.at,
    updatedAt: input.at,
  }
}

/** Immutable map insert — copies the map, leaves the original site untouched. */
function put<K, V>(map: ReadonlyMap<K, V>, key: K, value: V): ReadonlyMap<K, V> {
  return new Map(map).set(key, value)
}

export function upsertProject(site: Site, project: Project, at: Timestamp): Site {
  return { ...site, projects: put(site.projects, project.id, project), updatedAt: at }
}

export function upsertCollection(site: Site, collection: Collection, at: Timestamp): Site {
  return { ...site, collections: put(site.collections, collection.id, collection), updatedAt: at }
}

export function registerMedia(site: Site, asset: MediaAsset, at: Timestamp): Site {
  return { ...site, media: put(site.media, asset.id, asset), updatedAt: at }
}

export function setTheme(site: Site, theme: SiteTheme, at: Timestamp): Site {
  return { ...site, theme, updatedAt: at }
}

/** Resolve a collection's members into hydrated projects, preserving order. */
export function resolveCollection(
  site: Site,
  collection: Collection,
): ReadonlyArray<Project> {
  return collection.members
    .map((id) => site.projects.get(id))
    .filter((p): p is Project => p !== undefined)
}

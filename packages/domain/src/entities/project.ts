/**
 * project.ts — a single portfolio work (a "page" in Cargo terms).
 *
 * Aggregates a title, a colourway, a cover and an ordered block list. Every
 * mutation is a pure function returning a *new* `Project`; the original is never
 * touched. That immutability is what makes undo/redo, time-travel preview and
 * server/client parity trivial later.
 */

import { type Block } from './block'
import { type Colorway } from '../value-objects/colorway'
import { type Slug } from '../value-objects/slug'
import { type MediaId, type ProjectId, type Timestamp } from '../shared/brand'
import { fail, ok, type Result } from '../shared/result'

export type PublishStatus = 'draft' | 'scheduled' | 'published'

export interface Project {
  readonly id: ProjectId
  readonly slug: Slug
  readonly title: string
  readonly summary: string
  readonly year: number
  readonly cover: MediaId | null
  readonly colorway: Colorway
  readonly tags: ReadonlyArray<string>
  readonly blocks: ReadonlyArray<Block>
  readonly status: PublishStatus
  readonly createdAt: Timestamp
  readonly updatedAt: Timestamp
}

export interface CreateProjectInput {
  readonly id: ProjectId
  readonly slug: Slug
  readonly title: string
  readonly colorway: Colorway
  readonly year: number
  readonly at: Timestamp
}

export function createProject(input: CreateProjectInput): Result<Project> {
  if (input.title.trim().length === 0) {
    return fail('EMPTY_TITLE', 'A project needs a title.', 'title')
  }
  return ok({
    id: input.id,
    slug: input.slug,
    title: input.title.trim(),
    summary: '',
    year: input.year,
    cover: null,
    colorway: input.colorway,
    tags: [],
    blocks: [],
    status: 'draft',
    createdAt: input.at,
    updatedAt: input.at,
  })
}

/**
 * Apply a partial change and bump `updatedAt` in one place, so callers can never
 * forget to touch the timestamp. Returns a fresh object — structural sharing for
 * the untouched fields, copy for the changed ones.
 */
export function reviseProject(
  project: Project,
  patch: Partial<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>>,
  at: Timestamp,
): Project {
  return { ...project, ...patch, updatedAt: at }
}

export function withBlocks(
  project: Project,
  blocks: ReadonlyArray<Block>,
  at: Timestamp,
): Project {
  return { ...project, blocks, updatedAt: at }
}

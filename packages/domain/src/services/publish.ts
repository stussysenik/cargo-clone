/**
 * publish.ts — the publish state machine.
 *
 * Status changes are not free-for-all assignment; they are transitions with
 * rules. Encoding the legal moves as data (`TRANSITIONS`) and gating them behind
 * a `Result` means an illegal jump (e.g. published → scheduled) is impossible to
 * commit, and the allowed set is introspectable by the UI.
 */

import { type Project, type PublishStatus, reviseProject } from '../entities/project'
import { type Timestamp } from '../shared/brand'
import { fail, ok, type Result } from '../shared/result'

/** Adjacency list of legal status moves. The single source of truth. */
const TRANSITIONS: Readonly<Record<PublishStatus, ReadonlyArray<PublishStatus>>> = {
  draft: ['scheduled', 'published'],
  scheduled: ['draft', 'published'],
  published: ['draft'],
}

export function canTransition(from: PublishStatus, to: PublishStatus): boolean {
  return TRANSITIONS[from].includes(to)
}

export function allowedTransitions(from: PublishStatus): ReadonlyArray<PublishStatus> {
  return TRANSITIONS[from]
}

export function transition(
  project: Project,
  to: PublishStatus,
  at: Timestamp,
): Result<Project> {
  if (project.status === to) return ok(project)
  if (!canTransition(project.status, to)) {
    return fail(
      'ILLEGAL_TRANSITION',
      `Cannot move a project from "${project.status}" to "${to}".`,
      'status',
    )
  }
  return ok(reviseProject(project, { status: to }, at))
}

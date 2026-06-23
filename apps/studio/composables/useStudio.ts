/**
 * useStudio.ts — the reactive projection of the headless domain.
 *
 * The domain is pure and immutable; this composable is the one place that holds
 * a *current* `Site` in Vue reactivity and swaps it for a new immutable value on
 * every operation. Because each edit returns a fresh Site, undo/redo and preview
 * are just keeping references. IDs and timestamps in the seed are deterministic
 * so server and client hydrate to identical state (no UUID mismatch).
 */

import {
  AspectRatio,
  type Block,
  type BlockId,
  Colorway,
  insertAt,
  type MediaId,
  move as moveItem,
  type Project,
  type ProjectId,
  type PublishStatus,
  removeAt,
  replaceBlock,
  type Result,
  type Site,
  type SiteTheme,
  Slug,
  brandId,
  createMedia,
  createProject,
  createSite,
  isErr,
  stamp,
  systemIdSource,
  transition,
  upsertProject,
  withBlocks,
} from '@cargo/domain'

/** Seed helper: unwrap a Result or fail loudly — seed data must be valid. */
function must<T>(result: Result<T>): T {
  if (isErr(result)) throw new Error(`Seed invariant broken: ${result.error.message}`)
  return result.value
}

const EPOCH = stamp(1_700_000_000_000)
const bid = (s: string): BlockId => brandId<'BlockId'>(s)
const mid = (s: string): MediaId => brandId<'MediaId'>(s)

interface ProjectSpec {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly year: number
  readonly bg: string
  readonly fg: string
  readonly tags: ReadonlyArray<string>
  readonly status: PublishStatus
  readonly blocks: ReadonlyArray<Block>
}

const SPECS: ReadonlyArray<ProjectSpec> = [
  {
    id: 'aurelia', slug: 'aurelia-ss26', title: 'Aurelia — SS26', year: 2026,
    bg: '#0a0a0b', fg: '#e8d3c0', tags: ['Fashion', 'Lookbook'], status: 'scheduled',
    blocks: [
      { id: bid('aurelia-h'), kind: 'text', span: 12, style: 'display', align: 'start', content: 'Aurelia' },
      { id: bid('aurelia-1'), kind: 'image', span: 8, media: mid('m-aurelia-0'), ratio: AspectRatio.preset('editorial'), fit: 'cover' },
      { id: bid('aurelia-2'), kind: 'image', span: 4, media: mid('m-aurelia-1'), ratio: AspectRatio.preset('portrait'), fit: 'cover' },
      { id: bid('aurelia-q'), kind: 'text', span: 6, style: 'quote', align: 'start', content: 'A study in negative space and weight.' },
    ],
  },
  {
    id: 'monolith', slug: 'monolith', title: 'Monolith', year: 2025,
    bg: '#121214', fg: '#dedee2', tags: ['Industrial', 'Product'], status: 'published',
    blocks: [
      { id: bid('mono-h'), kind: 'text', span: 12, style: 'display', align: 'center', content: 'Monolith' },
      { id: bid('mono-1'), kind: 'image', span: 12, media: mid('m-mono-0'), ratio: AspectRatio.preset('cinema'), fit: 'cover' },
      { id: bid('mono-g'), kind: 'gallery', span: 12, media: [mid('m-mono-1'), mid('m-mono-2'), mid('m-mono-3')], ratio: AspectRatio.preset('square'), columns: 3 },
    ],
  },
  {
    id: 'veil', slug: 'veil', title: 'Veil', year: 2025,
    bg: '#1a1814', fg: '#f4f0e9', tags: ['Editorial'], status: 'published',
    blocks: [
      { id: bid('veil-1'), kind: 'image', span: 7, media: mid('m-veil-0'), ratio: AspectRatio.preset('photo'), fit: 'cover' },
      { id: bid('veil-t'), kind: 'text', span: 5, style: 'body', align: 'start', content: 'Sheer layers, photographed in raking light.' },
    ],
  },
  {
    id: 'cobalt', slug: 'cobalt', title: 'Cobalt Works', year: 2024,
    bg: '#0a0a0b', fg: '#c79a78', tags: ['Furniture', 'Industrial'], status: 'published',
    blocks: [
      { id: bid('cobalt-h'), kind: 'text', span: 12, style: 'heading', align: 'start', content: 'Cobalt Works' },
      { id: bid('cobalt-1'), kind: 'image', span: 6, media: mid('m-cobalt-0'), ratio: AspectRatio.preset('classic'), fit: 'cover' },
      { id: bid('cobalt-2'), kind: 'image', span: 6, media: mid('m-cobalt-1'), ratio: AspectRatio.preset('classic'), fit: 'cover' },
    ],
  },
]

/** Collect every media id a project's blocks reference, in order. */
function mediaIdsOf(blocks: ReadonlyArray<Block>): ReadonlyArray<MediaId> {
  return blocks.flatMap((b) => (b.kind === 'image' ? [b.media] : b.kind === 'gallery' ? b.media : []))
}

function firstCover(blocks: ReadonlyArray<Block>): MediaId | null {
  const image = blocks.find((b): b is Extract<Block, { kind: 'image' }> => b.kind === 'image')
  return image?.media ?? null
}

function seedSite(): Site {
  let site = createSite({
    id: brandId('site-atelier'),
    slug: must(Slug.make('atelier')),
    meta: { title: 'Atelier Noir', tagline: 'Form, restraint, light.', author: 'Studio Noir' },
    theme: 'noir',
    at: EPOCH,
  })

  for (const spec of SPECS) {
    for (const [i, mediaId] of mediaIdsOf(spec.blocks).entries()) {
      const asset = createMedia({
        id: mediaId,
        kind: 'image',
        url: `https://picsum.photos/seed/${spec.id}-${i}/1200/1500`,
        alt: `${spec.title} ${i + 1}`,
        intrinsic: AspectRatio.preset('portrait'),
        dominant: spec.bg,
        createdAt: EPOCH,
      })
      site = { ...site, media: new Map(site.media).set(mediaId, asset), updatedAt: EPOCH }
    }

    const base = must(
      createProject({
        id: brandId(`proj-${spec.id}`),
        slug: must(Slug.make(spec.slug)),
        title: spec.title,
        colorway: must(Colorway.make(spec.bg, spec.fg)),
        year: spec.year,
        at: EPOCH,
      }),
    )
    const project: Project = {
      ...withBlocks(base, spec.blocks, EPOCH),
      cover: firstCover(spec.blocks),
      tags: spec.tags,
      status: spec.status,
      summary: spec.tags.join(' · '),
    }
    site = upsertProject(site, project, EPOCH)
  }

  return site
}

export function useStudio() {
  const site = useState<Site>('cargo:site', seedSite)

  const projects = computed<ReadonlyArray<Project>>(() =>
    [...site.value.projects.values()].sort((a, b) => b.year - a.year),
  )

  function projectBySlug(slug: string): Project | undefined {
    return projects.value.find((p) => p.slug === slug)
  }

  function mediaUrl(id: MediaId | null): string {
    return id ? (site.value.media.get(id)?.url ?? '') : ''
  }

  function setTheme(theme: SiteTheme): void {
    site.value = { ...site.value, theme }
    if (typeof document !== 'undefined') document.documentElement.dataset.theme = theme
  }

  /** Immutable block reorder, committed back into the site. */
  function reorderBlocks(projectId: ProjectId, from: number, to: number): void {
    const project = site.value.projects.get(projectId)
    if (!project) return
    const moved = moveItem(project.blocks, from, to)
    if (!moved.ok) return
    site.value = upsertProject(site.value, withBlocks(project, moved.value, EPOCH), EPOCH)
  }

  function updateBlock(projectId: ProjectId, block: Block): void {
    const project = site.value.projects.get(projectId)
    if (!project) return
    site.value = upsertProject(
      site.value,
      withBlocks(project, replaceBlock(project.blocks, block), EPOCH),
      EPOCH,
    )
  }

  function publish(projectId: ProjectId, to: PublishStatus): void {
    const project = site.value.projects.get(projectId)
    if (!project) return
    const next = transition(project, to, EPOCH)
    if (next.ok) site.value = upsertProject(site.value, next.value, EPOCH)
  }

  /** Append a fresh block. Runs only on user interaction, so a real id is safe. */
  function addBlock(projectId: ProjectId, kind: Block['kind']): void {
    const project = site.value.projects.get(projectId)
    if (!project) return
    const id = brandId<'BlockId'>(`b-${systemIdSource.next()}`)
    const block = makeBlock(kind, id)
    const next = insertAt(project.blocks, project.blocks.length, block)
    site.value = upsertProject(site.value, withBlocks(project, next, EPOCH), EPOCH)
  }

  function removeBlockAt(projectId: ProjectId, index: number): void {
    const project = site.value.projects.get(projectId)
    if (!project) return
    site.value = upsertProject(
      site.value,
      withBlocks(project, removeAt(project.blocks, index), EPOCH),
      EPOCH,
    )
  }

  return {
    site,
    projects,
    projectBySlug,
    mediaUrl,
    setTheme,
    reorderBlocks,
    updateBlock,
    addBlock,
    removeBlockAt,
    publish,
  }
}

/** Sensible defaults per block kind for the editor's "add" action. */
function makeBlock(kind: Block['kind'], id: BlockId): Block {
  switch (kind) {
    case 'text':
      return { id, kind: 'text', span: 12, style: 'body', align: 'start', content: 'New text — click to edit.' }
    case 'image':
      return { id, kind: 'image', span: 6, media: mid('m-aurelia-0'), ratio: AspectRatio.preset('photo'), fit: 'cover' }
    case 'gallery':
      return { id, kind: 'gallery', span: 12, media: [mid('m-mono-1'), mid('m-mono-2')], ratio: AspectRatio.preset('square'), columns: 2 }
    case 'video':
      return { id, kind: 'video', span: 12, src: '', ratio: AspectRatio.preset('wide'), autoplay: false, loop: true }
    case 'embed':
      return { id, kind: 'embed', span: 12, html: '<p>Embed</p>', title: 'Embed' }
    case 'spacer':
      return { id, kind: 'spacer', span: 12, size: 'md' }
    case 'divider':
      return { id, kind: 'divider', span: 12, variant: 'hairline' }
  }
}

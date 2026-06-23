/**
 * block.ts — the unit of composition.
 *
 * A page is an ordered list of blocks, and a block is a discriminated union over
 * `kind`. Modelling content this way means every consumer (renderer, editor,
 * exporter) is forced by `assertNever` to handle every block type — add a new
 * `kind` and the compiler lists every site that must be updated.
 */

import { type AspectRatio } from '../value-objects/aspect-ratio'
import { type BlockId, type MediaId } from '../shared/brand'

/** How wide a block sits within the layout grid (1–12 columns). */
export type Span = 1 | 2 | 3 | 4 | 6 | 8 | 12

export type TextStyle = 'display' | 'heading' | 'body' | 'caption' | 'quote'
export type Alignment = 'start' | 'center' | 'end'
export type FitMode = 'cover' | 'contain'

interface BlockBase {
  readonly id: BlockId
  readonly span: Span
}

export interface TextBlock extends BlockBase {
  readonly kind: 'text'
  readonly style: TextStyle
  readonly align: Alignment
  readonly content: string
}

export interface ImageBlock extends BlockBase {
  readonly kind: 'image'
  readonly media: MediaId
  readonly ratio: AspectRatio
  readonly fit: FitMode
  readonly caption?: string
}

export interface GalleryBlock extends BlockBase {
  readonly kind: 'gallery'
  readonly media: ReadonlyArray<MediaId>
  readonly ratio: AspectRatio
  readonly columns: 2 | 3 | 4
}

export interface VideoBlock extends BlockBase {
  readonly kind: 'video'
  readonly src: string
  readonly ratio: AspectRatio
  readonly autoplay: boolean
  readonly loop: boolean
}

export interface EmbedBlock extends BlockBase {
  readonly kind: 'embed'
  readonly html: string
  readonly title: string
}

export interface SpacerBlock extends BlockBase {
  readonly kind: 'spacer'
  readonly size: 'sm' | 'md' | 'lg' | 'xl'
}

export interface DividerBlock extends BlockBase {
  readonly kind: 'divider'
  readonly variant: 'hairline' | 'rule' | 'dotted'
}

/** The closed set of blocks. Exhaustiveness everywhere keys off this union. */
export type Block =
  | TextBlock
  | ImageBlock
  | GalleryBlock
  | VideoBlock
  | EmbedBlock
  | SpacerBlock
  | DividerBlock

export type BlockKind = Block['kind']

/**
 * Narrow a block to a kind without a hand-written type guard at each call site.
 * `isBlock(b, 'image')` returns `b is ImageBlock`.
 */
export function isBlock<K extends BlockKind>(
  block: Block,
  kind: K,
): block is Extract<Block, { kind: K }> {
  return block.kind === kind
}

/** Human label per kind — single source for editor menus and the palette. */
export const BLOCK_LABELS = {
  text: 'Text',
  image: 'Image',
  gallery: 'Gallery',
  video: 'Video',
  embed: 'Embed',
  spacer: 'Spacer',
  divider: 'Divider',
} as const satisfies Record<BlockKind, string>

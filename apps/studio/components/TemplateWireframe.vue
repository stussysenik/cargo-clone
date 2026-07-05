<script setup lang="ts">
/**
 * TemplateWireframe — a template's layout drawn as a black-and-white schematic.
 *
 * Reads the same `Block` union as `BlockRenderer`, but instead of rendering real
 * media it draws *outline primitives*: every block becomes a labelled wireframe
 * mark (image → crossed box, text → rule lines, gallery → a sub-grid, …) on a
 * paper tile. No colour, no assets — just the silhouette of the design, so the
 * gallery reads as a set of blueprints you browse before opening the real thing.
 *
 * It mirrors `[slug].vue`'s 12-column span mapping exactly, so the wireframe is a
 * faithful miniature of how the page will actually compose.
 */
import { AspectRatio, type Block } from '@cargo/domain'

defineProps<{ blocks: ReadonlyArray<Block> }>()

/** Rule-line counts per text style — display reads heavier than caption. */
const LINES: Record<string, ReadonlyArray<number>> = {
  display: [0.7],
  heading: [0.55],
  quote: [0.8, 0.5],
  body: [1, 0.92, 0.6],
  caption: [0.4],
}

function ratioCss(block: Extract<Block, { kind: 'image' | 'gallery' | 'video' }>): string {
  return AspectRatio.toCss(block.ratio)
}
</script>

<template>
  <div class="wf" aria-hidden="true">
    <div class="wf-grid">
      <div
        v-for="block in blocks"
        :key="block.id"
        class="wf-cell"
        :style="{ gridColumn: `span ${block.span} / span ${block.span}` }"
      >
        <!-- text → rule lines -->
        <div v-if="block.kind === 'text'" class="wf-lines" :class="`wf-align-${block.align}`">
          <span
            v-for="(w, i) in LINES[block.style] ?? LINES.body"
            :key="i"
            class="wf-line"
            :class="{ 'wf-line--bold': block.style === 'display' || block.style === 'heading' }"
            :style="{ width: `${w * 100}%` }"
          />
        </div>

        <!-- image → crossed box at its real ratio -->
        <div v-else-if="block.kind === 'image'" class="wf-box wf-img" :style="{ aspectRatio: ratioCss(block) }" />

        <!-- gallery → sub-grid of crossed boxes -->
        <div v-else-if="block.kind === 'gallery'" class="wf-gallery" :style="{ gridTemplateColumns: `repeat(${block.columns}, 1fr)` }">
          <div
            v-for="(m, i) in block.media"
            :key="i"
            class="wf-box wf-img"
            :style="{ aspectRatio: ratioCss(block) }"
          />
        </div>

        <!-- video → box with a play glyph -->
        <div v-else-if="block.kind === 'video'" class="wf-box wf-video" :style="{ aspectRatio: ratioCss(block) }">
          <span class="wf-play">▷</span>
        </div>

        <!-- embed → dashed box -->
        <div v-else-if="block.kind === 'embed'" class="wf-box wf-embed">
          <span class="wf-tag">embed</span>
        </div>

        <!-- spacer → measured gap -->
        <div v-else-if="block.kind === 'spacer'" class="wf-spacer" :class="`wf-spacer--${block.size}`" />

        <!-- divider → single rule -->
        <hr v-else-if="block.kind === 'divider'" class="wf-rule" :class="{ 'wf-rule--dotted': block.variant === 'dotted' }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* A blueprint artifact: fixed paper + ink, independent of the site theme, so the
   gallery always reads black-on-white regardless of noir/bone. */
.wf {
  --paper: #f4f1ea;
  --ink: #14130e;
  --ink-faint: rgba(20, 19, 14, 0.32);
  --ink-hair: rgba(20, 19, 14, 0.55);
  background: var(--paper);
  color: var(--ink);
  padding: clamp(1rem, 4cqw, 2rem);
  container-type: inline-size;
  height: 100%;
}

.wf-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(0.5rem, 2cqw, 1rem);
  align-items: start;
}

/* outline primitives -------------------------------------------------------- */
.wf-box {
  border: 1px solid var(--ink-hair);
  width: 100%;
}

/* the classic crossed-box "image" mark */
.wf-img {
  background-image:
    linear-gradient(to top right, transparent calc(50% - 0.5px), var(--ink-faint) calc(50% - 0.5px), var(--ink-faint) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
    linear-gradient(to bottom right, transparent calc(50% - 0.5px), var(--ink-faint) calc(50% - 0.5px), var(--ink-faint) calc(50% + 0.5px), transparent calc(50% + 0.5px));
}

.wf-gallery {
  display: grid;
  gap: clamp(0.25rem, 1cqw, 0.5rem);
}

.wf-video {
  display: grid;
  place-items: center;
}
.wf-play {
  font-size: clamp(0.75rem, 3cqw, 1.25rem);
  color: var(--ink-hair);
}

.wf-embed {
  border-style: dashed;
  aspect-ratio: 16 / 5;
  display: grid;
  place-items: center;
}
.wf-tag {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 0.625rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-faint);
}

/* text → stacked rule lines */
.wf-lines {
  display: flex;
  flex-direction: column;
  gap: clamp(0.3rem, 1.4cqw, 0.6rem);
  padding-block: clamp(0.15rem, 1cqw, 0.4rem);
}
.wf-align-center { align-items: center; }
.wf-align-end { align-items: flex-end; }
.wf-line {
  height: 2px;
  background: var(--ink-hair);
}
.wf-line--bold {
  height: clamp(5px, 1.6cqw, 9px);
  background: var(--ink);
}

.wf-rule {
  border: 0;
  border-top: 1px solid var(--ink-hair);
  margin: clamp(0.25rem, 1cqw, 0.5rem) 0;
}
.wf-rule--dotted { border-top-style: dotted; }

.wf-spacer--sm { height: 0.5rem; }
.wf-spacer--md { height: 1rem; }
.wf-spacer--lg { height: 1.75rem; }
.wf-spacer--xl { height: 2.5rem; }
</style>

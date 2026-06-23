<script setup lang="ts">
/**
 * BlockRenderer — the domain's `Block` union made visible.
 *
 * One `v-if` arm per `kind`; the `assertNever` fallthrough means adding a new
 * block type to the domain produces a *compile error* here until it's handled.
 * The renderer is presentational — it reads blocks and a media resolver, never
 * mutates — so the same component serves the live site, the editor preview and a
 * future static export unchanged.
 */
import { Frame, Grid, Text } from '@cargo/ui'
import { AspectRatio, type Block, type MediaId } from '@cargo/domain'

defineProps<{ block: Block; resolve: (id: MediaId) => string }>()

const SPACER: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'var(--cg-space-6)',
  md: 'var(--cg-space-8)',
  lg: 'var(--cg-space-9)',
  xl: 'var(--cg-space-10)',
}
</script>

<template>
  <!-- text -->
  <Text
    v-if="block.kind === 'text'"
    :as="block.style === 'display' ? 'h2' : block.style === 'heading' ? 'h3' : 'p'"
    :variant="block.style === 'display' ? 'display' : block.style === 'heading' ? 'heading' : block.style === 'quote' ? 'quote' : block.style === 'caption' ? 'caption' : 'body'"
    :style="{ textAlign: block.align }"
    balance
  >
    {{ block.content }}
  </Text>

  <!-- image -->
  <Frame v-else-if="block.kind === 'image'" :ratio="block.ratio">
    <template #cover>
      <img
        :src="resolve(block.media)"
        :alt="block.caption ?? ''"
        class="fill object-cover"
        loading="lazy"
      />
    </template>
    <Text v-if="block.caption" variant="caption" tone="faint">{{ block.caption }}</Text>
  </Frame>

  <!-- gallery -->
  <Grid v-else-if="block.kind === 'gallery'" :min="`${12 / block.columns}rem`" :gap="2">
    <Frame v-for="(m, i) in block.media" :key="i" :ratio="block.ratio">
      <template #cover>
        <img :src="resolve(m)" alt="" class="fill object-cover" loading="lazy" />
      </template>
    </Frame>
  </Grid>

  <!-- video -->
  <Frame v-else-if="block.kind === 'video'" :ratio="block.ratio">
    <template #cover>
      <video :src="block.src" class="fill object-cover" :autoplay="block.autoplay" :loop="block.loop" muted playsinline />
    </template>
  </Frame>

  <!-- embed -->
  <div v-else-if="block.kind === 'embed'" class="frame rounded-sm" v-html="block.html" />

  <!-- spacer -->
  <div v-else-if="block.kind === 'spacer'" :style="{ height: SPACER[block.size] }" aria-hidden="true" />

  <!-- divider -->
  <hr
    v-else-if="block.kind === 'divider'"
    class="border-0 w-full"
    :class="block.variant === 'dotted' ? 'border-t border-dotted border-line-subtle' : 'h-px bg-line-subtle'"
  />
</template>

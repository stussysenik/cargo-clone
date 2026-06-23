<script setup lang="ts">
/**
 * Grid — a responsive minmax grid for galleries. `min` sets the smallest a cell
 * may shrink before the track count drops, giving fluid, art-directed columns
 * without media-query bookkeeping.
 */
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    min?: string
    gap?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  }>(),
  { min: '18rem', gap: 5 },
)

const style = computed(() => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(min(${props.min}, 100%), 1fr))`,
  gap: `var(--cg-space-${props.gap})`,
}))
</script>

<template>
  <div :style="style">
    <slot />
  </div>
</template>

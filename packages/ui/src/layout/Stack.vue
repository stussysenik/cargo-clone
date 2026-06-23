<script setup lang="ts">
/**
 * Stack — vertical rhythm. The workhorse layout primitive: a column with a
 * token-scaled gap. `gap` indexes the spacing scale, so spacing stays on-system
 * by construction (you can't pass an arbitrary pixel value).
 */
import { computed } from 'vue'
import { cx } from '../cva'

type SpaceKey = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11

const props = withDefaults(
  defineProps<{
    as?: string
    gap?: SpaceKey
    align?: 'start' | 'center' | 'end' | 'stretch'
    justify?: 'start' | 'center' | 'end' | 'between'
  }>(),
  { as: 'div', gap: 4, align: 'stretch', justify: 'start' },
)

const classes = computed(() =>
  cx('stack', `gap-${props.gap}`, `items-${props.align}`, `justify-${props.justify}`),
)
</script>

<template>
  <component :is="as" :class="classes">
    <slot />
  </component>
</template>

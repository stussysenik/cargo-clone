<script setup lang="ts">
/**
 * Row — horizontal counterpart to Stack. Same token-scaled gap discipline,
 * with a `wrap` escape hatch for tag lists and toolbars.
 */
import { computed } from 'vue'
import { cx } from '../cva'

type SpaceKey = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8

const props = withDefaults(
  defineProps<{
    as?: string
    gap?: SpaceKey
    align?: 'start' | 'center' | 'end' | 'baseline'
    justify?: 'start' | 'center' | 'end' | 'between'
    wrap?: boolean
  }>(),
  { as: 'div', gap: 3, align: 'center', justify: 'start', wrap: false },
)

const classes = computed(() =>
  cx(
    'flex flex-row',
    `gap-${props.gap}`,
    `items-${props.align}`,
    `justify-${props.justify}`,
    props.wrap && 'flex-wrap',
  ),
)
</script>

<template>
  <component :is="as" :class="classes">
    <slot />
  </component>
</template>

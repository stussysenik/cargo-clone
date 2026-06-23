<script setup lang="ts">
/**
 * Text — polymorphic typography. `as` chooses the element (semantics), `variant`
 * chooses the look (art direction); they're orthogonal on purpose. Defaults to a
 * paragraph reading as body copy.
 */
import { computed } from 'vue'
import { text, type TextVariants } from '../variants/text'
import { cx } from '../cva'

const props = withDefaults(
  defineProps<{
    as?: string
    variant?: TextVariants['variant']
    tone?: TextVariants['tone']
    balance?: boolean
  }>(),
  { as: 'p', balance: false },
)

const classes = computed(() =>
  cx(text({ variant: props.variant, tone: props.tone, balance: props.balance })),
)
</script>

<template>
  <component :is="as" :class="classes">
    <slot />
  </component>
</template>

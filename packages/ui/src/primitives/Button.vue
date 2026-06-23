<script setup lang="ts">
/**
 * Button — a thin shell over the `button` CVA matrix. The component owns
 * behaviour (disabled, type, events); the variants file owns appearance. Props
 * are typed straight from `ButtonVariants`, so the API mirrors the styles exactly.
 */
import { computed } from 'vue'
import { button, type ButtonVariants } from '../variants/button'
import { cx } from '../cva'

const props = withDefaults(
  defineProps<{
    intent?: ButtonVariants['intent']
    size?: ButtonVariants['size']
    block?: boolean
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { type: 'button', block: false, disabled: false },
)

const classes = computed(() =>
  cx(button({ intent: props.intent, size: props.size, block: props.block })),
)
</script>

<template>
  <button :type="type" :disabled="disabled" :class="classes">
    <slot name="lead" />
    <slot />
    <slot name="trail" />
  </button>
</template>

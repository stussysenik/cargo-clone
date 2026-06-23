<script setup lang="ts">
/**
 * Switch — a controlled toggle with `v-model`. Accessible (real checkbox under a
 * visual track) and motion-light: the thumb eases on the standard curve. One of
 * the dev-overlay's core widgets.
 */
import { computed } from 'vue'

const model = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<{ label?: string; disabled?: boolean }>(), {
  disabled: false,
})

const trackClass = computed(() =>
  model.value ? 'bg-accent-base' : 'bg-surface-raised ring-1 ring-line-subtle',
)
</script>

<template>
  <label class="row gap-3 cursor-pointer select-none" :class="disabled && 'opacity-40 pointer-events-none'">
    <span class="relative inline-block w-9 h-5 rounded-full will-fade" :class="trackClass">
      <input v-model="model" type="checkbox" :disabled="disabled" class="sr-only" />
      <span
        class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-ink-strong will-move"
        :style="{ transform: model ? 'translateX(1rem)' : 'translateX(0)' }"
      />
    </span>
    <span v-if="label" class="text-sm text-ink-base">{{ label }}</span>
  </label>
</template>

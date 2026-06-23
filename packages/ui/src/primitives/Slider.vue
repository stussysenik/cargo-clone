<script setup lang="ts">
/**
 * Slider — a labelled range with a live numeric readout, the Dear-ImGui staple.
 * `v-model` is numeric; the readout formats to the step's precision so dragging
 * feels precise. The fill width is computed from the value's position in range.
 */
import { computed } from 'vue'

const model = defineModel<number>({ default: 0 })
const props = withDefaults(
  defineProps<{ label?: string; min?: number; max?: number; step?: number; unit?: string }>(),
  { min: 0, max: 100, step: 1, unit: '' },
)

const pct = computed(() => ((model.value - props.min) / (props.max - props.min)) * 100)
const precision = computed(() => (props.step < 1 ? String(props.step).split('.')[1]?.length ?? 0 : 0))
const readout = computed(() => `${model.value.toFixed(precision.value)}${props.unit}`)
</script>

<template>
  <label class="stack gap-1">
    <span v-if="label" class="between text-xs text-ink-muted">
      <span>{{ label }}</span>
      <span class="font-mono text-ink-base tabular-nums">{{ readout }}</span>
    </span>
    <span class="relative h-5 row">
      <span class="absolute inset-x-0 h-px bg-line-subtle top-1/2" />
      <span class="absolute h-px bg-accent-base top-1/2" :style="{ width: `${pct}%` }" />
      <input
        v-model.number="model"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        class="cg-range absolute inset-0 w-full appearance-none bg-transparent cursor-ew-resize"
      />
    </span>
  </label>
</template>

<style scoped>
.cg-range::-webkit-slider-thumb {
  appearance: none;
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 999px;
  background: var(--cg-ink-strong);
  border: 2px solid var(--cg-surface-canvas);
  transition: transform var(--cg-duration-fast) var(--cg-easing-standard);
}
.cg-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
.cg-range::-moz-range-thumb {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 999px;
  background: var(--cg-ink-strong);
  border: 2px solid var(--cg-surface-canvas);
}
</style>

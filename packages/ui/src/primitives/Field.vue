<script setup lang="ts">
/**
 * Field — a labelled text input that speaks `Result`. Pass a validator returning
 * a domain `Result` and the field shows the structured error message inline, so
 * value-object validation (Slug, Colorway…) surfaces in the UI without bespoke
 * error plumbing per form.
 */
import { computed } from 'vue'
import type { DomainError, Result } from '@cargo/domain'

const model = defineModel<string>({ default: '' })
const props = withDefaults(
  defineProps<{
    label?: string
    placeholder?: string
    validate?: (value: string) => Result<unknown, DomainError>
  }>(),
  {},
)

const error = computed<string | null>(() => {
  if (!props.validate || model.value.length === 0) return null
  const result = props.validate(model.value)
  return result.ok ? null : result.error.message
})
</script>

<template>
  <label class="stack gap-1">
    <span v-if="label" class="caps">{{ label }}</span>
    <input
      v-model="model"
      :placeholder="placeholder"
      class="h-9 px-3 bg-surface-raised rounded-sm ring-1 text-sm text-ink-base will-fade
             placeholder:text-ink-faint outline-none focus:ring-accent-base"
      :class="error ? 'ring-signal-critical' : 'ring-line-subtle'"
    />
    <span v-if="error" class="text-xs text-signal-critical">{{ error }}</span>
  </label>
</template>

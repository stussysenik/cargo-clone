<script setup lang="ts">
/**
 * Kbd — a single keyboard key cap. Used throughout the palette and dev overlay
 * to advertise shortcuts. Renders the platform-correct ⌘ vs Ctrl for `mod`.
 */
import { computed } from 'vue'

const props = defineProps<{ keys: string }>()

const isMac = typeof navigator !== 'undefined' && /Mac|iP(hone|ad)/.test(navigator.platform)

const parts = computed(() =>
  props.keys.split('+').map((k) => {
    const key = k.trim().toLowerCase()
    if (key === 'mod') return isMac ? '⌘' : 'Ctrl'
    if (key === 'shift') return '⇧'
    if (key === 'enter') return '↵'
    if (key === 'esc') return 'Esc'
    return key.length === 1 ? key.toUpperCase() : key
  }),
)
</script>

<template>
  <kbd class="row gap-0.5 items-center font-mono text-[0.6875rem] text-ink-muted">
    <span
      v-for="(part, i) in parts"
      :key="i"
      class="center min-w-5 h-5 px-1 rounded-xs bg-surface-raised ring-line"
    >{{ part }}</span>
  </kbd>
</template>

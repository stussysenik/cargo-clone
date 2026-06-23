<script setup lang="ts">
/**
 * DevPanel — a Dear ImGui-style inspector window.
 *
 * A draggable, collapsible floating panel you drop live controls into (Slider,
 * Switch, Field). It carries no schema of its own — like immediate-mode UI, you
 * just render the widgets you want each frame and bind them to reactive state.
 * The header doubles as the drag handle; a monospace, tabular aesthetic keeps it
 * legibly "tool", not "product".
 */
import { ref } from 'vue'

withDefaults(defineProps<{ title?: string; width?: number }>(), {
  title: 'Inspector',
  width: 280,
})
const open = defineModel<boolean>('open', { default: true })

const collapsed = ref(false)
const pos = ref({ x: 24, y: 24 })
const drag = ref<{ ox: number; oy: number } | null>(null)

function onDown(event: PointerEvent): void {
  drag.value = { ox: event.clientX - pos.value.x, oy: event.clientY - pos.value.y }
  ;(event.target as Element).setPointerCapture(event.pointerId)
}
function onMove(event: PointerEvent): void {
  if (!drag.value) return
  pos.value = { x: event.clientX - drag.value.ox, y: event.clientY - drag.value.oy }
}
function onUp(): void {
  drag.value = null
}
</script>

<template>
  <Teleport to="body">
    <aside
      v-if="open"
      class="fixed z-overlay sheet ring-line shadow-lift overflow-hidden font-mono select-none"
      :style="{ left: `${pos.x}px`, top: `${pos.y}px`, width: `${width}px` }"
    >
      <header
        class="row between px-3 h-8 hairline-b cursor-grab active:cursor-grabbing bg-surface-sunken"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
      >
        <span class="row gap-2 text-xs text-ink-muted">
          <span class="text-accent-base">◇</span>{{ title }}
        </span>
        <span class="row gap-1">
          <button type="button" class="w-5 h-5 center text-ink-faint hover:text-ink-strong bg-transparent border-0 cursor-pointer"
            @click="collapsed = !collapsed">{{ collapsed ? '＋' : '－' }}</button>
          <button type="button" class="w-5 h-5 center text-ink-faint hover:text-ink-strong bg-transparent border-0 cursor-pointer"
            @click="open = false">✕</button>
        </span>
      </header>
      <div v-show="!collapsed" class="stack gap-4 p-3 max-h-[70vh] overflow-y-auto">
        <slot />
      </div>
    </aside>
  </Teleport>
</template>

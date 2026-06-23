<script setup lang="ts">
/**
 * Dialog — the modal substrate. Teleports to <body>, traps Escape, dims the
 * canvas, and plays entrance/exit through the active motion engine so the whole
 * app's modals inherit whatever animation language is selected. Content is a
 * slot; CommandPalette and others build on this.
 */
import { nextTick, ref, watch } from 'vue'
import { motion } from '@cargo/motion'

const open = defineModel<boolean>('open', { default: false })
withDefaults(defineProps<{ align?: 'center' | 'top' }>(), { align: 'center' })
const emit = defineEmits<{ close: [] }>()

const panel = ref<HTMLElement | null>(null)

watch(open, async (isOpen) => {
  if (isOpen) {
    await nextTick()
    if (panel.value) motion.active.enter(panel.value, { from: { opacity: 0, y: 16, scale: 0.98 } })
  }
})

async function close(): Promise<void> {
  if (panel.value) await motion.active.leave(panel.value, { to: { opacity: 0, y: 8 } }).finished
  open.value = false
  emit('close')
}

function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape') void close()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-modal stack"
      :class="align === 'top' ? 'pt-[12vh] items-center' : 'center'"
      role="dialog"
      aria-modal="true"
      @keydown="onKey"
    >
      <div
        class="absolute-fill bg-[rgba(0,0,0,0.55)] backdrop-blur-sm will-fade"
        @click="close"
      />
      <div ref="panel" class="relative z-raised">
        <slot :close="close" />
      </div>
    </div>
  </Teleport>
</template>

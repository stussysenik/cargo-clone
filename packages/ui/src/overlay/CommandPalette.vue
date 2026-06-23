<script setup lang="ts">
/**
 * CommandPalette — ⌘K, the one place to reach everything.
 *
 * Fuzzy-filtered, fully keyboard-driven (↑/↓ to move, ↵ to run, Esc to dismiss),
 * grouped, with matched characters emphasised. It's deliberately data-driven: the
 * app hands it a `Command[]` and the palette renders, filters and dispatches —
 * navigation, theme + animation-engine switching, the dev overlay, inserting and
 * exporting components all flow through this single surface.
 */
import { computed, nextTick, ref, watch } from 'vue'
import Dialog from './Dialog.vue'
import Kbd from '../primitives/Kbd.vue'
import { type Command, commandHaystack } from './command'
import { fuzzyScore, useFuzzy } from '../composables/useFuzzy'

const open = defineModel<boolean>('open', { default: false })
const props = withDefaults(
  defineProps<{ commands: ReadonlyArray<Command>; placeholder?: string }>(),
  { placeholder: 'Search commands, projects, settings…' },
)

const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement | null>(null)

const matches = useFuzzy(
  computed(() => props.commands),
  query,
  commandHaystack,
)

/** Preserve group headings, but only for groups that survived the filter. */
const grouped = computed(() => {
  const buckets = new Map<string, { item: Command; indices: ReadonlyArray<number> }[]>()
  for (const match of matches.value) {
    const group = match.item.group ?? 'Actions'
    const list = buckets.get(group) ?? []
    list.push({ item: match.item, indices: highlightFor(match.item) })
    buckets.set(group, list)
  }
  return [...buckets.entries()]
})

/** Flat order for keyboard navigation, matching visual order. */
const flat = computed(() => grouped.value.flatMap(([, items]) => items.map((i) => i.item)))

function highlightFor(command: Command): ReadonlyArray<number> {
  return fuzzyScore(query.value, command.title)?.indices ?? []
}

function emphasise(title: string, indices: ReadonlyArray<number>): Array<{ ch: string; on: boolean }> {
  const set = new Set(indices)
  return [...title].map((ch, i) => ({ ch, on: set.has(i) }))
}

async function runActive(): Promise<void> {
  const command = flat.value[active.value]
  if (!command) return
  await command.run()
  open.value = false
}

function move(delta: number): void {
  const count = flat.value.length
  if (count === 0) return
  active.value = (active.value + delta + count) % count
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'ArrowDown') { event.preventDefault(); move(1) }
  else if (event.key === 'ArrowUp') { event.preventDefault(); move(-1) }
  else if (event.key === 'Enter') { event.preventDefault(); void runActive() }
}

watch(query, () => { active.value = 0 })
watch(open, async (isOpen) => {
  if (isOpen) {
    query.value = ''
    active.value = 0
    await nextTick()
    input.value?.focus()
  }
})
</script>

<template>
  <Dialog v-model:open="open" align="top">
    <section
      class="w-[min(40rem,92vw)] sheet ring-line overflow-hidden shadow-lift"
      @keydown="onKeydown"
    >
      <header class="row gap-3 px-4 h-14 hairline-b">
        <span class="text-ink-faint">⌘</span>
        <input
          ref="input"
          v-model="query"
          :placeholder="placeholder"
          class="flex-1 bg-transparent outline-none text-md text-ink-strong placeholder:text-ink-faint"
        />
        <Kbd keys="esc" />
      </header>

      <div class="max-h-[52vh] overflow-y-auto py-2">
        <p v-if="flat.length === 0" class="px-4 py-8 center text-ink-muted text-sm">
          Nothing matches “{{ query }}”.
        </p>

        <div v-for="[group, items] in grouped" :key="group" class="pb-2">
          <p class="px-4 pt-3 pb-1 caps">{{ group }}</p>
          <button
            v-for="entry in items"
            :key="entry.item.id"
            type="button"
            class="row gap-3 w-full px-4 h-10 text-left will-fade border-0 bg-transparent cursor-pointer"
            :class="flat[active]?.id === entry.item.id ? 'bg-surface-raised text-ink-strong' : 'text-ink-base hover:bg-surface-raised/60'"
            @mousemove="active = flat.findIndex((c) => c.id === entry.item.id)"
            @click="entry.item.run(); open = false"
          >
            <span class="w-4 center text-ink-muted text-sm">{{ entry.item.icon ?? '◦' }}</span>
            <span class="flex-1 text-sm">
              <span v-for="(part, i) in emphasise(entry.item.title, entry.indices)" :key="i"
                :class="part.on ? 'text-accent-base' : ''">{{ part.ch }}</span>
            </span>
            <Kbd v-if="entry.item.hint" :keys="entry.item.hint" />
          </button>
        </div>
      </div>

      <footer class="row gap-4 px-4 h-10 hairline-t text-ink-faint text-xs">
        <span class="row gap-1"><Kbd keys="up" /><Kbd keys="down" /> navigate</span>
        <span class="row gap-1"><Kbd keys="enter" /> run</span>
      </footer>
    </section>
  </Dialog>
</template>

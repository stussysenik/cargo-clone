<script setup lang="ts">
/**
 * lab.vue — the component lab.
 *
 * Pick a specimen; the left pane renders it live, the right pane shows the exact
 * boilerplate to paste, and the control surface beneath re-derives both on every
 * change. Theme and animation-engine switches sit alongside so a component can be
 * verified against any appearance. This is the "export boilerplate + visual
 * verification, left and right" surface, with the variant toggles as the buttons.
 */
import { Stack, Row, Text, Button, Switch, useMotion } from '@cargo/ui'
import { motion, type MotionEngine } from '@cargo/motion'
import { SPECIMENS, type ControlValue, initialState } from '~/utils/specimens'

const { setTheme, site } = useStudio()
const { engine } = useMotion()

const activeId = ref(SPECIMENS[0]!.id)
const specimen = computed(() => SPECIMENS.find((s) => s.id === activeId.value)!)

const state = ref(initialState(specimen.value))
watch(activeId, () => { state.value = initialState(specimen.value) })

const props = computed(() => specimen.value.toProps(state.value))
const code = computed(() => specimen.value.toCode(state.value))

const copied = ref(false)
async function copy(): Promise<void> {
  await navigator.clipboard?.writeText(code.value)
  copied.value = true
  setTimeout(() => { copied.value = false }, 1400)
}

function set(key: string, value: ControlValue): void {
  state.value = { ...state.value, [key]: value }
}

const engines: MotionEngine[] = ['native', 'gsap', 'auto-animate']
</script>

<template>
  <div class="stack min-h-[calc(100vh-3.5rem)]">
    <!-- specimen tabs + global switches -->
    <header class="row between px-6 h-12 hairline-b overflow-x-auto">
      <Row :gap="1">
        <button
          v-for="s in SPECIMENS"
          :key="s.id"
          type="button"
          class="h-12 px-3 text-sm border-0 bg-transparent cursor-pointer will-fade whitespace-nowrap"
          :class="activeId === s.id ? 'text-ink-strong border-b-2 border-accent-base' : 'text-ink-muted hover:text-ink-base'"
          @click="activeId = s.id"
        >{{ s.title }}</button>
      </Row>
      <Row :gap="2">
        <Button intent="quiet" size="sm" @click="setTheme(site.theme === 'noir' ? 'bone' : 'noir')">
          {{ site.theme === 'noir' ? '○' : '●' }} {{ site.theme }}
        </Button>
        <select
          :value="engine"
          class="h-8 px-2 bg-surface-raised rounded-sm ring-1 ring-line-subtle text-xs text-ink-base outline-none"
          @change="motion.use(($event.target as HTMLSelectElement).value as MotionEngine)"
        >
          <option v-for="e in engines" :key="e" :value="e">engine: {{ e }}</option>
        </select>
      </Row>
    </header>

    <!-- split: preview ⇆ code -->
    <div class="grid grid-cols-1 lg:grid-cols-2 flex-1">
      <!-- left: live preview -->
      <section class="relative center p-12 min-h-[42vh] overflow-hidden border-b lg:border-b-0 lg:border-r border-line-hairline">
        <div class="absolute top-4 left-6"><Text variant="caps">Preview</Text></div>
        <div :key="activeId + engine" v-motion class="center">
          <component :is="specimen.component" v-bind="props">{{ specimen.slot }}</component>
        </div>
      </section>

      <!-- right: exportable code -->
      <section class="relative bg-surface-sunken p-0">
        <div class="row between px-6 h-10 hairline-b">
          <Text variant="caps">Boilerplate</Text>
          <Button intent="quiet" size="sm" @click="copy">{{ copied ? '✓ copied' : 'copy' }}</Button>
        </div>
        <pre class="m-0 p-6 overflow-auto text-xs leading-relaxed font-mono text-ink-base"><code>{{ code }}</code></pre>
      </section>
    </div>

    <!-- control surface — the magic-trick buttons -->
    <footer class="hairline-t p-5">
      <Row :gap="2" class="mb-3"><Text variant="caps" tone="accent">{{ specimen.title }}</Text><Text variant="caption" tone="muted">{{ specimen.blurb }}</Text></Row>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-5">
        <div v-for="control in specimen.controls" :key="control.key" class="stack gap-1">
          <Text variant="caption" tone="faint">{{ control.label }}</Text>

          <Row v-if="control.kind === 'select'" :gap="1" wrap>
            <button
              v-for="opt in control.options"
              :key="opt"
              type="button"
              class="h-7 px-2 text-xs rounded-xs border-0 cursor-pointer will-fade"
              :class="state[control.key] === opt ? 'bg-accent-base text-accent-contrast' : 'bg-surface-raised text-ink-muted hover:text-ink-base'"
              @click="set(control.key, opt)"
            >{{ opt }}</button>
          </Row>

          <Switch
            v-else
            :model-value="Boolean(state[control.key])"
            @update:model-value="set(control.key, $event)"
          />
        </div>
      </div>
    </footer>
  </div>
</template>

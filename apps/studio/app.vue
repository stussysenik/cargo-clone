<script setup lang="ts">
/**
 * app.vue — the shell that hosts every page.
 *
 * Mounts the header, the routed page, and the two global overlays (⌘K palette,
 * dev inspector). Global key chords live here so they work from any page. The
 * dev inspector is wired to the motion registry live: dragging Base Duration
 * reconfigures every engine on the fly — the kind of "magic trick" the build is
 * meant to show off.
 */
import { CommandPalette, DevPanel, Slider, Switch, Stack, Text, Row, Button } from '@cargo/ui'
import { useHotkey, useMotion } from '@cargo/ui'
import { motion, type MotionEngine } from '@cargo/motion'

const { paletteOpen, devOpen, togglePalette, toggleDev } = useUiState()
const commands = useCommands()
const { engine } = useMotion()
const { site } = useStudio()

// Live motion controls, reflected straight into the registry.
const baseDuration = ref(520)
const reducedMotion = ref(false)
watchEffect(() => motion.configure({ baseDuration: baseDuration.value, reducedMotion: reducedMotion.value }))

useHotkey('mod+k', togglePalette)
useHotkey('mod+shift+d', toggleDev)

const engines: MotionEngine[] = ['native', 'gsap', 'auto-animate']
</script>

<template>
  <div class="min-h-screen bg-surface-canvas">
    <AppHeader />

    <main class="pt-14">
      <NuxtPage />
    </main>

    <CommandPalette v-model:open="paletteOpen" :commands="commands" />

    <DevPanel v-model:open="devOpen" title="cargo.inspector">
      <Stack :gap="2">
        <Text variant="caps">Motion Engine</Text>
        <Row :gap="1" wrap>
          <Button
            v-for="e in engines"
            :key="e"
            :intent="engine === e ? 'primary' : 'outline'"
            size="sm"
            @click="motion.use(e)"
          >{{ e }}</Button>
        </Row>
      </Stack>

      <Slider v-model="baseDuration" label="Base Duration" :min="80" :max="1200" :step="20" unit="ms" />
      <Switch v-model="reducedMotion" label="Reduced motion" />

      <Stack :gap="1">
        <Text variant="caps">Watch</Text>
        <div class="font-mono text-xs text-ink-muted stack gap-0.5">
          <div class="between"><span>engine</span><span class="text-accent-base">{{ engine }}</span></div>
          <div class="between"><span>theme</span><span class="text-accent-base">{{ site.theme }}</span></div>
          <div class="between"><span>projects</span><span class="text-accent-base">{{ site.projects.size }}</span></div>
        </div>
      </Stack>
    </DevPanel>
  </div>
</template>

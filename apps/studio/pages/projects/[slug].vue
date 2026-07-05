<script setup lang="ts">
/**
 * [slug].vue — a single project, rendered from its block list.
 *
 * Pulls the project from the reactive site by slug, applies its colourway as a
 * local backdrop, and lays blocks onto a 12-column grid using each block's
 * `span`. The colourway's luminance decides ink, so dark and light works both
 * stay legible without per-project CSS.
 */
import { Stack, Text, Badge, Row, Button } from '@cargo/ui'
import { Colorway } from '@cargo/domain'

const route = useRoute()
const router = useRouter()
const { projectBySlug, templateBySlug, mediaUrl, setTheme, site } = useStudio()

const project = computed(() => projectBySlug(String(route.params.slug)))

// A template carries its own theme; apply it while the design is open, then
// restore whatever the gallery was showing on the way out.
let restoreTheme: typeof site.value.theme
onMounted(() => {
  restoreTheme = site.value.theme
  const tpl = templateBySlug(String(route.params.slug))
  if (tpl) setTheme(tpl.theme)
})
onBeforeUnmount(() => setTheme(restoreTheme))

const surface = computed(() => {
  if (!project.value) return {}
  const { background, foreground } = project.value.colorway
  return { background, color: foreground }
})

const ink = computed(() =>
  project.value && Colorway.isDark(project.value.colorway.background) ? '#fbfbf9' : '#0a0a0b',
)
</script>

<template>
  <div v-if="project" :style="surface" class="min-h-screen">
    <article class="max-w-[72rem] mx-auto px-6 py-[12vh]">
      <Row justify="between" align="start" class="mb-12">
        <Stack :gap="2">
          <Text variant="caps" :style="{ color: ink, opacity: 0.6 }">{{ project.year }} · {{ project.tags.join(' / ') }}</Text>
          <Text as="h1" variant="display" :style="{ color: ink }">{{ project.title }}</Text>
        </Stack>
        <Badge :status="project.status">{{ project.status }}</Badge>
      </Row>

      <div class="grid grid-cols-12 gap-6 items-end">
        <div
          v-for="block in project.blocks"
          :key="block.id"
          :style="{ gridColumn: `span ${block.span} / span ${block.span}` }"
        >
          <BlockRenderer :block="block" :resolve="mediaUrl" />
        </div>
      </div>

      <Row :gap="3" class="mt-16">
        <Button intent="outline" size="sm" @click="router.push('/')">‹ Back to gallery</Button>
        <Button intent="quiet" size="sm" @click="router.push('/editor')">Edit this layout →</Button>
      </Row>
    </article>
  </div>

  <div v-else class="center min-h-[60vh]">
    <Stack :gap="3" align="center">
      <Text variant="heading">Project not found</Text>
      <Button intent="outline" @click="router.push('/')">Back to gallery</Button>
    </Stack>
  </div>
</template>

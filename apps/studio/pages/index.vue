<script setup lang="ts">
/**
 * index.vue — the template gallery, as a carousel.
 *
 * Browses a *set of distinct site designs*, one at a time. Each slide is a
 * black-and-white outline wireframe of the template (`TemplateWireframe`), drawn
 * straight from its block list; the active card sits centred with its neighbours
 * peeking and dimmed. Arrows, the ←/→ keys and touch swipe move between them, and
 * opening a card hands off to the full-colour render at `/projects/[slug]`.
 *
 * Translation uses container-query units (`cqw`) so the geometry is correct at
 * any viewport without measuring the DOM, and the slide transition is killed by
 * the global reduced-motion rule.
 */
import { Stack, Row, Text, Badge, Button, useHotkey } from '@cargo/ui'

const { templates } = useStudio()

const index = ref(0)
const last = computed(() => Math.max(0, templates.value.length - 1))
const active = computed(() => templates.value[index.value])

function go(to: number): void {
  index.value = Math.min(last.value, Math.max(0, to))
}
const next = (): void => go(index.value + 1)
const prev = (): void => go(index.value - 1)

useHotkey('arrowright', next)
useHotkey('arrowleft', prev)

// Pointer swipe — record where a drag began, act on release, and suppress the
// click that follows a real swipe so it doesn't also navigate.
const dragX = ref<number | null>(null)
const swiped = ref(false)
const THRESHOLD = 48

function onDown(e: PointerEvent): void {
  dragX.value = e.clientX
  swiped.value = false
}
function onUp(e: PointerEvent): void {
  if (dragX.value === null) return
  const dx = e.clientX - dragX.value
  if (Math.abs(dx) > THRESHOLD) {
    swiped.value = true
    dx < 0 ? next() : prev()
  }
  dragX.value = null
}

function open(slug: string): void {
  if (swiped.value) return
  navigateTo(`/projects/${slug}`)
}
</script>

<template>
  <div>
    <!-- masthead -->
    <section class="px-6 pt-[12vh] pb-8 max-w-[80rem] mx-auto">
      <Stack :gap="4">
        <Text variant="caps" tone="accent">Templates</Text>
        <Text as="h1" variant="display" balance class="max-w-[20ch]">
          Pick a starting point.
        </Text>
        <Text variant="subhead" tone="muted" class="max-w-[46ch]">
          A set of cinematic, silent-luxury site designs — browse the outlines,
          then open one in full.
        </Text>
      </Stack>
    </section>

    <!-- carousel -->
    <section class="pb-[10vh]">
      <div
        class="viewport"
        @pointerdown="onDown"
        @pointerup="onUp"
      >
        <div class="track" :style="{ '--i': index }">
          <article
            v-for="(tpl, i) in templates"
            :key="tpl.project.id"
            class="slide"
            :class="{ 'is-active': i === index }"
            :aria-current="i === index ? 'true' : undefined"
          >
            <button
              type="button"
              class="card"
              :tabindex="i === index ? 0 : -1"
              :aria-label="`Open ${tpl.project.title}`"
              @click="open(tpl.project.slug)"
            >
              <div class="card-frame">
                <TemplateWireframe :blocks="tpl.project.blocks" />
              </div>
            </button>

            <Row justify="between" align="start" class="card-meta px-1 pt-4">
              <Stack :gap="0">
                <Text as="h2" variant="heading" class="text-lg">{{ tpl.project.title }}</Text>
                <Text variant="caps" tone="muted">
                  {{ tpl.archetype }} · {{ tpl.theme }} · {{ tpl.blockCount }} blk
                </Text>
              </Stack>
              <Badge :status="tpl.project.status">{{ tpl.project.status }}</Badge>
            </Row>
          </article>
        </div>
      </div>

      <!-- controls -->
      <Row justify="between" align="center" class="max-w-[80rem] mx-auto px-6 mt-8">
        <Row :gap="2">
          <Button intent="outline" size="sm" :disabled="index === 0" aria-label="Previous template" @click="prev">←</Button>
          <Button intent="outline" size="sm" :disabled="index === last" aria-label="Next template" @click="next">→</Button>
        </Row>

        <Row :gap="3" align="center">
          <div class="ticks row gap-1.5" role="tablist" aria-label="Templates">
            <button
              v-for="(tpl, i) in templates"
              :key="tpl.project.id"
              type="button"
              class="tick"
              :class="{ 'tick--on': i === index }"
              :aria-label="`Go to ${tpl.project.title}`"
              :aria-selected="i === index"
              role="tab"
              @click="go(i)"
            />
          </div>
          <Text variant="caps" tone="muted" class="tabular-nums">
            {{ String(index + 1).padStart(2, '0') }} / {{ String(templates.length).padStart(2, '0') }}
          </Text>
        </Row>

        <Button intent="primary" size="sm" @click="active && open(active.project.slug)">
          Open {{ active?.project.title }} →
        </Button>
      </Row>
    </section>
  </div>
</template>

<style scoped>
.viewport {
  container-type: inline-size;
  overflow: hidden;
  width: 100%;
  touch-action: pan-y;
}

.track {
  display: flex;
  /* Centre the active slide: (100 - 72) / 2 = 14cqw of lead-in, then step by 72cqw. */
  transform: translateX(calc(14cqw - var(--i) * 72cqw));
  transition: transform var(--cg-duration-slow, 520ms) var(--cg-easing-standard, cubic-bezier(0.22, 1, 0.36, 1));
  will-change: transform;
}

.slide {
  flex: 0 0 72cqw;
  padding-inline: 1.5cqw;
  opacity: 0.4;
  transition: opacity var(--cg-duration-slow, 520ms) var(--cg-easing-standard, cubic-bezier(0.22, 1, 0.36, 1));
}
.slide.is-active {
  opacity: 1;
}

.card {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  text-align: left;
}

.card-frame {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: var(--cg-radius-sm, 0.25rem);
  box-shadow: var(--cg-shadow-lift, 0 24px 64px rgba(10, 10, 11, 0.12));
  outline: 1px solid var(--cg-line-subtle, rgba(255, 255, 255, 0.14));
  transition: transform var(--cg-duration-slow, 520ms) var(--cg-easing-standard, cubic-bezier(0.22, 1, 0.36, 1));
}
.is-active .card-frame:hover {
  transform: translateY(-4px) scale(1.01);
}
.card:focus-visible .card-frame {
  outline: 2px solid var(--cg-accent-base, #c79a78);
  outline-offset: 2px;
}

.ticks { align-items: center; }
.tick {
  width: 22px;
  height: 2px;
  border: 0;
  padding: 0;
  cursor: pointer;
  background: var(--cg-line-strong, rgba(255, 255, 255, 0.28));
  transition: background var(--cg-duration-base, 280ms) ease;
}
.tick--on {
  background: var(--cg-accent-base, #c79a78);
}
</style>

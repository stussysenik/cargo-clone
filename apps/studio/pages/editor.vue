<script setup lang="ts">
/**
 * editor.vue — the builder.
 *
 * Left rail composes a project: pick one, append blocks, reorder, restyle span,
 * edit text in place. Right pane is a live render through the very same
 * `BlockRenderer` the published site uses — true WYSIWYG, because there is only
 * one renderer. Every edit goes through the domain's immutable operations in
 * `useStudio`, so the preview is always a consistent Site, never a half-applied
 * mutation.
 */
import { Stack, Row, Text, Button, Badge, Switch } from '@cargo/ui'
import { BLOCK_LABELS, type Block, type BlockKind, type Span } from '@cargo/domain'

const { projects, mediaUrl, reorderBlocks, updateBlock, addBlock, removeBlockAt, site } = useStudio()

const selectedId = ref(projects.value[0]?.id ?? null)
const project = computed(() => (selectedId.value ? site.value.projects.get(selectedId.value) : undefined))

const ADD_KINDS: ReadonlyArray<BlockKind> = ['text', 'image', 'gallery', 'spacer', 'divider']
const SPANS: ReadonlyArray<Span> = [4, 6, 8, 12]

function editText(block: Extract<Block, { kind: 'text' }>, value: string): void {
  if (!project.value) return
  updateBlock(project.value.id, { ...block, content: value })
}

function setSpan(block: Block, span: Span): void {
  if (!project.value) return
  updateBlock(project.value.id, { ...block, span })
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-[24rem_1fr] min-h-[calc(100vh-3.5rem)]">
    <!-- ── rail ─────────────────────────────────────────────── -->
    <aside class="hairline-b lg:border-b-0 lg:border-r lg:border-line-hairline p-5 stack gap-6 overflow-y-auto">
      <Stack :gap="2">
        <Text variant="caps">Project</Text>
        <select
          v-model="selectedId"
          class="h-9 px-3 bg-surface-raised rounded-sm ring-1 ring-line-subtle text-sm text-ink-base outline-none"
        >
          <option v-for="p in projects" :key="p.id" :value="p.id">{{ p.title }}</option>
        </select>
      </Stack>

      <Stack :gap="2">
        <Text variant="caps">Add block</Text>
        <Row :gap="1" wrap>
          <Button
            v-for="kind in ADD_KINDS"
            :key="kind"
            intent="outline"
            size="sm"
            @click="project && addBlock(project.id, kind)"
          >+ {{ BLOCK_LABELS[kind] }}</Button>
        </Row>
      </Stack>

      <Stack v-if="project" :gap="2">
        <Text variant="caps">Layers · {{ project.blocks.length }}</Text>
        <ul class="stack gap-2 list-none p-0 m-0">
          <li
            v-for="(block, i) in project.blocks"
            :key="block.id"
            class="sheet ring-line p-3 stack gap-2"
          >
            <Row justify="between">
              <Badge status="neutral">{{ BLOCK_LABELS[block.kind] }}</Badge>
              <Row :gap="1">
                <Button intent="quiet" size="sm" :disabled="i === 0" @click="reorderBlocks(project.id, i, i - 1)">↑</Button>
                <Button intent="quiet" size="sm" :disabled="i === project.blocks.length - 1" @click="reorderBlocks(project.id, i, i + 1)">↓</Button>
                <Button intent="quiet" size="sm" @click="removeBlockAt(project.id, i)">✕</Button>
              </Row>
            </Row>

            <input
              v-if="block.kind === 'text'"
              :value="block.content"
              class="h-8 px-2 bg-surface-canvas rounded-xs ring-1 ring-line-subtle text-sm text-ink-base outline-none"
              @input="editText(block, ($event.target as HTMLInputElement).value)"
            />

            <Row :gap="1">
              <Text variant="caption" tone="faint">span</Text>
              <button
                v-for="s in SPANS"
                :key="s"
                type="button"
                class="w-6 h-6 center text-xs rounded-xs border-0 cursor-pointer will-fade"
                :class="block.span === s ? 'bg-accent-base text-accent-contrast' : 'bg-surface-canvas text-ink-muted'"
                @click="setSpan(block, s)"
              >{{ s }}</button>
            </Row>
          </li>
        </ul>
      </Stack>
    </aside>

    <!-- ── live preview ─────────────────────────────────────── -->
    <section v-if="project" :style="{ background: project.colorway.background }" class="p-8 overflow-y-auto">
      <div class="max-w-[60rem] mx-auto">
        <Text as="h1" variant="display" :style="{ color: project.colorway.foreground }" class="mb-8">
          {{ project.title }}
        </Text>
        <div class="grid grid-cols-12 gap-5 items-end">
          <div
            v-for="block in project.blocks"
            :key="block.id"
            v-motion
            :style="{ gridColumn: `span ${block.span} / span ${block.span}` }"
          >
            <BlockRenderer :block="block" :resolve="mediaUrl" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

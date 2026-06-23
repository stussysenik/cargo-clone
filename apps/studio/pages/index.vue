<script setup lang="ts">
/**
 * index.vue — the gallery. A cinematic masthead over a fluid project grid.
 *
 * Reads straight from the reactive `Site`; each card is a portfolio project with
 * its cover, year and publish status. Entrances play through the active motion
 * engine via `v-motion`, so switching engines in the inspector visibly changes
 * how this page arrives.
 */
import { Grid, Frame, Stack, Row, Text, Badge } from '@cargo/ui'

const { projects, mediaUrl, site } = useStudio()
</script>

<template>
  <div>
    <!-- masthead -->
    <section class="px-6 pt-[14vh] pb-[8vh] max-w-[80rem] mx-auto">
      <Stack :gap="5">
        <Text variant="caps" tone="accent">{{ site.meta.tagline }}</Text>
        <Text as="h1" variant="display" balance class="max-w-[18ch]">
          A studio for form, restraint and light.
        </Text>
        <Text variant="subhead" tone="muted" class="max-w-[46ch]">
          Selected works in fashion and industrial design — a silent-luxury
          portfolio, composed block by block.
        </Text>
      </Stack>
    </section>

    <!-- grid -->
    <section class="px-6 pb-[12vh] max-w-[80rem] mx-auto">
      <Grid v-motion:list min="22rem" :gap="6">
        <NuxtLink
          v-for="project in projects"
          :key="project.id"
          v-motion
          :to="`/projects/${project.slug}`"
          class="no-underline group"
        >
          <Stack :gap="3">
            <Frame :style="{ background: project.colorway.background }" radius="sm">
              <template #cover>
                <img
                  v-if="project.cover"
                  :src="mediaUrl(project.cover)"
                  :alt="project.title"
                  class="fill object-cover opacity-90 group-hover:opacity-100 will-fade"
                  loading="lazy"
                />
              </template>
            </Frame>
            <Row justify="between" align="start">
              <Stack :gap="0">
                <Text as="h3" variant="heading" class="text-lg">{{ project.title }}</Text>
                <Text variant="caption" tone="muted">{{ project.summary }} · {{ project.year }}</Text>
              </Stack>
              <Badge :status="project.status">{{ project.status }}</Badge>
            </Row>
          </Stack>
        </NuxtLink>
      </Grid>
    </section>
  </div>
</template>

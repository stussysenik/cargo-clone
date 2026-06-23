<script setup lang="ts">
/**
 * AppHeader — fixed, hairline-bordered chrome. Wordmark, primary nav, and the
 * affordances that advertise the app's two party tricks: the ⌘K launcher and the
 * live theme toggle. Everything here also exists as a command; this is just the
 * visible shortcut to it.
 */
import { Row, Button, Kbd, Text } from '@cargo/ui'

const { togglePalette, toggleDev } = useUiState()
const { setTheme, site } = useStudio()
const route = useRoute()

const links = [
  { to: '/', label: 'Gallery' },
  { to: '/editor', label: 'Editor' },
  { to: '/lab', label: 'Lab' },
]
</script>

<template>
  <header class="fixed top-0 inset-x-0 z-sticky row between px-6 h-14 hairline-b bg-[var(--cg-surface-canvas)]/80 backdrop-blur-md">
    <Row :gap="6">
      <NuxtLink to="/" class="no-underline">
        <Text as="span" variant="caps" tone="strong">ATELIER ◇ NOIR</Text>
      </NuxtLink>
      <Row :gap="4" class="hidden sm:flex">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="text-sm no-underline will-fade"
          :class="route.path === link.to ? 'text-ink-strong' : 'text-ink-muted hover:text-ink-base'"
        >{{ link.label }}</NuxtLink>
      </Row>
    </Row>

    <Row :gap="3">
      <Button intent="quiet" size="sm" @click="setTheme(site.theme === 'noir' ? 'bone' : 'noir')">
        {{ site.theme === 'noir' ? '○ Light' : '● Dark' }}
      </Button>
      <Button intent="quiet" size="sm" @click="toggleDev">◇ Inspect</Button>
      <Button intent="outline" size="sm" @click="togglePalette">
        Search<template #trail><Kbd keys="mod+k" /></template>
      </Button>
    </Row>
  </header>
</template>

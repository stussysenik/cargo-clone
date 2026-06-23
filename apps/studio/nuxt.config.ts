/**
 * nuxt.config.ts — studio shell.
 *
 * Loads the layered stylesheet in order (Pico base → UnoCSS-emitted tokens via
 * the module → @cargo/ui fonts/utilities), registers UnoCSS, and transpiles the
 * workspace packages so their TS/Vue ships through Nuxt's pipeline. SSR stays on:
 * the domain is isomorphic, so pages render server-side and hydrate.
 */

import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  modules: ['@unocss/nuxt'],

  css: [
    '@picocss/pico/css/pico.classless.min.css',
    '@cargo/ui/style',
  ],

  // Workspace packages are source-only; let Nuxt compile them.
  build: {
    transpile: ['@cargo/ui', '@cargo/motion', '@cargo/domain', '@cargo/tokens', '@cargo/unocss-preset'],
  },

  app: {
    head: {
      title: 'Cargo — Cinematic Portfolios',
      htmlAttrs: { 'data-theme': 'noir', lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'A silent-luxury portfolio & website builder.' },
      ],
    },
  },

  typescript: { strict: true, typeCheck: false },
})

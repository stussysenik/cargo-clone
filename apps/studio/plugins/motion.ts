/**
 * motion.ts — register `v-motion` app-wide.
 *
 * Universal so the directive resolves during SSR; its mount/unmount hooks only
 * fire on the client (Vue never runs directive lifecycle on the server), so the
 * animation plays after hydration. Registering here means any page can write
 * `v-motion` / `v-motion:list` without importing it, always routed through the
 * currently-selected engine in @cargo/motion.
 */

import { vMotion } from '@cargo/ui'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('motion', vMotion)
})

/**
 * useMotion.ts — Vue reactivity over the @cargo/motion registry.
 *
 * Exposes the active engine as a `ref` that tracks the registry's `onChange`, a
 * `use()` to hot-swap it, and a `vMotion` directive that plays an entrance on
 * mount and a FLIP `list` when bound to a container. Components stay engine-blind;
 * flipping every animation in the app to GSAP is one `use('gsap')` call.
 */

import { type Directive, onBeforeUnmount, readonly, ref } from 'vue'
import { type MotionEngine, motion } from '@cargo/motion'

const engine = ref<MotionEngine>(motion.engine)
motion.onChange((next) => {
  engine.value = next
})

export function useMotion() {
  return {
    engine: readonly(engine),
    engines: motion.engines,
    use: (next: MotionEngine) => motion.use(next),
    enter: (el: Element) => motion.active.enter(el),
    leave: (el: Element) => motion.active.leave(el),
    list: (el: Element) => motion.active.list(el),
  }
}

/**
 * `v-motion` — entrance on insert; `v-motion:list` auto-animates a container's
 * children as they add/remove/reorder, through whichever engine is active.
 */
export const vMotion: Directive<HTMLElement, void> = {
  mounted(el, binding) {
    if (binding.arg === 'list') {
      const cleanup = motion.active.list(el)
      ;(el as HTMLElement & { _cleanup?: () => void })._cleanup = cleanup
    } else {
      motion.active.enter(el)
    }
  },
  beforeUnmount(el) {
    ;(el as HTMLElement & { _cleanup?: () => void })._cleanup?.()
  },
}

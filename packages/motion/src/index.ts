/**
 * @cargo/motion — one motion language, swappable engines.
 *
 *   import { motion } from '@cargo/motion'
 *   motion.active.enter(el)        // animate with whatever's selected
 *   await motion.use('gsap')       // hot-swap the engine, app-wide
 *
 * Components depend on the `MotionAdapter` interface; the engine behind it is a
 * runtime detail. Native always works; GSAP and AutoAnimate load on demand.
 */

export * from './types'
export { createNativeAdapter } from './native'
export { createGsapAdapter } from './gsap'
export { createAutoAnimateAdapter } from './auto-animate'
export { MotionRegistry, motion } from './registry'

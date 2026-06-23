/**
 * gsap.ts — the GSAP strategy.
 *
 * Maps our engine-neutral `Tweenable` onto GSAP's API (note: GSAP thinks in
 * seconds, we think in ms — converted here, once). List reflow delegates to the
 * native FLIP rather than pulling in GSAP's Flip plugin, keeping the dependency
 * surface to GSAP core. If GSAP can't be loaded we hand back the native adapter
 * so the app degrades silently instead of breaking.
 */

import { createNativeAdapter } from './native'
import { softImport } from './load'
import {
  DEFAULT_CONTEXT,
  type MotionAdapter,
  type MotionContext,
  type MotionHandle,
  SETTLED,
  type Tweenable,
  type TweenOptions,
} from './types'

/** The slice of GSAP we actually touch — typed locally so we never import its types. */
interface GsapTween {
  kill: () => void
  then: (onfulfilled: () => void) => Promise<void>
}
interface GsapLike {
  to: (target: Element, vars: Record<string, unknown>) => GsapTween
  fromTo: (
    target: Element,
    from: Record<string, unknown>,
    to: Record<string, unknown>,
  ) => GsapTween
}

function vars(t: Tweenable): Record<string, unknown> {
  const v: Record<string, unknown> = {}
  if (t.opacity !== undefined) v.opacity = t.opacity
  if (t.x !== undefined) v.x = t.x
  if (t.y !== undefined) v.y = t.y
  if (t.scale !== undefined) v.scale = t.scale
  if (t.rotate !== undefined) v.rotation = t.rotate
  if (t.blur !== undefined) v.filter = `blur(${t.blur}px)`
  return v
}

function timing(opts: TweenOptions, ctx: MotionContext): Record<string, unknown> {
  return {
    duration: (opts.duration ?? ctx.baseDuration) / 1000,
    delay: (opts.delay ?? 0) / 1000,
    ease: 'power3.out',
  }
}

function wrap(tween: GsapTween): MotionHandle {
  return {
    finished: tween.then(() => undefined),
    cancel: () => tween.kill(),
  }
}

export async function createGsapAdapter(
  ctx: MotionContext = DEFAULT_CONTEXT,
): Promise<MotionAdapter> {
  const gsap = await softImport<GsapLike>('gsap')
  const native = createNativeAdapter(ctx)
  if (!gsap) return { ...native, name: 'gsap' } // graceful degrade, honest label

  return {
    name: 'gsap',

    animate: (el, opts) => {
      if (ctx.reducedMotion) return SETTLED
      const to = { ...vars(opts.to ?? {}), ...timing(opts, ctx) }
      return wrap(
        opts.from ? gsap.fromTo(el, vars(opts.from), to) : gsap.to(el, to),
      )
    },

    enter: (el, opts) => {
      if (ctx.reducedMotion) return SETTLED
      return wrap(
        gsap.fromTo(
          el,
          vars(opts?.from ?? { opacity: 0, y: 14 }),
          { ...vars({ opacity: 1, y: 0 }), ...timing(opts ?? {}, ctx) },
        ),
      )
    },

    leave: (el, opts) => {
      if (ctx.reducedMotion) return SETTLED
      return wrap(
        gsap.to(el, {
          ...vars(opts?.to ?? { opacity: 0, y: -10 }),
          ...timing({ duration: ctx.baseDuration * 0.6, ...opts }, ctx),
        }),
      )
    },

    // GSAP core has no FLIP; the native implementation is perfectly good here.
    list: native.list,
  }
}

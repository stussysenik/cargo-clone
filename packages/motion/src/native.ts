/**
 * native.ts — the always-available engine.
 *
 * Built on the Web Animations API plus a hand-rolled FLIP for lists, so it has
 * zero dependencies and works the instant the package loads. Every other adapter
 * falls back to this one when its library is absent, which is why `list()` here
 * is a real FLIP implementation rather than a stub.
 */

import {
  DEFAULT_CONTEXT,
  type MotionAdapter,
  type MotionContext,
  type MotionHandle,
  SETTLED,
  type Tweenable,
  type TweenOptions,
} from './types'

/** Compose our `Tweenable` into a single CSS transform string. */
function toTransform(t: Tweenable): string {
  const parts: string[] = []
  if (t.x !== undefined || t.y !== undefined) {
    parts.push(`translate(${t.x ?? 0}px, ${t.y ?? 0}px)`)
  }
  if (t.scale !== undefined) parts.push(`scale(${t.scale})`)
  if (t.rotate !== undefined) parts.push(`rotate(${t.rotate}deg)`)
  return parts.length > 0 ? parts.join(' ') : 'none'
}

function toKeyframe(t: Tweenable): Keyframe {
  const frame: Keyframe = { transform: toTransform(t) }
  if (t.opacity !== undefined) frame.opacity = t.opacity
  if (t.blur !== undefined) frame.filter = `blur(${t.blur}px)`
  return frame
}

function run(el: Element, frames: Keyframe[], opts: TweenOptions, ctx: MotionContext): MotionHandle {
  if (ctx.reducedMotion) return SETTLED
  const animation = el.animate(frames, {
    duration: opts.duration ?? ctx.baseDuration,
    delay: opts.delay ?? 0,
    easing: opts.easing ?? ctx.baseEasing,
    fill: 'both',
  })
  return {
    finished: animation.finished.then(() => undefined).catch(() => undefined),
    cancel: () => animation.cancel(),
  }
}

export function createNativeAdapter(ctx: MotionContext = DEFAULT_CONTEXT): MotionAdapter {
  return {
    name: 'native',

    animate: (el, opts) =>
      run(el, [toKeyframe(opts.from ?? {}), toKeyframe(opts.to ?? {})], opts, ctx),

    enter: (el, opts) =>
      run(
        el,
        [toKeyframe(opts?.from ?? { opacity: 0, y: 12, blur: 4 }), toKeyframe({ opacity: 1, y: 0, blur: 0 })],
        opts ?? {},
        ctx,
      ),

    leave: (el, opts) =>
      run(
        el,
        [toKeyframe({ opacity: 1 }), toKeyframe(opts?.to ?? { opacity: 0, y: -8 })],
        { duration: ctx.baseDuration * 0.6, ...opts },
        ctx,
      ),

    /** FLIP: snapshot positions, let the DOM mutate, then play the delta. */
    list: (container) => {
      if (ctx.reducedMotion) return () => {}
      const positions = new WeakMap<Element, DOMRect>()
      const snapshot = (): void => {
        for (const child of Array.from(container.children)) {
          positions.set(child, child.getBoundingClientRect())
        }
      }
      const play = (): void => {
        for (const child of Array.from(container.children)) {
          const first = positions.get(child)
          if (!first) continue
          const last = child.getBoundingClientRect()
          const dx = first.left - last.left
          const dy = first.top - last.top
          if (dx === 0 && dy === 0) continue
          run(child, [toKeyframe({ x: dx, y: dy }), toKeyframe({ x: 0, y: 0 })], {}, ctx)
        }
      }
      const observer = new MutationObserver(() => {
        play()
        snapshot()
      })
      snapshot()
      observer.observe(container, { childList: true })
      return () => observer.disconnect()
    },
  }
}

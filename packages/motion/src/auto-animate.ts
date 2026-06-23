/**
 * auto-animate.ts — the AutoAnimate strategy.
 *
 * AutoAnimate's entire reason for existing is the `list` case: attach it to a
 * container and add/remove/move just animate. So this adapter routes `list()` to
 * the real library and borrows the native engine for the explicit tween verbs,
 * which AutoAnimate intentionally doesn't cover. Best tool for each job, one
 * uniform interface over both.
 */

import { createNativeAdapter } from './native'
import { softImport } from './load'
import { DEFAULT_CONTEXT, type MotionAdapter, type MotionContext } from './types'

type AutoAnimateFn = (
  el: Element,
  options?: { duration?: number; easing?: string; disrespectUserMotionPreference?: boolean },
) => { destroy: () => void } | void

export async function createAutoAnimateAdapter(
  ctx: MotionContext = DEFAULT_CONTEXT,
): Promise<MotionAdapter> {
  const autoAnimate = await softImport<AutoAnimateFn>('@formkit/auto-animate')
  const native = createNativeAdapter(ctx)

  return {
    name: 'auto-animate',
    animate: native.animate,
    enter: native.enter,
    leave: native.leave,

    list: (container) => {
      if (ctx.reducedMotion || !autoAnimate) return native.list(container)
      const controller = autoAnimate(container, {
        duration: ctx.baseDuration,
        easing: ctx.baseEasing,
      })
      return () => controller?.destroy()
    },
  }
}

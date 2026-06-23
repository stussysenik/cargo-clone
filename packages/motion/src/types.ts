/**
 * types.ts — the animation contract.
 *
 * The whole point of this package: define motion in terms every engine can
 * honour, so call sites depend on *this* interface and never on GSAP or
 * AutoAnimate directly. Swapping engines becomes a one-line registry change with
 * zero edits to components. This is the Strategy pattern, typed.
 */

/** Engine-neutral transform/opacity target. Pixels and degrees, not strings. */
export interface Tweenable {
  readonly opacity?: number
  readonly x?: number
  readonly y?: number
  readonly scale?: number
  readonly rotate?: number
  readonly blur?: number
}

export interface TweenOptions {
  readonly duration?: number
  readonly delay?: number
  readonly easing?: string
  readonly from?: Tweenable
  readonly to?: Tweenable
}

/** A running animation. `finished` resolves on completion or cancellation. */
export interface MotionHandle {
  readonly finished: Promise<void>
  cancel: () => void
}

/**
 * What every engine must implement. Deliberately small: four verbs cover the
 * portfolio surface — tween a thing, bring it in, take it out, and keep a list
 * fluid as items move (FLIP). Anything richer is composed from these.
 */
export interface MotionAdapter {
  readonly name: MotionEngine
  /** Tween an element toward `to`, optionally from `from`. */
  animate: (el: Element, opts: TweenOptions) => MotionHandle
  /** Entrance for a freshly-mounted element. */
  enter: (el: Element, opts?: TweenOptions) => MotionHandle
  /** Exit; resolve `finished` before the element is removed. */
  leave: (el: Element, opts?: TweenOptions) => MotionHandle
  /** Auto-animate reflows within a container (add/remove/move). Returns cleanup. */
  list: (container: Element) => () => void
}

export type MotionEngine = 'native' | 'gsap' | 'auto-animate'

/** Ambient preferences threaded into every adapter at construction. */
export interface MotionContext {
  readonly reducedMotion: boolean
  readonly baseDuration: number
  readonly baseEasing: string
}

export const DEFAULT_CONTEXT: MotionContext = {
  reducedMotion: false,
  baseDuration: 520,
  baseEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
}

/** A handle that is already finished — for the reduced-motion fast path. */
export const SETTLED: MotionHandle = {
  finished: Promise.resolve(),
  cancel: () => {},
}

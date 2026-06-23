/**
 * registry.ts — the runtime switch.
 *
 * Holds the set of available engines and which one is active. Components call
 * `registry.active.enter(...)`; swapping the whole app's motion language is then
 * `await registry.use('gsap')`. Engines are lazily constructed and cached, so an
 * engine you never select never loads its library. This is the one intentionally
 * stateful object in the package — the seam the rest stays pure around.
 */

import { createAutoAnimateAdapter } from './auto-animate'
import { createGsapAdapter } from './gsap'
import { createNativeAdapter } from './native'
import {
  DEFAULT_CONTEXT,
  type MotionAdapter,
  type MotionContext,
  type MotionEngine,
} from './types'

type AdapterFactory = (ctx: MotionContext) => MotionAdapter | Promise<MotionAdapter>

export class MotionRegistry {
  readonly #factories: ReadonlyMap<MotionEngine, AdapterFactory>
  readonly #cache = new Map<MotionEngine, MotionAdapter>()
  #context: MotionContext
  #active: MotionAdapter
  #listeners = new Set<(engine: MotionEngine) => void>()

  constructor(context: MotionContext = DEFAULT_CONTEXT) {
    this.#context = context
    this.#factories = new Map<MotionEngine, AdapterFactory>([
      ['native', createNativeAdapter],
      ['gsap', createGsapAdapter],
      ['auto-animate', createAutoAnimateAdapter],
    ])
    // Native is synchronous and dependency-free, so it's always ready up front.
    this.#active = createNativeAdapter(context)
    this.#cache.set('native', this.#active)
  }

  get active(): MotionAdapter {
    return this.#active
  }

  get engine(): MotionEngine {
    return this.#active.name
  }

  get engines(): ReadonlyArray<MotionEngine> {
    return [...this.#factories.keys()]
  }

  /** Activate an engine, constructing+caching it on first use. */
  async use(engine: MotionEngine): Promise<MotionAdapter> {
    const cached = this.#cache.get(engine)
    if (cached) {
      this.#commit(cached)
      return cached
    }
    const factory = this.#factories.get(engine)
    if (!factory) throw new Error(`Unknown motion engine: ${engine}`)
    const adapter = await factory(this.#context)
    this.#cache.set(engine, adapter)
    this.#commit(adapter)
    return adapter
  }

  /** Re-tune ambient context (e.g. user toggles reduced motion); rebuilds cache. */
  configure(context: Partial<MotionContext>): void {
    this.#context = { ...this.#context, ...context }
    this.#cache.clear()
    const native = createNativeAdapter(this.#context)
    this.#cache.set('native', native)
    const reselect = this.#active.name
    this.#active = native
    void this.use(reselect)
  }

  /** Subscribe to engine changes — the dev overlay and ⌘K palette use this. */
  onChange(listener: (engine: MotionEngine) => void): () => void {
    this.#listeners.add(listener)
    return () => this.#listeners.delete(listener)
  }

  #commit(adapter: MotionAdapter): void {
    this.#active = adapter
    for (const listener of this.#listeners) listener(adapter.name)
  }
}

/** App-wide singleton — composables wrap this in Vue reactivity. */
export const motion = new MotionRegistry()

/**
 * useHotkey.ts — declarative keyboard bindings, SSR-safe.
 *
 * `useHotkey('mod+k', open)` binds Cmd-K on macOS and Ctrl-K elsewhere via the
 * `mod` alias. Listeners attach on mount and detach on unmount, and nothing
 * touches `window` until the client, so it's safe under Nuxt SSR.
 */

import { onBeforeUnmount, onMounted } from 'vue'

type Handler = (event: KeyboardEvent) => void

interface Combo {
  readonly key: string
  readonly mod: boolean
  readonly shift: boolean
  readonly alt: boolean
}

function parse(spec: string): Combo {
  const parts = spec.toLowerCase().split('+')
  return {
    key: parts[parts.length - 1] ?? '',
    mod: parts.includes('mod') || parts.includes('cmd') || parts.includes('ctrl'),
    shift: parts.includes('shift'),
    alt: parts.includes('alt'),
  }
}

function matches(event: KeyboardEvent, combo: Combo): boolean {
  const modPressed = event.metaKey || event.ctrlKey
  return (
    event.key.toLowerCase() === combo.key &&
    modPressed === combo.mod &&
    event.shiftKey === combo.shift &&
    event.altKey === combo.alt
  )
}

export function useHotkey(spec: string, handler: Handler, options: { preventDefault?: boolean } = {}): void {
  const combo = parse(spec)
  const listener = (event: KeyboardEvent): void => {
    if (!matches(event, combo)) return
    if (options.preventDefault !== false) event.preventDefault()
    handler(event)
  }
  onMounted(() => globalThis.addEventListener('keydown', listener))
  onBeforeUnmount(() => globalThis.removeEventListener('keydown', listener))
}

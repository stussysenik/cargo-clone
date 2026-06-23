/**
 * command.ts — the command contract for the palette.
 *
 * A command is pure data plus a `run` thunk. Keeping the type here (not inside
 * the SFC) lets the app declare its command registry in plain TypeScript and
 * feed it to the palette, the dev overlay, or a future menu bar interchangeably.
 */

export interface Command {
  readonly id: string
  readonly title: string
  readonly group?: string
  /** Keyboard hint shown on the right, e.g. `'mod+k'`. Rendered by Kbd. */
  readonly hint?: string
  /** Extra text folded into fuzzy matching but not displayed. */
  readonly keywords?: string
  /** Glyph or short symbol shown as the leading affordance. */
  readonly icon?: string
  readonly run: () => void | Promise<void>
}

/** Text the fuzzy matcher searches for a command. */
export function commandHaystack(command: Command): string {
  return [command.title, command.group, command.keywords].filter(Boolean).join(' ')
}

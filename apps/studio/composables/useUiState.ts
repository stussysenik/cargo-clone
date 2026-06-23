/**
 * useUiState.ts — shared chrome state.
 *
 * The command palette and dev overlay are summoned from many places (a key
 * chord, a header button, a command), so their open-state lives here as shared
 * `useState` rather than in any one component. Single source, no prop-drilling.
 */

export function useUiState() {
  const paletteOpen = useState<boolean>('cargo:palette', () => false)
  const devOpen = useState<boolean>('cargo:dev', () => false)

  return {
    paletteOpen,
    devOpen,
    togglePalette: () => { paletteOpen.value = !paletteOpen.value },
    toggleDev: () => { devOpen.value = !devOpen.value },
  }
}

/**
 * useTheme.ts — reactive theme, reflected to the DOM.
 *
 * The single writer of `data-theme` on `<html>`, which is the attribute every
 * `--cg-*` variable keys off (see @cargo/tokens emit). Keeping one writer means
 * theme is never half-applied. State is module-level so every component observes
 * the same value without prop-drilling or a store.
 */

import { readonly, ref } from 'vue'

export type ThemeName = 'noir' | 'bone'

const current = ref<ThemeName>('noir')

function apply(name: ThemeName): void {
  current.value = name
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = name
  }
}

export function useTheme() {
  return {
    theme: readonly(current),
    set: apply,
    toggle: () => apply(current.value === 'noir' ? 'bone' : 'noir'),
    options: ['noir', 'bone'] as const,
  }
}

/**
 * pico-bridge.ts — harmonising the classless base with the token system.
 *
 * Pico styles bare HTML (`<button>`, `<article>`, `<nav>`) through its own
 * `--pico-*` variables. Rather than fight it, we remap those variables onto our
 * `--cg-*` tokens, so Pico's semantic defaults inherit the cinematic palette for
 * free. The result: write plain HTML, get the design system — and reach for
 * UnoCSS utilities only when you need to deviate.
 */

export const PICO_BRIDGE = `
:root {
  --pico-font-family: var(--cg-font-family-sans, sans-serif);
  --pico-font-family-sans-serif: var(--cg-font-family-sans, sans-serif);
  --pico-font-family-monospace: var(--cg-font-family-mono, monospace);
  --pico-line-height: 1.5;
  --pico-border-radius: var(--cg-radius-sm, 0.25rem);
  --pico-spacing: var(--cg-space-5, 1.5rem);
  --pico-transition: var(--cg-duration-base, 280ms) var(--cg-easing-standard, ease);

  --pico-background-color: var(--cg-surface-canvas);
  --pico-color: var(--cg-ink-base);
  --pico-h1-color: var(--cg-ink-strong);
  --pico-h2-color: var(--cg-ink-strong);
  --pico-h3-color: var(--cg-ink-strong);
  --pico-muted-color: var(--cg-ink-muted);
  --pico-muted-border-color: var(--cg-line-hairline);
  --pico-primary: var(--cg-accent-base);
  --pico-primary-hover: var(--cg-accent-hover);
  --pico-primary-background: var(--cg-accent-base);
  --pico-primary-inverse: var(--cg-accent-contrast);
  --pico-border-color: var(--cg-line-subtle);
  --pico-card-background-color: var(--cg-surface-raised);
  --pico-card-border-color: var(--cg-line-hairline);
  --pico-form-element-background-color: var(--cg-surface-raised);
  --pico-form-element-border-color: var(--cg-line-subtle);
  --pico-form-element-color: var(--cg-ink-base);
}
`.trim()

# Cargo

A cinematic, headless **portfolio & website builder** — a silent-luxury spec build
for fashion houses and industrial designers. Composed block by block, themed live,
animated through a swappable engine, and reachable entirely from a ⌘K palette.

> Turborepo · Nuxt 3 · Vue 3 · TypeScript (strict) · UnoCSS ⊕ Pico ⊕ Tachyons ⊕ CVA · oxlint

---

## The shape of it

```
cargo/
├── packages/
│   ├── tokens/          design system — primitives → semantic → types → emitters (immutable)
│   ├── unocss-preset/   layered styling — Pico base ⊕ UnoCSS ⊕ Tachyons utils ⊕ attributify
│   ├── motion/          universal animation adapter — GSAP ⇄ AutoAnimate ⇄ native, hot-swappable
│   ├── ui/              cinematic Vue kit — CVA-typed variants, ⌘K palette, Dear-ImGui dev panel
│   └── domain/          headless DDD core — entities, value objects, Result types, branded ids
└── apps/studio/         Nuxt app — gallery · project pages · block editor · component lab
```

Each package reads top-to-bottom as a system. Open `packages/tokens/src` in order —
`primitives.ts` (raw variables) → `semantic.ts` (meaning) → `types.ts` (the type
layer) → `emit.ts` (the functions) — and the whole design language is four files.

## The ideas on display

- **Immutable by default.** The domain never mutates; every edit returns a fresh
  `Site`. `as const`, `readonly`, `DeepReadonly`, frozen token graphs.
- **Correctness over convenience.** Fallible operations return `Result<T, E>`, never
  throw. Value objects (`Slug`, `AspectRatio`, `Colorway`) are correct by construction.
- **Nominal typing.** Branded ids (`SiteId`, `ProjectId`…) — same string at runtime,
  incompatible at compile time.
- **Exhaustiveness.** Content is a discriminated `Block` union; `assertNever` makes a
  new block kind a compile error everywhere it's unhandled.
- **Layered styling, no overlap.** Pico styles bare HTML (its vars remapped onto our
  tokens), UnoCSS supplies atoms + attributify, CVA owns stateful component variants.
- **One motion language, swappable engines.** Components depend on a `MotionAdapter`
  interface; `motion.use('gsap')` flips every animation app-wide.

## The surfaces

| Route            | What it is                                                            |
| ---------------- | --------------------------------------------------------------------- |
| `/`              | Cinematic gallery — fluid grid over the reactive `Site`               |
| `/projects/:slug`| A project rendered from its block list, in its own colourway          |
| `/editor`        | The builder — add / reorder / restyle blocks with a live WYSIWYG pane |
| `/lab`           | Component lab — split preview ⇆ exportable boilerplate + live controls |

Everything is reachable from **⌘K**: navigate, switch theme (Noir/Bone), hot-swap the
animation engine, toggle the **Dear-ImGui-style dev inspector** (drag it; the Base
Duration slider reconfigures every engine on the fly).

## Run it

```bash
pnpm install
pnpm dev          # turbo → nuxt dev at http://localhost:3000
pnpm build        # production build
pnpm typecheck    # strict tsc across packages
pnpm lint         # oxlint
```

## Notes

- The studio seed uses **deterministic ids and timestamps** so server and client
  hydrate to identical state (no UUID/clock mismatch).
- GSAP and AutoAnimate are **optional** peer deps, loaded through an indirect dynamic
  import; absent either, the engine degrades to the native WAAPI/FLIP adapter.

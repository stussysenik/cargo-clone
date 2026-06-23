/**
 * @cargo/domain — headless, framework-agnostic core.
 *
 * Nothing in here imports Vue, Nuxt or the DOM. It is the business model — the
 * part that would survive a rewrite of the entire front end. Organised as:
 *
 *   shared/        kernel: Result, branded ids, exhaustiveness
 *   value-objects/ correct-by-construction primitives (Slug, AspectRatio, …)
 *   entities/      identity-bearing aggregates (Site, Project, Block, …)
 *   services/      pure operations over them (layout, publish)
 */

// kernel
export * from './shared/result'
export * from './shared/brand'

// value objects
export * from './value-objects/slug'
export * from './value-objects/aspect-ratio'
export * from './value-objects/colorway'

// entities
export * from './entities/block'
export * from './entities/media-asset'
export * from './entities/project'
export * from './entities/collection'
export * from './entities/site'

// services
export * from './services/layout'
export * from './services/publish'

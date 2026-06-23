/**
 * load.ts — indirection so optional engines stay optional.
 *
 * Importing through a non-literal specifier means neither TypeScript nor the
 * bundler tries to resolve `gsap` / `@formkit/auto-animate` at build time. If the
 * package isn't installed the import simply rejects and the caller falls back to
 * the native engine. Optional dependencies, honestly modelled.
 */

export async function softImport<T>(specifier: string): Promise<T | null> {
  try {
    // The widened `string` type defeats static module resolution by design.
    const mod = (await import(/* @vite-ignore */ specifier)) as Record<string, unknown>
    return (mod as { default?: T }).default ?? (mod as unknown as T)
  } catch {
    return null
  }
}

/**
 * result.ts — fallible operations without exceptions.
 *
 * The domain never throws for expected failures; it returns a `Result`. Callers
 * are forced by the type system to handle both arms, which is the whole point:
 * correctness you can't forget to check. `Result` is a discriminated union, so
 * `switch (r.ok)` is exhaustively checkable.
 */

export type Ok<T> = { readonly ok: true; readonly value: T }
export type Err<E> = { readonly ok: false; readonly error: E }
export type Result<T, E = DomainError> = Ok<T> | Err<E>

export const ok = <T>(value: T): Ok<T> => ({ ok: true, value })
export const err = <E>(error: E): Err<E> => ({ ok: false, error })

export const isOk = <T, E>(r: Result<T, E>): r is Ok<T> => r.ok
export const isErr = <T, E>(r: Result<T, E>): r is Err<E> => !r.ok

/** Transform the success arm; errors pass through untouched. */
export function map<T, U, E>(r: Result<T, E>, f: (value: T) => U): Result<U, E> {
  return r.ok ? ok(f(r.value)) : r
}

/** Chain a fallible step; short-circuits on the first error. */
export function flatMap<T, U, E>(
  r: Result<T, E>,
  f: (value: T) => Result<U, E>,
): Result<U, E> {
  return r.ok ? f(r.value) : r
}

/** Collapse a list of results into a result of a list — all-or-nothing. */
export function all<T, E>(results: ReadonlyArray<Result<T, E>>): Result<T[], E> {
  const out: T[] = []
  for (const r of results) {
    if (!r.ok) return r
    out.push(r.value)
  }
  return ok(out)
}

/** Extract a value or fall back. Keeps call sites terse where a default is fine. */
export function unwrapOr<T, E>(r: Result<T, E>, fallback: T): T {
  return r.ok ? r.value : fallback
}

/** Structured, serialisable domain error — never a bare string or thrown `Error`. */
export interface DomainError {
  readonly code: DomainErrorCode
  readonly message: string
  readonly field?: string
}

export type DomainErrorCode =
  | 'INVALID_SLUG'
  | 'INVALID_ASPECT_RATIO'
  | 'INVALID_COLOR'
  | 'EMPTY_TITLE'
  | 'NOT_FOUND'
  | 'DUPLICATE'
  | 'ILLEGAL_TRANSITION'
  | 'OUT_OF_RANGE'

export function fail(
  code: DomainErrorCode,
  message: string,
  field?: string,
): Err<DomainError> {
  return err(field === undefined ? { code, message } : { code, message, field })
}

/** Compile-time exhaustiveness guard for discriminated unions. */
export function assertNever(value: never): never {
  throw new Error(`Unreachable: unhandled variant ${JSON.stringify(value)}`)
}

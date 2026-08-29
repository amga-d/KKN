/**
 * Paper-coloured placeholder shown while a lazy boundary resolves.
 *
 * Deliberately page-shaped rather than a spinner: on a slow village
 * connection a spinner reads as "stuck", while a placeholder that already has
 * the shape of the page reads as "almost there".
 *
 * This is used by the small Suspense boundaries the mini games need for
 * `useSearchParams`. It is NOT installed as a route-level `loading.tsx` — a
 * root loading file wraps the entire document in one Suspense boundary, which
 * makes React stream the whole page into a hidden staging container and leaves
 * a duplicate of the DOM behind.
 */
export function PageSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="min-h-dvh bg-paper px-5 py-10" aria-busy="true" aria-live="polite">
      <div className="mx-auto max-w-[680px] space-y-6">
        <div className="flex items-center gap-4">
          <span className="h-11 w-11 shrink-0 animate-pulse rounded-lg bg-paper-3" />
          <div className="flex-1 space-y-2">
            <span className="block h-3 w-24 animate-pulse rounded-full bg-paper-3" />
            <span className="block h-5 w-2/3 animate-pulse rounded-full bg-paper-3" />
          </div>
        </div>

        <span className="block h-px w-full bg-edge" />

        <div className="space-y-3">
          {Array.from({ length: rows }).map((_, i) => (
            <span
              key={i}
              className="block h-20 w-full animate-pulse rounded-xl bg-paper-2"
              style={{ animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>

        <p className="label-mono text-center text-ink-faint">sebentar ya...</p>
      </div>
    </div>
  );
}

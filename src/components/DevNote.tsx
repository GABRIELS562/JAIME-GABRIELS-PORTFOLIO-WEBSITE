/** Something still missing. Visible in development only; never in a build. */
export function DevNote({ children }: { children: string }) {
  if (!import.meta.env.DEV) return null
  return (
    <p className="rounded-ui border border-dashed border-line-strong px-4 py-3 text-sm text-muted">TODO: {children}</p>
  )
}

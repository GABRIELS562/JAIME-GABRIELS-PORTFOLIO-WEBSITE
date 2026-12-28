import type { ReactNode } from 'react'

type DisclosureProps = {
  label: string
  /** Disclosures with the same group close each other. */
  group?: string
  isOpenAtStart?: boolean
  onToggle?: (isOpen: boolean) => void
  children: ReactNode
}

/** A native <details>, so it works without JavaScript and is found by page search. */
export function Disclosure({ label, group, isOpenAtStart = false, onToggle, children }: DisclosureProps) {
  return (
    <details
      name={group}
      open={isOpenAtStart}
      onToggle={(event) => onToggle?.(event.currentTarget.open)}
      className="group border-t border-line"
    >
      <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-6 py-2 leading-snug font-medium hover:text-accent-text [&::-webkit-details-marker]:hidden">
        {label}
        <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M2 8h12" />
          <path d="M8 2v12" className="group-open:hidden" />
        </svg>
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  )
}

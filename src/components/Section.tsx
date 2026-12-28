import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  label: string
  heading: string
  lead?: string
  children: ReactNode
}

/** A page section: mono label, heading, optional lead, then content. */
export function Section({ id, label, heading, lead, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className="page py-(--section)">
      <div className="grid gap-x-12 gap-y-3 lg:grid-cols-3">
        <p className="label pt-2 text-muted">{label}</p>
        <div className="lg:col-span-2">
          <h2 id={headingId} className="text-heading leading-[1.12] font-[620] tracking-[-0.025em] text-balance">
            {heading}
          </h2>
          {lead && <p className="mt-4 max-w-[60ch] text-story leading-snug text-muted text-pretty">{lead}</p>}
        </div>
      </div>
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  )
}

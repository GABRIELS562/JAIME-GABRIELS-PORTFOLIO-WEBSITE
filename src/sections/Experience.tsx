import { Section } from '../components/Section'
import { content } from '../content'

const List = ({ items }: { items: readonly string[] }) => (
  <ul className="space-y-2">
    {items.map((item) => (
      <li key={item} className="relative pl-5 leading-snug before:absolute before:top-[0.6em] before:left-0 before:h-px before:w-2.5 before:bg-accent-text">
        {item}
      </li>
    ))}
  </ul>
)

export function Experience() {
  const { label, heading, context, cards, more, soleTag } = content.experience
  return (
    <Section id="experience" label={label} heading={heading} lead={context}>
      <div className="grid items-start gap-x-5 gap-y-7 md:grid-cols-2">
        {cards.map(({ title, situation, isSole, outcomes, built }) => (
          <article key={title} data-reveal="" className="relative rounded-ui border border-line bg-surface p-5 md:p-7">
            {isSole && (
              <p className="absolute -top-3 right-5 rounded-[4px] border border-accent-text bg-surface px-2 py-0.5 font-mono text-xs text-accent-text">
                {soleTag}
              </p>
            )}
            <h3 className="text-xl leading-snug font-semibold tracking-tight text-balance md:max-lg:min-h-[2lh]">{title}</h3>
            <p className="mt-2 text-muted text-pretty md:min-h-[2lh]">{situation}</p>
            <div className="mt-5">
              <List items={outcomes} />
            </div>
            <details className="group mt-5 border-t border-line">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                {more}
                <svg viewBox="0 0 16 16" className="size-4 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2 8h12" />
                  <path d="M8 2v12" className="group-open:hidden" />
                </svg>
              </summary>
              <div className="pb-1">
                <List items={built} />
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  )
}

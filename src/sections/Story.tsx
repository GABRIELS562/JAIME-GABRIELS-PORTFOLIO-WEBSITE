import { Section } from '../components/Section'
import { content } from '../content'

export function Story() {
  const { label, heading, lead, stops, carriedOver } = content.story
  return (
    <Section id="story" label={label} heading={heading} lead={lead}>
      <ol className="relative lg:ml-[calc((100%+3rem)/3)]">
        <span className="absolute top-2 bottom-2 left-[5px] w-0.5 bg-line" aria-hidden="true" />
        <span className="timeline-line absolute top-2 bottom-2 left-[5px] w-0.5 bg-accent" data-reveal="" aria-hidden="true" />
        {stops.map(({ role, place, dates, what, carried }) => (
          <li key={role} className="relative pb-12 pl-9 last:pb-0">
            <span className="absolute top-2 left-0 size-3 rounded-full border-2 border-accent bg-bg" aria-hidden="true" />
            <p className="font-mono text-sm text-muted">{dates}</p>
            <h3 className="mt-1 text-xl leading-snug font-semibold tracking-tight">{role}</h3>
            <p className="text-muted">{place}</p>
            <p className="mt-3 max-w-[62ch]">{what}</p>
            {import.meta.env.DEV && (
              <div className="mt-4 max-w-[62ch] rounded-ui border border-dashed border-line-strong px-4 py-3">
                <p className="label text-muted">Draft · {carriedOver}</p>
                <p className="mt-1">{carried.value}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  )
}

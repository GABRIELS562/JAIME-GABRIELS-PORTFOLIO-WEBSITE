import { Alarms } from '../components/Alarms'
import { ButtonLink } from '../components/ButtonLink'
import { Diagram } from '../components/Diagram'
import { content } from '../content'

export function Lessons() {
  const { heading, intro, evidence, items, diagram, diagramHeading, repo, source } = content.lessons
  return (
    <section id="lessons" aria-labelledby="lessons-heading" className="bg-surface">
      <div className="page py-(--section)">
        <h2 id="lessons-heading" className="heading max-w-[18ch]">{heading}</h2>
        <p className="mt-5 max-w-[56ch] text-story leading-snug text-pretty">{intro}</p>

        <div className="mt-14 space-y-14 md:mt-24 md:space-y-24">
          {items.map(({ id, title, paragraphs, source: record }) => (
            <article key={id} aria-labelledby={id} className="grid gap-x-12 gap-y-4 lg:grid-cols-2">
              <h3 id={id} className="max-w-[16ch] text-lead leading-tight font-extrabold text-balance">{title}</h3>
              <div>
                <div className="space-y-4">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph} className="max-w-[56ch] text-pretty">{paragraph}</p>
                  ))}
                </div>
                {id === 'alarm' && <Alarms />}
                <p className="mt-5">
                  <a href={record} className="link inline-flex min-h-11 items-center">
                    {evidence}
                    <span className="sr-only">: {title}</span>
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 md:mt-24">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-lead leading-tight font-extrabold">{diagramHeading}</h3>
            <ButtonLink target={repo}>{source}</ButtonLink>
          </div>
          <Diagram data={diagram} name="drift" />
        </div>
      </div>
    </section>
  )
}

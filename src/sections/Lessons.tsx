import { Alarms } from '../components/Alarms'
import { ButtonLink } from '../components/ButtonLink'
import { Diagram } from '../components/Diagram'
import { NEW_TAB, NewTabNote } from '../components/NewTab'
import { content } from '../content'

type Lesson = (typeof content.lessons.items)[number]

function LessonText({ lesson: { id, title, paragraphs, source } }: { lesson: Lesson }) {
  return (
    <div>
      <h3 id={id} className="max-w-[22ch] text-lead leading-tight font-extrabold text-balance">{title}</h3>
      <div className="mt-4 space-y-4">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[56ch] text-pretty">{paragraph}</p>
        ))}
      </div>
      <p className="mt-3">
        <a href={source} {...NEW_TAB} className="link inline-flex min-h-11 items-center">
          {content.lessons.evidence}
          <span className="sr-only">: {title}</span>
          <NewTabNote />
        </a>
      </p>
    </div>
  )
}

export function Lessons() {
  const { heading, intro, items, diagram, diagramHeading, repo, source } = content.lessons
  const [alarm, ...others] = items
  return (
    <section id="lessons" aria-labelledby="lessons-heading" className="bg-surface">
      <div className="page py-(--section)">
        <h2 id="lessons-heading" className="heading max-w-[18ch]">{heading}</h2>
        <p className="mt-5 max-w-[62ch] text-story leading-snug text-pretty">{intro}</p>

        <div className="mt-10 mb-6 flex flex-wrap items-center justify-between gap-4 md:mt-14">
          <h3 className="text-title font-extrabold">{diagramHeading}</h3>
          <ButtonLink href={repo}>{source}</ButtonLink>
        </div>
        <Diagram data={diagram} name="drift" />

        <article aria-labelledby={alarm.id} className="mt-16 grid items-center gap-x-12 gap-y-8 md:mt-24 lg:grid-cols-2">
          <LessonText lesson={alarm} />
          <Alarms />
        </article>
        <div className="mt-14 grid gap-x-12 gap-y-14 md:mt-20 lg:grid-cols-2">
          {others.map((lesson) => (
            <article key={lesson.id} aria-labelledby={lesson.id}>
              <LessonText lesson={lesson} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

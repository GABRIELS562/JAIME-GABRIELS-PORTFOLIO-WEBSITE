import { content } from '../content'

export function Story() {
  const { heading, paragraphs, work } = content.story
  return (
    <section id="story" aria-labelledby="story-heading" className="page grid gap-x-12 gap-y-6 py-(--section) lg:grid-cols-[1fr_2fr]">
      <h2 id="story-heading" className="heading">{heading}</h2>
      <div className="space-y-5 text-story leading-snug">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[58ch] text-pretty">{paragraph}</p>
        ))}
      </div>
      <article aria-labelledby="work-heading" className="mt-6 border-t-2 border-current pt-6 lg:col-start-2">
        <h3 id="work-heading" className="text-lead leading-tight font-extrabold text-balance">{work.title}</h3>
        <div className="mt-4 space-y-4">
          {work.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[62ch] text-pretty">{paragraph}</p>
          ))}
        </div>
      </article>
    </section>
  )
}

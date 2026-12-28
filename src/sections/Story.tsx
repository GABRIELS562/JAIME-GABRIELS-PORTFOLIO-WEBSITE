import { content } from '../content'

export function Story() {
  const { heading, paragraphs } = content.story
  return (
    <section id="story" aria-labelledby="story-heading" className="page grid gap-x-12 gap-y-6 py-(--section) lg:grid-cols-[1fr_2fr]">
      <h2 id="story-heading" className="heading">{heading}</h2>
      <div className="space-y-5 text-story leading-snug">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="max-w-[58ch] text-pretty">{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

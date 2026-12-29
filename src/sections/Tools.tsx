import { content } from '../content'

export function Tools() {
  const { heading, groups } = content.tools
  return (
    <section id="tools" aria-labelledby="tools-heading" className="page grid gap-x-12 gap-y-6 pb-(--section) lg:grid-cols-[1fr_2fr]">
      <h2 id="tools-heading" className="heading">{heading}</h2>
      <dl className="border-b border-line">
        {groups.map(({ name, items }) => (
          <div key={name} className="gap-x-6 border-t border-line py-3 leading-snug sm:grid sm:grid-cols-[11rem_1fr]">
            <dt className="font-bold">{name}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

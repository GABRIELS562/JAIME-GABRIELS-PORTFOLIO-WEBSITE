import { ButtonLink } from '../components/ButtonLink'
import { content } from '../content'

export function Hero() {
  const { hero, person } = content
  const facts = [
    { term: hero.facts.location, detail: person.location },
    { term: hero.facts.notice, detail: person.notice },
    { term: hero.facts.relocation, detail: person.relocation },
  ]

  return (
    <section id="top" aria-labelledby="name" className="page pt-8 pb-12 md:pt-20 md:pb-20">
      <h1 id="name" className="-ml-[0.04em] text-name leading-[0.95] font-[620] tracking-[-0.045em]">
        {person.name}
      </h1>
      <div className="mt-5 grid gap-x-12 gap-y-6 md:mt-10 lg:grid-cols-3">
        <p className="text-title leading-tight font-medium text-accent-text">{person.title}</p>
        <div className="lg:col-span-2">
          <p className="max-w-[38ch] text-story leading-snug text-balance md:max-w-[46ch]">{hero.story}</p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <ButtonLink target={person.cv} variant="primary" download>
              {hero.cvButton}
            </ButtonLink>
            <ButtonLink target={person.github}>{hero.githubButton}</ButtonLink>
          </div>
        </div>
      </div>
      <dl className="mt-10 grid border-t border-line gap-x-12 font-mono text-sm sm:grid-cols-3 md:mt-16">
        {facts.map(({ term, detail }) => (
          <div key={term} className="flex justify-between gap-4 border-b border-line py-3 sm:block sm:border-0">
            <dt className="text-muted">{term}</dt>
            <dd className="text-right sm:mt-1 sm:text-left">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

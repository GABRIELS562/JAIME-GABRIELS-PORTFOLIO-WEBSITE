import { ChainOfCustody } from '../chain/ChainOfCustody'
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
    <section id="top" aria-labelledby="name" className="page pt-8 pb-12 md:pt-12 md:pb-24">
      <h1 id="name" className="-ml-[0.04em] text-name leading-[0.95] font-[620] tracking-[-0.045em]">
        {person.name}
      </h1>
      <div className="mt-5 grid gap-x-12 gap-y-6 md:mt-7 lg:grid-cols-3">
        <p className="text-title leading-tight font-medium text-accent-text">{person.title}</p>
        <div className="lg:col-span-2 lg:row-span-2">
          <p className="max-w-[38ch] text-story leading-snug text-balance md:max-w-[46ch]">{hero.story}</p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <ButtonLink target={person.cv} variant="primary" download>
              {hero.cvButton}
            </ButtonLink>
            <ButtonLink target={person.github}>{hero.githubButton}</ButtonLink>
          </div>
        </div>
        <dl className="self-end font-mono text-sm max-lg:order-last">
          {facts.map(({ term, detail }) => (
            <div key={term} className="flex gap-4 py-0.5 max-lg:justify-between max-lg:border-b max-lg:border-line max-lg:py-3">
              <dt className="text-muted lg:w-28">{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-2 md:mt-6 lg:col-span-3">
          <ChainOfCustody />
        </div>
      </div>
    </section>
  )
}

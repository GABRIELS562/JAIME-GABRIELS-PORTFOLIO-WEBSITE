import { ChainOfCustody } from '../chain/ChainOfCustody'
import { Actions } from '../components/Actions'
import { content } from '../content'

export function Hero() {
  const { hero, person } = content
  return (
    <section
      id="top"
      aria-labelledby="name"
      className="page grid gap-x-14 gap-y-7 pt-6 pb-14 md:pt-10 md:pb-20 xl:grid-cols-[22rem_minmax(0,1fr)] xl:items-center xl:pt-14"
    >
      <div>
        <h1 id="name" className="-ml-[0.04em] text-name leading-[0.95] font-[620] tracking-[-0.045em]">
          {person.name.split(' ').map((part) => (
            <span key={part} className="xl:block">
              {part}{' '}
            </span>
          ))}
        </h1>
        <p className="mt-3 text-title leading-tight font-medium text-accent-text md:mt-5">{person.title}</p>
        <p className="mt-4 max-w-[46ch] text-story leading-snug text-pretty md:mt-5">{hero.story}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 font-mono text-[0.8125rem] leading-relaxed text-muted xl:flex-col">
          {hero.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className="mt-5 md:mt-7">
          <Actions hasEmail />
        </div>
      </div>
      <ChainOfCustody />
    </section>
  )
}

import { ChainOfCustody } from '../chain/ChainOfCustody'
import { Actions } from '../components/Actions'
import { content } from '../content'

export function Hero() {
  const { hero, person } = content
  return (
    <section id="top" aria-labelledby="name">
      <div className="page grid gap-x-12 gap-y-4 pt-5 pb-7 md:pt-8 md:pb-9 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div>
          <h1 id="name" className="text-name leading-none font-extrabold">{person.name}</h1>
          <p className="mt-1.5 text-title font-bold">{person.title}</p>
        </div>
        <div className="lg:row-span-2">
          <p className="max-w-[48ch] text-story leading-snug text-pretty lg:mt-1">{hero.story}</p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 text-[0.9375rem] text-muted">
            {hero.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <Actions />
      </div>
      <div className="bg-surface">
        <div className="page pt-6 pb-8 md:pt-7 md:pb-9">
          <ChainOfCustody />
        </div>
      </div>
    </section>
  )
}

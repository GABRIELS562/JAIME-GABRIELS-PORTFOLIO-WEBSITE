import { build } from '../build'
import { content } from '../content'
import { monthsBetween } from '../lib/months'

const BAR_HEIGHT = 40
const SCALE_HEIGHT = 52
const TICK = 6
const MONTHS_IN_YEAR = 12
const PART_GAP = 1

/** The whole career on one line, drawn to scale, with a tick for each year. */
function CareerLine() {
  const { career } = content.why
  const lengths = career.map(({ from, to }) => monthsBetween(from, to ?? build.date))
  const starts = lengths.map((_, index) => lengths.slice(0, index).reduce((sum, length) => sum + length, 0))
  const total = lengths.reduce((sum, length) => sum + length, 0)
  const firstJanuary = MONTHS_IN_YEAR - Number(career[0].from.slice(5)) + 1
  const years = Array.from({ length: Math.ceil((total - firstJanuary) / MONTHS_IN_YEAR) }, (_, year) => firstJanuary + year * MONTHS_IN_YEAR)
  return (
    <svg viewBox={`0 0 ${total} ${SCALE_HEIGHT}`} preserveAspectRatio="none" className="career h-13 w-full" data-reveal="" aria-hidden="true">
      {lengths.map((length, index) => (
        <rect key={starts[index]} x={starts[index]} width={length - PART_GAP} height={BAR_HEIGHT} data-part={index} />
      ))}
      <path d={years.map((x) => `M${x} ${BAR_HEIGHT + TICK / 2}v${TICK}`).join('')} />
    </svg>
  )
}

export function Why() {
  const { heading, paragraphs, career } = content.why
  return (
    <section id="why" aria-labelledby="why-heading" className="page py-(--section)">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <h2 id="why-heading" className="heading">{heading}</h2>
        <div className="space-y-5 text-lead leading-snug">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[36em] text-pretty">{paragraph}</p>
          ))}
        </div>
      </div>
      <div className="mt-12 md:mt-20">
        <CareerLine />
        <ol role="list" className="mt-4 grid gap-x-10 gap-y-4 md:grid-cols-3">
          {career.map(({ dates, text }, index) => (
            <li key={dates} className="grid grid-cols-[auto_1fr] gap-x-3 leading-snug">
              <span className="career-key mt-1 size-3.5" data-part={index} aria-hidden="true" />
              <p>
                <span className="block font-bold">{dates}</span>
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

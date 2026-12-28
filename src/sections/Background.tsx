import { build } from '../build'
import { ButtonLink } from '../components/ButtonLink'
import { Disclosure } from '../components/Disclosure'
import { content } from '../content'
import { monthsBetween } from '../lib/months'

const BAR_HEIGHT = 36
const BAR_GAP = 2

/** The whole career on one line, each part as long as it lasted. */
function CareerBar() {
  const lengths = content.background.roles.map(({ from, to }) => monthsBetween(from, to ?? build.date))
  const starts = lengths.map((_, index) => lengths.slice(0, index).reduce((sum, length) => sum + length, 0))
  const total = lengths.reduce((sum, length) => sum + length, 0)
  return (
    <svg
      viewBox={`0 0 ${total} ${BAR_HEIGHT}`}
      preserveAspectRatio="none"
      className="career-bar h-9 w-full"
      data-reveal=""
      aria-hidden="true"
    >
      {lengths.map((length, index) => (
        <rect key={starts[index]} x={starts[index]} width={length - (index < lengths.length - 1 ? BAR_GAP / 2 : 0)} height={BAR_HEIGHT} data-part={index} />
      ))}
    </svg>
  )
}

export function Background() {
  const { heading, barLabels, roles, certificationsLabel, topCertifications, more, otherCertifications, education } =
    content.background
  return (
    <section id="background" aria-labelledby="background-heading" className="border-t border-line">
      <div className="page py-(--section)">
        <h2 id="background-heading" className="heading max-w-[22ch]">{heading}</h2>

        <div className="mt-9 md:mt-12" aria-hidden="true">
          <div className="mb-2 flex justify-between gap-6 font-mono text-xs text-muted">
            <span>{barLabels.start}</span>
            <span className="text-right">{barLabels.end}</span>
          </div>
          <CareerBar />
        </div>
        <ol className="mt-7 grid gap-x-12 gap-y-7 md:grid-cols-3">
          {roles.map(({ dates, role, place, text }, index) => (
            <li key={role}>
              <p className="flex items-center gap-2.5 font-mono text-sm text-muted">
                <span className="career-key size-2.5 rounded-[2px]" data-part={index} aria-hidden="true" />
                {dates}
              </p>
              <h3 className="mt-1.5 leading-snug font-semibold">{role}</h3>
              <p className="text-muted">{place}</p>
              <p className="mt-2 leading-snug text-pretty">{text}</p>
            </li>
          ))}
        </ol>

        <h3 className="label mt-14 text-muted md:mt-18">{certificationsLabel}</h3>
        <ul className="mt-3 grid gap-x-12 gap-y-2 text-lg leading-snug font-medium md:grid-cols-3 md:text-xl">
          {topCertifications.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="mt-7 border-b border-line">
          <Disclosure label={more}>
            <ul className="grid gap-x-12 gap-y-2 text-muted md:grid-cols-2 lg:grid-cols-3">
              {otherCertifications.map((name) => (
                <li key={name}>{name}</li>
              ))}
              {education.map(({ award, place, year }) =>
                award.status === 'ready' ? (
                  <li key={place}>
                    {award.value}, {place}, {year}
                  </li>
                ) : (
                  import.meta.env.DEV && (
                    <li key={place}>
                      <ButtonLink target={award}>TODO: {award.need}</ButtonLink>
                    </li>
                  )
                ),
              )}
            </ul>
          </Disclosure>
        </div>
      </div>
    </section>
  )
}

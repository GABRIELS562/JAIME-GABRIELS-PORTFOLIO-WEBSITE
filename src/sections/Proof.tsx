import { CountUp } from '../components/CountUp'
import { content } from '../content'

export function Proof() {
  const { heading, facts } = content.proof
  return (
    <section id="proof" aria-labelledby="proof-heading" className="border-y border-line bg-surface">
      <div className="page py-12 md:py-16">
        <h2 id="proof-heading" className="label text-muted">
          {heading}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-5">
          {facts.map(({ value, label }) => (
            <li key={label} className="border-t border-line-strong pt-4 max-lg:last:col-span-2">
              <span className="block font-mono text-numeral leading-none font-medium tracking-tight tabular-nums">
                <CountUp value={value} />
              </span>{' '}
              <span className="mt-3 block max-w-[22ch] leading-snug text-muted">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

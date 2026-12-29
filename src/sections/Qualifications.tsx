import { Logo, type LogoName } from '../components/Logo'
import { content } from '../content'

type Item = { readonly logo?: LogoName; readonly name: string; readonly detail?: string }

function List({ id, heading, items, columns }: { id: string; heading: string; items: readonly Item[]; columns?: string }) {
  return (
    <div>
      <h3 id={id} className="text-title font-extrabold">{heading}</h3>
      <ul aria-labelledby={id} className={`mt-4 gap-x-12 ${columns ?? ''}`}>
        {items.map(({ logo, name, detail }) => (
          <li key={name} className="flex break-inside-avoid gap-x-3 border-t border-line py-3 leading-snug">
            {logo && <Logo name={logo} />}
            <span>
              {name}
              {detail && <span className="block text-[0.9375rem] text-muted">{detail}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Qualifications() {
  const { heading, certifications, education } = content.qualifications
  return (
    <section id="qualifications" aria-labelledby="qualifications-heading" className="page py-(--section)">
      <h2 id="qualifications-heading" className="heading max-w-[18ch]">{heading}</h2>
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[2fr_1fr]">
        <List id="certifications-list" {...certifications} columns="sm:columns-2" />
        <List id="education-list" {...education} />
      </div>
    </section>
  )
}

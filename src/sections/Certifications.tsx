import { Section } from '../components/Section'
import { content } from '../content'

export function Certifications() {
  const { credentials, certifications } = content
  return (
    <Section id="certifications" label={credentials.label} heading={credentials.heading}>
      <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.held.map((name) => (
          <li key={name} className="flex min-h-14 items-center border-t border-line py-3 leading-snug font-medium">
            {name}
          </li>
        ))}
        <li className="flex min-h-14 flex-col justify-center border-t border-dashed border-line-strong py-3 leading-snug text-muted">
          {certifications.inProgress.name}
          <span className="font-mono text-xs">
            {credentials.inProgress}, {certifications.inProgress.due}
          </span>
        </li>
      </ul>
      <h3 className="label mt-14 text-muted">{credentials.educationLabel}</h3>
      <ul className="mt-4 grid gap-x-12 gap-y-5 md:grid-cols-3">
        {credentials.education.map(({ award, place, year }) => (
          <li key={award} className="border-t border-line pt-3 leading-snug">
            <p className="font-medium">{award}</p>
            <p className="mt-1 text-muted">
              {place}, {year}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

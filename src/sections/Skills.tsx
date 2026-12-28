import { Section } from '../components/Section'
import { content } from '../content'

export function Skills() {
  const { label, heading, groups } = content.skills
  return (
    <div className="border-t border-line">
      <Section id="skills" label={label} heading={heading}>
        <dl className="border-b border-line">
          {groups.map(({ name, items }) => (
            <div key={name} className="grid gap-x-12 border-t border-line py-4 lg:grid-cols-3">
              <dt className="text-muted">{name}</dt>
              <dd className="text-lg leading-snug lg:col-span-2">{items}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  )
}

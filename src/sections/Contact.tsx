import { ButtonLink } from '../components/ButtonLink'
import { content } from '../content'

export function Contact() {
  const { contact, person } = content
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line bg-surface">
      <div className="page py-(--section)">
        <p className="label text-muted">{contact.label}</p>
        <h2 id="contact-heading" className="mt-4 max-w-[24ch] text-heading leading-[1.12] font-[620] tracking-[-0.025em] text-balance">
          {contact.heading}
        </h2>
        <p className="mt-8">
          <a
            href={`mailto:${person.email}`}
            className="text-email font-medium tracking-tight text-accent-text underline decoration-1 underline-offset-[0.22em] transition-colors duration-150 hover:text-text"
          >
            {person.email}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink target={person.linkedin}>{contact.links.linkedin}</ButtonLink>
          <ButtonLink target={person.github}>{contact.links.github}</ButtonLink>
          <ButtonLink target={person.cv} download>
            {contact.links.cv}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

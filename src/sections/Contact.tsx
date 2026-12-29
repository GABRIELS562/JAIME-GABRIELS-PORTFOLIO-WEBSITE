import { ButtonLink } from '../components/ButtonLink'
import { content } from '../content'

export function Contact() {
  const { actions, contact, person } = content
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-ink bg-band text-on-band">
      <div className="page py-16 md:py-20">
        <h2 id="contact-heading" className="heading max-w-[20ch]">{contact.heading}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${person.email}`} variant="inverse">{actions.email}</ButtonLink>
          <ButtonLink href={person.cvRequest} variant="inverse">{actions.cv}</ButtonLink>
          <ButtonLink href={person.linkedin} variant="inverse">{actions.linkedin}</ButtonLink>
          <ButtonLink href={person.github} variant="inverse">{actions.github}</ButtonLink>
        </div>
        {/* An email link does nothing without an email app, so the address stays readable. */}
        <p className="mt-6 text-[0.9375rem]">{person.email}</p>
      </div>
    </section>
  )
}

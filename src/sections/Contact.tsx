import { ButtonLink } from '../components/ButtonLink'
import { content } from '../content'

export function Contact() {
  const { actions, contact, person } = content
  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-ink bg-text text-bg">
      <div className="page py-16 md:py-24">
        <h2 id="contact-heading" className="heading max-w-[20ch]">{contact.heading}</h2>
        <p className="mt-4 text-story leading-snug">{contact.text}</p>
        <p className="mt-8 text-lead font-bold">
          <a href={`mailto:${person.email}`} className="underline decoration-2 underline-offset-[0.2em] hover:decoration-4">
            {person.email}
          </a>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink target={person.cv} variant="inverse" download>{actions.cv}</ButtonLink>
          <ButtonLink target={person.linkedin} variant="inverse">{actions.linkedin}</ButtonLink>
          <ButtonLink target={person.github} variant="inverse">{actions.github}</ButtonLink>
        </div>
      </div>
    </section>
  )
}

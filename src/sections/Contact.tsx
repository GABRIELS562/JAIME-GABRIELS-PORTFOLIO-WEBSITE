import { Actions } from '../components/Actions'
import { content } from '../content'

export function Contact() {
  const { contact, person } = content
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line bg-surface">
      <div className="page grid items-end gap-x-12 gap-y-8 py-14 md:py-20 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 id="contact-heading" className="text-story text-muted">{contact.heading}</h2>
          <p className="mt-2">
            <a
              href={`mailto:${person.email}`}
              className="text-email font-medium tracking-tight text-accent-text underline decoration-1 underline-offset-[0.22em] transition-colors duration-150 hover:text-text"
            >
              {person.email}
            </a>
          </p>
        </div>
        <div className="lg:justify-self-end">
          <Actions hasEmail={false} />
        </div>
      </div>
    </section>
  )
}

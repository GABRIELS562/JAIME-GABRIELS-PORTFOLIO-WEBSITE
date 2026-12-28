import { content } from '../content'
import { ButtonLink } from './ButtonLink'

/** The ways to take the next step. */
export function Actions() {
  const { actions, person } = content
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink href={person.cvRequest} variant="primary">{actions.cv}</ButtonLink>
      <ButtonLink href={person.linkedin}>{actions.linkedin}</ButtonLink>
      <ButtonLink href={person.github}>{actions.github}</ButtonLink>
    </div>
  )
}

import { content } from '../content'
import { ButtonLink } from './ButtonLink'

/** The ways to take the next step. The CV leads as soon as it exists; until then, email does. */
export function Actions({ hasEmail }: { hasEmail: boolean }) {
  const { actions, person } = content
  const isCvReady = (person.cv.status as string) === 'ready'
  return (
    <div className="flex flex-wrap gap-3">
      <ButtonLink target={person.cv} variant="primary" download>
        {actions.cv}
      </ButtonLink>
      {hasEmail && (
        <ButtonLink target={{ status: 'ready', value: `mailto:${person.email}` }} variant={isCvReady ? 'secondary' : 'primary'}>
          {actions.email}
        </ButtonLink>
      )}
      <ButtonLink target={person.linkedin}>{actions.linkedin}</ButtonLink>
      <ButtonLink target={person.github}>{actions.github}</ButtonLink>
    </div>
  )
}

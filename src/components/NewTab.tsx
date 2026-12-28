import { content } from '../content'

/** Another site opens beside this one, and cannot reach back into it. */
export const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const

/** Tells screen reader users what the link will do. */
export function NewTabNote() {
  return <span className="sr-only"> {content.nav.newTab}</span>
}

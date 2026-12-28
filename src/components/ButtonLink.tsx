import type { ReactNode } from 'react'
import { NEW_TAB, NewTabNote } from './NewTab'
import { BUTTON_BASE, BUTTON_VARIANTS, type ButtonVariant } from './buttonStyles'

type ButtonLinkProps = {
  href: string
  variant?: ButtonVariant
  children: ReactNode
}

/** A link styled as a button. */
export function ButtonLink({ href, variant = 'secondary', children }: ButtonLinkProps) {
  const isExternal = href.startsWith('https://')
  return (
    <a href={href} {...(isExternal && NEW_TAB)} className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}`}>
      {children}
      {isExternal && <NewTabNote />}
    </a>
  )
}

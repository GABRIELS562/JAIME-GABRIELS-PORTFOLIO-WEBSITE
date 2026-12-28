import type { ReactNode } from 'react'
import type { MaybeSupplied } from '../content'
import { BUTTON_BASE, BUTTON_VARIANTS, type ButtonVariant } from './buttonStyles'

type ButtonLinkProps = {
  target: MaybeSupplied
  variant?: ButtonVariant
  download?: boolean
  children: ReactNode
}

/** A link styled as a button. Missing targets show a marker in dev and nothing in production. */
export function ButtonLink({ target, variant = 'secondary', download = false, children }: ButtonLinkProps) {
  if (target.status === 'todo') {
    if (!import.meta.env.DEV) return null
    return (
      <span className={`${BUTTON_BASE} border-dashed border-line-strong px-5 font-medium text-muted`} title={`TODO: ${target.need}`}>
        {children}
      </span>
    )
  }
  return (
    <a href={target.value} download={download} className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}`}>
      {children}
    </a>
  )
}

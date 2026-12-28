import type { ReactNode } from 'react'
import type { MaybeSupplied } from '../content'

type Variant = 'primary' | 'secondary'

const BASE = 'inline-flex min-h-11 items-center justify-center rounded-ui border px-5 text-base font-medium whitespace-nowrap transition-colors duration-150'

const VARIANTS: Record<Variant, string> = {
  primary: 'border-transparent bg-accent-text text-on-accent hover:bg-text hover:text-bg',
  secondary: 'border-line-strong text-text hover:border-text',
}

type ButtonLinkProps = {
  target: MaybeSupplied
  variant?: Variant
  download?: boolean
  children: ReactNode
}

/** A link styled as a button. Missing targets show a marker in dev and nothing in production. */
export function ButtonLink({ target, variant = 'secondary', download = false, children }: ButtonLinkProps) {
  if (target.status === 'todo') {
    if (!import.meta.env.DEV) return null
    return (
      <span className={`${BASE} border-dashed border-line-strong text-muted`} title={`TODO: ${target.need}`}>
        {children}
      </span>
    )
  }
  return (
    <a href={target.value} download={download} className={`${BASE} ${VARIANTS[variant]}`}>
      {children}
    </a>
  )
}

import type { ReactNode } from 'react'
import { BUTTON_BASE, BUTTON_VARIANTS, type ButtonVariant } from './buttonStyles'

type ButtonProps = {
  variant: ButtonVariant
  onClick: () => void
  children: ReactNode
}

/**
 * Ignores the second half of a double click: one button can appear where
 * another just was, and that click must not count as a decision.
 */
export function Button({ variant, onClick, children }: ButtonProps) {
  return (
    <button
      type="button"
      onClick={({ detail }) => {
        if (detail <= 1) onClick()
      }}
      className={`cursor-pointer ${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}`}
    >
      {children}
    </button>
  )
}

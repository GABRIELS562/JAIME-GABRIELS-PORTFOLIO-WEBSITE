export type ButtonVariant = 'primary' | 'secondary' | 'signal' | 'quiet' | 'inverse'

export const BUTTON_BASE =
  'inline-flex min-h-11 items-center justify-center border-2 font-bold whitespace-nowrap'

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  /** Stays filled on hover: the next step often appears under the pointer. */
  primary: 'border-text bg-text px-4 text-bg hover:underline hover:decoration-2 hover:underline-offset-4',
  secondary: 'border-current px-4 hover:bg-text hover:text-bg',
  /** On the ink-coloured contact band. */
  inverse: 'border-current px-4 hover:bg-on-band hover:text-band',
  /** Only for the approval gate. */
  signal: 'border-signal bg-signal px-4 text-on-signal hover:underline hover:decoration-2 hover:underline-offset-4',
  quiet: 'border-transparent px-1 text-accent-text underline decoration-2 underline-offset-4 hover:decoration-4',
}

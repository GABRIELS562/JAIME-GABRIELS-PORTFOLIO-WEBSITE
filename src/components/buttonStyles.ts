export type ButtonVariant = 'primary' | 'secondary' | 'signal' | 'quiet'

export const BUTTON_BASE =
  'inline-flex min-h-11 items-center justify-center rounded-ui border whitespace-nowrap transition-colors duration-150'

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-accent-text px-5 font-medium text-on-accent hover:bg-text hover:text-bg',
  secondary: 'border-line-strong px-5 font-medium hover:border-text',
  /** Only for the approval gate. */
  signal: 'border-transparent bg-signal-text px-5 font-medium text-on-accent hover:bg-text hover:text-bg',
  quiet: 'border-transparent px-1 text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-text',
}

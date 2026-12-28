import { render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { ButtonLink } from './ButtonLink'

afterEach(() => vi.unstubAllEnvs())

const missing = { status: 'todo', need: 'CV PDF' } as const

test('a missing target is a marker, not a link, in dev', () => {
  vi.stubEnv('DEV', true)
  render(<ButtonLink target={missing}>Download CV</ButtonLink>)
  expect(screen.getByText('Download CV').title).toBe('TODO: CV PDF')
  expect(screen.queryByRole('link')).toBeNull()
})

test('a missing target renders nothing in production', () => {
  vi.stubEnv('DEV', false)
  const { container } = render(<ButtonLink target={missing}>Download CV</ButtonLink>)
  expect(container.innerHTML).toBe('')
})

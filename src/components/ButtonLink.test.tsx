import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { content } from '../content'
import { ButtonLink } from './ButtonLink'

test('another site opens in a new tab and says so', () => {
  render(<ButtonLink href="https://example.com">GitHub</ButtonLink>)
  const link = screen.getByRole('link', { name: /^GitHub\s*\(opens in a new tab\)$/ })
  expect(link.getAttribute('target')).toBe('_blank')
  expect(link.getAttribute('rel')).toBe('noopener noreferrer')
})

test('asking for the CV opens an email with its subject filled in', () => {
  render(<ButtonLink href={content.person.cvRequest}>Request CV</ButtonLink>)
  const link = screen.getByRole<HTMLAnchorElement>('link', { name: 'Request CV' })
  const url = new URL(link.href)
  expect(url.pathname).toBe(content.person.email)
  expect(url.searchParams.get('subject')).toBe('CV request: Jaime Gabriels')
  expect(link.getAttribute('target')).toBeNull()
})

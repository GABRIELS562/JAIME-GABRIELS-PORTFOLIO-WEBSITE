import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Qualifications } from './Qualifications'

test('every certification has a logo that screen readers skip', () => {
  render(<Qualifications />)

  const items = within(screen.getByRole('list', { name: 'Certifications' })).getAllByRole('listitem')

  expect(items).toHaveLength(9)
  for (const item of items) expect(item.querySelectorAll('svg[aria-hidden=true]')).toHaveLength(1)
})

test('education has no logos', () => {
  render(<Qualifications />)

  expect(screen.getByRole('list', { name: 'Education' }).querySelector('svg')).toBeNull()
})

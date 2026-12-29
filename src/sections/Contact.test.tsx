import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { content } from '../content'
import { Contact } from './Contact'

const { actions, person } = content

test('opens a new email that is already addressed', () => {
  render(<Contact />)
  expect(screen.getByRole('link', { name: actions.email }).getAttribute('href')).toBe(`mailto:${person.email}`)
})

test('still shows the address to visitors without an email app', () => {
  render(<Contact />)
  expect(screen.getByText(person.email).closest('a')).toBeNull()
})

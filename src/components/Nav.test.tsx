import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test } from 'vitest'
import { Nav } from './Nav'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.dataset.theme = 'dark'
})

test('the menu opens, and Escape closes it and returns focus to its button', async () => {
  const user = userEvent.setup()
  render(<Nav />)

  await user.click(screen.getByRole('button', { name: 'Menu' }))
  const close = screen.getByRole('button', { name: 'Close' })
  expect(close.getAttribute('aria-expanded')).toBe('true')

  await user.tab()
  await user.keyboard('{Escape}')
  const menu = screen.getByRole('button', { name: 'Menu' })
  expect(menu.getAttribute('aria-expanded')).toBe('false')
  expect(document.activeElement).toBe(menu)
})

test('the theme toggle switches the theme, remembers it and renames itself', async () => {
  const user = userEvent.setup()
  render(<Nav />)

  await user.click(screen.getByRole('button', { name: 'Switch to light theme' }))

  expect(document.documentElement.dataset.theme).toBe('light')
  expect(localStorage.getItem('theme')).toBe('light')
  expect(await screen.findByRole('button', { name: 'Switch to dark theme' })).toBeTruthy()
})

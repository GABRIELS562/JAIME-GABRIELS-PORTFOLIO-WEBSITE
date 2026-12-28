import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { Button } from './Button'

test('the second half of a double click is ignored', () => {
  const onClick = vi.fn()
  render(<Button variant="primary" onClick={onClick}>Approve</Button>)
  const button = screen.getByRole('button', { name: 'Approve' })

  fireEvent.click(button, { detail: 2 })
  expect(onClick).not.toHaveBeenCalled()

  fireEvent.click(button, { detail: 1 })
  expect(onClick).toHaveBeenCalledOnce()
})

test('a press from the keyboard counts', () => {
  const onClick = vi.fn()
  render(<Button variant="primary" onClick={onClick}>Approve</Button>)
  fireEvent.click(screen.getByRole('button', { name: 'Approve' }), { detail: 0 })
  expect(onClick).toHaveBeenCalledOnce()
})

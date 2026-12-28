import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import type { State } from './machine'
import { Trace } from './Trace'

const time = '2026-01-01T00:00:00.000Z'
const run = (state: Pick<State, 'phase' | 'position' | 'entries'>) =>
  render(<Trace state={{ ...state, hasWaitedLong: false }} records={[]} checks={null} isTampered={false} />)

test('a finished stage shows its result before its hash is ready', () => {
  run({ phase: 'released', position: 6, entries: [{ stage: 'monitor', result: 'passed', time }] })

  expect(screen.getAllByRole('listitem').at(-1)?.textContent).toContain('passed')
})

test('a rejected release leaves the gate down and the line in front of it', () => {
  const { container } = run({ phase: 'stopped', position: 4, entries: [{ stage: 'gate', result: 'rejected by visitor', time }] })

  expect(container.querySelector('.gate')?.hasAttribute('data-open')).toBe(false)
  expect(container.querySelectorAll('li:nth-child(n + 6) .reached')).toHaveLength(0)
})

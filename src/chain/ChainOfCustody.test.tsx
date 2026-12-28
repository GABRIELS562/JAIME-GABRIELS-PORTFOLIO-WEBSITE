import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { ChainOfCustody } from './ChainOfCustody'

/** Stands in for scrolling: tells the component whether it is on screen. */
let setOnScreen: (isIntersecting: boolean) => void = () => undefined

function stubObserver(isOnScreenAtStart: boolean) {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
        setOnScreen = (isIntersecting) => notify([{ isIntersecting }])
      }
      observe() {
        setOnScreen(isOnScreenAtStart)
      }
      disconnect() {}
    },
  )
}

beforeEach(() => {
  stubObserver(true)
  // Reduced motion, so stages complete at once.
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
})
afterEach(() => vi.restoreAllMocks())

const A_WHILE_MS = 100
const wait = () => act(() => new Promise((resolve) => setTimeout(resolve, A_WHILE_MS)))

/** The run is over and every record has its hash. */
const runIsRecorded = async () => {
  await screen.findByRole('button', { name: 'Run again' })
  await screen.findByRole('button', { name: 'Verify chain' })
}

/** Rows that have been written, not the ones still waiting. */
const rows = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .filter((row) => !row.hasAttribute('data-pending'))

test('approving releases and records who approved', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)

  await user.click(await screen.findByRole('button', { name: 'Approve release' }))

  await runIsRecorded()
  expect(rows()).toHaveLength(7)
  expect(rows()[4]?.textContent).toContain('approved by visitor')
  expect(screen.queryByRole('button', { name: 'Approve release' })).toBeNull()
})

test('rejecting stops the release and never deploys', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)

  await user.click(await screen.findByRole('button', { name: 'Reject' }))

  await runIsRecorded()
  expect(rows().at(-1)?.textContent).toContain('production unchanged')
  expect(within(screen.getByRole('table')).queryByText('Deploy')).toBeNull()
})

test('verification passes, then fails from the tampered record onward', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Approve release' }))
  await runIsRecorded()

  await user.click(screen.getByRole('button', { name: 'Verify chain' }))
  expect(await screen.findAllByText('valid')).toHaveLength(7)

  await user.click(screen.getByRole('button', { name: 'Tamper with a record' }))
  await screen.findByText('skipped')
  await user.click(screen.getByRole('button', { name: 'Verify chain' }))
  expect(await screen.findAllByText('broken')).toHaveLength(4)
  expect(screen.getAllByText('valid')).toHaveLength(3)
  expect(screen.getByText('The chain is broken from record 4.')).toBeTruthy()
})

test('focus moves to the outcome when the decision buttons go away', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Reject' }))
  expect(document.activeElement?.textContent).toMatch(/^(Rejected|Stopped)\./)
})

test('focus moves to the explanation when the tamper button goes away', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Reject' }))
  await user.click(await screen.findByRole('button', { name: 'Tamper with a record' }))
  expect(document.activeElement?.textContent).toMatch(/^The Scan record was changed/)
})

test('nothing runs while off screen, and the run starts on scrolling to it', async () => {
  stubObserver(false)
  render(<ChainOfCustody />)
  await wait()
  expect(rows()).toHaveLength(0)

  act(() => setOnScreen(true))
  expect(await screen.findByRole('button', { name: 'Approve release' })).toBeTruthy()
})

test('nothing runs in a hidden tab, and the run starts when it comes to the front', async () => {
  const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
  render(<ChainOfCustody />)
  await wait()
  expect(rows()).toHaveLength(0)

  hidden.mockReturnValue(false)
  act(() => void document.dispatchEvent(new Event('visibilitychange')))
  expect(await screen.findByRole('button', { name: 'Approve release' })).toBeTruthy()
})

test('the record cannot be tampered with before a decision', async () => {
  render(<ChainOfCustody />)
  await screen.findByRole('button', { name: 'Approve release' })
  expect(screen.queryByRole('button', { name: 'Tamper with a record' })).toBeNull()
})

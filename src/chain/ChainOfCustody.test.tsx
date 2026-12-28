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
  await screen.findByText(/^(Released|Stopped)/)
  await wait()
}

const rows = () =>
  within(screen.getByRole('table', { hidden: true }))
    .getAllByRole('row', { hidden: true })
    .slice(1)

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
  expect(within(screen.getByRole('table', { hidden: true })).queryByText('Deploy')).toBeNull()
})

test('after a release, one step leads to the next: falsify, check, caught, again', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Approve release' }))

  await user.click(await screen.findByRole('button', { name: 'Change a record' }))
  await screen.findAllByText('skipped')
  await user.click(await screen.findByRole('button', { name: 'Check records' }))

  expect(await screen.findAllByText('no match')).toHaveLength(4)
  expect(screen.getAllByText('match')).toHaveLength(3)
  expect(await screen.findByText('Caught. Nothing matches from Scan onwards.')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Check records' })).toBeNull()

  await user.click(await screen.findByRole('button', { name: 'Run again' }))
  expect(await screen.findByRole('button', { name: 'Approve release' })).toBeTruthy()
  expect(screen.queryByText('no match')).toBeNull()
})

test('focus moves to the outcome when the decision buttons go away', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Reject' }))
  expect(document.activeElement?.textContent).toMatch(/^(Rejected|Stopped)\./)
})

test('focus follows the story through falsifying and checking', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await user.click(await screen.findByRole('button', { name: 'Approve release' }))
  await user.click(await screen.findByRole('button', { name: 'Change a record' }))
  expect(document.activeElement?.textContent).toMatch(/^The Scan record now says/)
  await user.click(await screen.findByRole('button', { name: 'Check records' }))
  await screen.findByText(/^Caught/)
  expect(document.activeElement?.textContent).toMatch(/^Caught/)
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

test('a record can be changed only after a release', async () => {
  const user = userEvent.setup()
  render(<ChainOfCustody />)
  await screen.findByRole('button', { name: 'Approve release' })
  expect(screen.queryByRole('button', { name: 'Change a record' })).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Reject' }))
  await runIsRecorded()
  expect(screen.queryByRole('button', { name: 'Change a record' })).toBeNull()
})

test('phones name the approval stage, and the changed one once it is changed', async () => {
  const user = userEvent.setup()
  const { container } = render(<ChainOfCustody />)
  const phoneNames = () => [...container.querySelectorAll('.stage-name[aria-hidden]')].map((name) => name.textContent).filter(Boolean)
  await user.click(await screen.findByRole('button', { name: 'Approve release' }))
  await screen.findByRole('button', { name: 'Change a record' })
  expect(phoneNames()).toEqual(['Approval'])

  await user.click(await screen.findByRole('button', { name: 'Change a record' }))
  expect(phoneNames()).toEqual(['Scan', 'Approval'])
})

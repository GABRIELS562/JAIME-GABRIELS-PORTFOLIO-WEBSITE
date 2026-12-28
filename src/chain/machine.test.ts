import { describe, expect, test } from 'vitest'
import { initialState, stageStatus, STAGES, transition, type Event, type State } from './machine'

const time = '2026-01-01T10:00:00.000Z'
const step: Event = { type: 'stepCompleted', time }
const approve: Event = { type: 'approve', time }
const reject: Event = { type: 'reject', time }

const run = (events: readonly Event[], from: State = initialState): State => events.reduce(transition, from)
const atGate = run([{ type: 'start' }, step, step, step, step])

describe('the approval gate', () => {
  test('the run stops at the gate after four stages', () => {
    expect(atGate.phase).toBe('awaiting')
    expect(atGate.entries.map(({ stage }) => stage)).toEqual(['commit', 'build', 'test', 'scan'])
  })

  test('no sequence of events without an approval ever reaches Deploy', () => {
    const others: readonly Event[] = [{ type: 'start' }, step, reject, { type: 'waitedLong' }, { type: 'reset' }]
    const key = (state: State) => JSON.stringify(state)
    const seen = new Map([[key(initialState), initialState]])
    const queue = [initialState]
    for (let state = queue.pop(); state; state = queue.pop()) {
      for (const event of others) {
        const next = transition(state, event)
        if (seen.has(key(next))) continue
        seen.set(key(next), next)
        queue.push(next)
      }
    }
    // The search is exhaustive: it ends only when no new state can be found.
    expect([...seen.values()].some(({ phase }) => phase === 'rolledBack')).toBe(true)
    for (const state of seen.values()) {
      expect(stageStatus(state, 'deploy')).toBe('waiting')
      expect(state.phase).not.toBe('releasing')
      expect(state.phase).not.toBe('released')
    }
  })

  test('approval is recorded before Deploy and Monitor complete', () => {
    const released = run([approve, step, step], atGate)
    expect(released.phase).toBe('released')
    expect(released.entries.map(({ stage }) => stage)).toEqual([...STAGES])
    expect(released.entries[4]?.result).toBe('approved by visitor')
  })

  test.each<Event>([approve, reject])('$type does nothing before the gate', (event) => {
    const running = run([{ type: 'start' }, step])
    expect(transition(running, event)).toBe(running)
  })
})

test('a rejection always ends in a recorded rollback, whatever comes next', () => {
  const rejected = transition(atGate, reject)
  for (const interruption of [approve, reject, { type: 'start' }, { type: 'waitedLong' }] as const) {
    const ended = run([interruption, step], rejected)
    expect(ended.phase).toBe('rolledBack')
    expect(ended.entries.at(-1)?.stage).toBe('rollback')
  }
})

test('a finished run ignores everything except reset', () => {
  const released = run([approve, step, step], atGate)
  for (const event of [step, approve, reject, { type: 'start' }] as const) expect(transition(released, event)).toBe(released)
})

test('reset returns to the initial state from anywhere', () => {
  for (const state of [atGate, transition(atGate, approve), transition(atGate, reject)]) {
    expect(transition(state, { type: 'reset' })).toEqual(initialState)
  }
})

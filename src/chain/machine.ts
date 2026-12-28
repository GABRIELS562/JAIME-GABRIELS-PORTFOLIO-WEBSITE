/**
 * The release as a pure state machine: no timers, no DOM, no hashing.
 * Times arrive on events, so the same events always give the same state.
 */
export const STAGES = ['commit', 'build', 'test', 'scan', 'gate', 'deploy', 'monitor'] as const
export type Stage = (typeof STAGES)[number]
export type RecordedStage = Stage | 'rollback'

export type Phase = 'idle' | 'running' | 'awaiting' | 'releasing' | 'released' | 'rollingBack' | 'rolledBack'
export type StageStatus = 'waiting' | 'running' | 'awaiting' | 'done' | 'rejected'
export type Result = 'recorded' | 'passed' | 'approved by visitor' | 'rejected by visitor' | 'completed' | 'last good release restored'

export type Entry = { readonly stage: RecordedStage; readonly result: Result; readonly time: string }

export type State = {
  readonly phase: Phase
  /** Index in STAGES of the stage that is running, waiting for a decision, or last reached. */
  readonly position: number
  readonly entries: readonly Entry[]
  readonly hasWaitedLong: boolean
}

export type Event =
  | { readonly type: 'start' }
  | { readonly type: 'stepCompleted'; readonly time: string }
  | { readonly type: 'approve'; readonly time: string }
  | { readonly type: 'reject'; readonly time: string }
  | { readonly type: 'waitedLong' }
  | { readonly type: 'reset' }

const GATE = STAGES.indexOf('gate')
const LAST = STAGES.length - 1

const RESULTS: Record<Exclude<Stage, 'gate'>, Result> = {
  commit: 'recorded',
  build: 'passed',
  test: 'passed',
  scan: 'passed',
  deploy: 'completed',
  monitor: 'passed',
}

export const initialState: State = { phase: 'idle', position: 0, entries: [], hasWaitedLong: false }

const record = (state: State, stage: RecordedStage, result: Result, time: string): readonly Entry[] => [
  ...state.entries,
  { stage, result, time },
]

function completeStep(state: State, time: string): State {
  if (state.phase === 'rollingBack') {
    return {
      ...state,
      phase: 'rolledBack',
      position: 0,
      entries: record(state, 'rollback', 'last good release restored', time),
    }
  }
  if (state.phase !== 'running' && state.phase !== 'releasing') return state

  const stage = STAGES[state.position]
  if (!stage || stage === 'gate') return state
  const entries = record(state, stage, RESULTS[stage], time)
  if (state.position === LAST) return { ...state, phase: 'released', entries }

  const position = state.position + 1
  return { ...state, phase: position === GATE ? 'awaiting' : state.phase, position, entries }
}

export function transition(state: State, event: Event): State {
  switch (event.type) {
    case 'start':
      return state.phase === 'idle' ? { ...state, phase: 'running' } : state
    case 'stepCompleted':
      return completeStep(state, event.time)
    case 'approve':
      if (state.phase !== 'awaiting') return state
      return {
        ...state,
        phase: 'releasing',
        position: GATE + 1,
        entries: record(state, 'gate', 'approved by visitor', event.time),
      }
    case 'reject':
      if (state.phase !== 'awaiting') return state
      return { ...state, phase: 'rollingBack', entries: record(state, 'gate', 'rejected by visitor', event.time) }
    case 'waitedLong':
      return state.phase === 'awaiting' ? { ...state, hasWaitedLong: true } : state
    case 'reset':
      return initialState
  }
}

export function stageStatus({ phase, position, entries }: State, stage: Stage): StageStatus {
  const entry = entries.find((candidate) => candidate.stage === stage)
  if (entry) return entry.result === 'rejected by visitor' ? 'rejected' : 'done'
  if (phase === 'awaiting' && stage === 'gate') return 'awaiting'
  const isActive = phase === 'running' || phase === 'releasing'
  return isActive && STAGES[position] === stage ? 'running' : 'waiting'
}

/** Phases in which nothing more happens until the visitor acts. */
export const isSettled = (phase: Phase): boolean =>
  phase === 'awaiting' || phase === 'released' || phase === 'rolledBack'

import { useCallback, useEffect, useReducer, useState, type RefObject } from 'react'
import { seal, tamper, verify, type SealedEntry } from './hash'
import { initialState, isSettled, transition } from './machine'

const STEP_MS = 1500 // four stages, so about six seconds to the gate
const LONG_WAIT_MS = 10_000
const VISIBLE_RATIO = 0.25

/** The record the "tamper" control changes, and what it is changed to. */
const TAMPERED = { index: 3, result: 'skipped' } as const

const now = (): string => new Date().toISOString()

/** True while the element is on screen and the tab is in front. */
function useIsWatched(ref: RefObject<Element | null>): boolean {
  const [isWatched, setIsWatched] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    let isOnScreen = false
    const update = () => setIsWatched(isOnScreen && !document.hidden)
    const observer = new IntersectionObserver(
      (entries) => {
        isOnScreen = entries.at(-1)?.isIntersecting ?? false
        update()
      },
      { threshold: VISIBLE_RATIO },
    )
    observer.observe(ref.current)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [ref])
  return isWatched
}

/** Schedules the machine's events and keeps its entries sealed into a chain. */
export function useRelease(ref: RefObject<Element | null>) {
  const [state, dispatch] = useReducer(transition, initialState)
  const [records, setRecords] = useState<readonly SealedEntry[]>([])
  const [isTampered, setIsTampered] = useState(false)
  const [checks, setChecks] = useState<readonly boolean[] | null>(null)
  const isWatched = useIsWatched(ref)
  const { phase, entries } = state

  useEffect(() => {
    if (!isWatched || phase === 'released' || phase === 'rolledBack') return
    if (phase === 'awaiting') {
      const timer = setTimeout(() => dispatch({ type: 'waitedLong' }), LONG_WAIT_MS)
      return () => clearTimeout(timer)
    }
    const isInstant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const delay = isInstant || phase === 'idle' ? 0 : STEP_MS
    const timer = setTimeout(
      () => dispatch(phase === 'idle' ? { type: 'start' } : { type: 'stepCompleted', time: now() }),
      delay,
    )
    return () => clearTimeout(timer)
  }, [isWatched, phase, entries.length])

  useEffect(() => {
    let isCurrent = true
    void seal(entries).then((sealed) => {
      if (!isCurrent) return
      setRecords(isTampered ? tamper(sealed, TAMPERED.index, TAMPERED.result) : sealed)
      setChecks(null)
    })
    return () => {
      isCurrent = false
    }
  }, [entries, isTampered])

  return {
    state,
    records,
    checks,
    isTampered,
    canInspect: isSettled(phase) && records.length === entries.length,
    approve: useCallback(() => dispatch({ type: 'approve', time: now() }), []),
    reject: useCallback(() => dispatch({ type: 'reject', time: now() }), []),
    runAgain: useCallback(() => {
      setIsTampered(false)
      dispatch({ type: 'reset' })
    }, []),
    tamperWithRecord: useCallback(() => setIsTampered(true), []),
    verifyChain: async () => setChecks(await verify(records)),
  }
}

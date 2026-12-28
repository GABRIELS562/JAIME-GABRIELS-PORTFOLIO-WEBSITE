import { useRef, useState } from 'react'
import { Button } from '../components/Button'
import { content } from '../content'
import './chain.css'
import type { Check, SealedEntry } from './hash'
import { Ledger } from './Ledger'
import { isOver, STAGES, type State } from './machine'
import { Trace } from './Trace'
import { useRelease } from './useRelease'

const RECORD_ID = 'release-record'

function describeRun({ phase, position, hasWaitedLong }: State): string {
  const { messages, stages } = content.chain
  const stage = STAGES[position]
  if (phase === 'running' || phase === 'releasing') return stage ? `${stages[stage]} ${messages.running}` : ''
  if (phase === 'awaiting' && hasWaitedLong) return messages.waitedLong
  return messages[phase]
}

/** Only a changed record is ever checked, so there is always a first mismatch. */
function describeMismatch(checks: readonly Check[], records: readonly SealedEntry[]): string {
  const { messages, stages, stopped } = content.chain
  const stage = records[checks.findIndex(({ isMatch }) => !isMatch)]?.stage ?? 'stopped'
  return `${messages.caught.before} ${stage === 'stopped' ? stopped : stages[stage]} ${messages.caught.after}`
}

export function ChainOfCustody() {
  const panel = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const release = useRelease(panel)
  const { state, records, checks, canInspect, canCheck, isChecking, isTampered } = release
  const { buttons, heading, note, messages, noScript } = content.chain
  const [isRecordOpen, setIsRecordOpen] = useState(false)
  const isAwaiting = state.phase === 'awaiting'
  const isReleased = state.phase === 'released'
  const isFinished = isOver(state.phase)
  const canFalsify = isReleased && canInspect && !isTampered

  // The pressed button disappears, so focus moves to the line that says what happened.
  const focusStatus = () => status.current?.focus({ preventScroll: true })
  const approve = () => {
    release.approve()
    focusStatus()
  }
  const reject = () => {
    release.reject()
    focusStatus()
  }
  const falsify = () => {
    release.tamperWithRecord()
    focusStatus()
  }
  const check = () => {
    void release.verifyChain()
    focusStatus()
  }
  const runAgain = () => {
    release.runAgain()
    setIsRecordOpen(false)
    focusStatus()
  }
  const hasOutcome = checks !== null && !isChecking
  const message = isChecking ? messages.checking : checks ? describeMismatch(checks, records) : isTampered ? messages.falsified : describeRun(state)

  return (
    <div ref={panel} role="group" aria-labelledby="chain-heading" className="chain">
      <div>
        <h2 id="chain-heading" className="text-lead leading-tight font-extrabold text-balance">{heading}</h2>
        <p className="mt-1 text-[0.9375rem] leading-snug text-muted text-pretty">{note}</p>
      </div>

      <div className="mt-5 md:mt-7">
        <Trace state={state} records={records} checks={checks} isTampered={isTampered} />
      </div>

      <div className="needs-js mt-1 flex min-h-40 flex-col max-[359px]:min-h-48 gap-3 md:mt-4 md:min-h-12 md:flex-row md:items-center md:justify-between">
        <p ref={status} tabIndex={-1} aria-live="polite" className={`text-title leading-snug font-bold outline-none ${isAwaiting ? 'text-signal-text' : ''}`}>
          {message}
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {isAwaiting && (
            <>
              <Button variant="signal" onClick={approve}>{buttons.approve}</Button>
              <Button variant="secondary" onClick={reject}>{buttons.reject}</Button>
            </>
          )}
          {canFalsify && <Button variant="primary" onClick={falsify}>{buttons.falsify}</Button>}
          {canCheck && !checks && <Button variant="primary" onClick={check}>{buttons.check}</Button>}
          {(hasOutcome || state.phase === 'stopped') && <Button variant="primary" onClick={runAgain}>{buttons.again}</Button>}
          {isFinished && (
            <Button variant="quiet" expands={{ id: RECORD_ID, isOpen: isRecordOpen }} onClick={() => setIsRecordOpen((open) => !open)}>
              {isRecordOpen ? buttons.hideRecord : buttons.showRecord}
            </Button>
          )}
        </div>
      </div>

      <div id={RECORD_ID} hidden={!isRecordOpen} className="mt-6">
        <Ledger records={records} />
      </div>
      <p className="needs-no-js mt-4">{noScript}</p>
    </div>
  )
}

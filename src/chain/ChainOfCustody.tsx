import { useRef, useState } from 'react'
import { Button } from '../components/Button'
import { content } from '../content'
import './chain.css'
import type { Check } from './hash'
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

function describeChecks(checks: readonly Check[]): string {
  const { intact, broken } = content.chain.messages
  const firstBroken = checks.findIndex(({ isMatch }) => !isMatch)
  return firstBroken === -1 ? intact : `${broken.before} ${firstBroken + 1} ${broken.after}`
}

export function ChainOfCustody() {
  const panel = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const release = useRelease(panel)
  const { state, records, checks, canInspect, isTampered } = release
  const { buttons, heading, note, messages, noScript } = content.chain
  const [isRecordOpen, setIsRecordOpen] = useState(false)
  const isAwaiting = state.phase === 'awaiting'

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
  const tamper = () => {
    release.tamperWithRecord()
    focusStatus()
  }
  const runAgain = () => {
    release.runAgain()
    setIsRecordOpen(false)
    focusStatus()
  }
  const message = checks ? describeChecks(checks) : isTampered ? messages.tampered : describeRun(state)

  return (
    <div ref={panel} role="group" aria-labelledby="chain-heading" className="chain">
      <div>
        <h2 id="chain-heading" className="text-lead leading-tight font-extrabold text-balance">{heading}</h2>
        <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{note}</p>
      </div>

      <div className="mt-5 md:mt-7">
        <Trace state={state} records={records} checks={checks} />
      </div>

      <div className="needs-js mt-1 flex min-h-44 flex-col gap-3 md:mt-4 md:min-h-12 md:flex-row md:items-center md:justify-between">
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
          {canInspect && !isTampered && <Button variant="secondary" onClick={tamper}>{buttons.tamper}</Button>}
          {canInspect && <Button variant="secondary" onClick={() => void release.verifyChain()}>{buttons.verify}</Button>}
          {isOver(state.phase) && (
            <>
              <Button variant="quiet" onClick={runAgain}>{buttons.again}</Button>
              <Button variant="quiet" expands={{ id: RECORD_ID, isOpen: isRecordOpen }} onClick={() => setIsRecordOpen((open) => !open)}>
                {isRecordOpen ? buttons.hideRecord : buttons.showRecord}
              </Button>
            </>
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

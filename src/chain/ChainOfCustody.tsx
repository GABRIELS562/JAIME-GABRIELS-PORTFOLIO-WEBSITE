import { useRef, useState } from 'react'
import { Button } from '../components/Button'
import { content } from '../content'
import './chain.css'
import { Ledger } from './Ledger'
import { isOver, STAGES, type State } from './machine'
import { Pipeline } from './Pipeline'
import { useRelease } from './useRelease'

const RECORD_ID = 'release-record'

function describe({ phase, position }: State): string {
  const { messages, stages } = content.chain
  const stage = STAGES[position]
  if (phase === 'running' || phase === 'releasing') return stage ? `${stages[stage]} ${messages.running}` : ''
  return messages[phase]
}

export function ChainOfCustody() {
  const panel = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const recordStatus = useRef<HTMLParagraphElement>(null)
  const release = useRelease(panel)
  const { state, records, checks, canInspect, isTampered } = release
  const { buttons, heading, note, messages, verified, noScript } = content.chain
  // Phones only: the ledger stays closed until the visitor asks for it.
  const [isRecordOpen, setIsRecordOpen] = useState(false)
  const isAwaiting = state.phase === 'awaiting'
  const isFinished = isOver(state.phase)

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
    recordStatus.current?.focus({ preventScroll: true })
  }
  const runAgain = () => {
    release.runAgain()
    setIsRecordOpen(false)
    focusStatus()
  }
  const firstBroken = checks?.indexOf(false) ?? -1
  const verdict = checks && (firstBroken === -1 ? verified.intact : `${verified.broken} ${firstBroken + 1}.`)

  return (
    <div ref={panel} role="group" aria-labelledby="chain-heading" className="chain rounded-ui border border-line-strong bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 px-4 pt-4 md:px-6 md:pt-5">
        <h2 id="chain-heading" className="font-semibold tracking-tight">{heading}</h2>
        <p className="text-sm text-muted">{note}</p>
      </div>

      <div className="flex justify-center px-4 pt-4 md:px-6 md:pt-6">
        <Pipeline state={state} />
      </div>

      <div className="needs-js flex min-h-28 flex-col justify-center gap-3 px-4 pt-1 pb-4 md:min-h-18 md:flex-row md:items-center md:justify-between md:px-6 md:pt-0">
        <div>
          <p ref={status} tabIndex={-1} aria-live="polite" className={`outline-none ${isAwaiting ? 'font-medium text-signal-text' : ''}`}>
            {describe(state)}
          </p>
          <p aria-live="polite" className="text-sm text-muted">
            {isAwaiting && state.hasWaitedLong && messages.waitedLong}
          </p>
        </div>
        <div className="flex gap-3">
          {isAwaiting && (
            <>
              <Button variant="signal" onClick={approve}>{buttons.approve}</Button>
              <Button variant="secondary" onClick={reject}>{buttons.reject}</Button>
            </>
          )}
          {isFinished && (
            <>
              <span className="md:hidden">
                <Button variant="secondary" expands={{ id: RECORD_ID, isOpen: isRecordOpen }} onClick={() => setIsRecordOpen((open) => !open)}>
                  {isRecordOpen ? buttons.hideRecord : buttons.showRecord}
                </Button>
              </span>
              <Button variant="secondary" onClick={runAgain}>{buttons.again}</Button>
            </>
          )}
        </div>
      </div>

      <div id={RECORD_ID} className={`needs-js border-t border-line ${isRecordOpen ? '' : 'max-md:hidden print:block'}`}>
        <div className="px-4 py-1 md:px-6">
          <Ledger records={records} checks={checks} isStopped={state.phase === 'stopping' || state.phase === 'stopped'} />
        </div>
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 border-t border-line px-4 py-0.5 md:px-6">
          <div className="flex gap-x-5">
            {canInspect && (
              <>
                <Button variant="quiet" onClick={() => void release.verifyChain()}>{buttons.verify}</Button>
                {!isTampered && <Button variant="quiet" onClick={tamper}>{buttons.tamper}</Button>}
              </>
            )}
          </div>
          <p ref={recordStatus} tabIndex={-1} aria-live="polite" className="text-sm text-muted outline-none max-md:pb-3">
            {canInspect ? (verdict ?? (isTampered && messages.tampered)) : messages.inspectLater}
          </p>
        </div>
      </div>
      <p className="needs-no-js border-t border-line px-4 py-4 text-muted md:px-6">{noScript}</p>
    </div>
  )
}

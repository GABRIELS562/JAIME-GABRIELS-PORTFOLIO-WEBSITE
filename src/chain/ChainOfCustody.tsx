import { useRef } from 'react'
import { Button } from '../components/Button'
import { content } from '../content'
import './chain.css'
import { Ledger } from './Ledger'
import { STAGES, type State } from './machine'
import { Pipeline } from './Pipeline'
import { useRelease } from './useRelease'

function describe({ phase, position }: State): string {
  const { messages, stages } = content.chain
  const stage = STAGES[position]
  if ((phase === 'running' || phase === 'releasing') && stage) return `${stages[stage]} ${messages.running}`
  return messages[phase === 'running' || phase === 'releasing' ? 'idle' : phase]
}

export function ChainOfCustody() {
  const panel = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const release = useRelease(panel)
  const { state, records, checks, canInspect, isTampered } = release
  const { buttons, heading, note, messages, verified, noScript } = content.chain
  const isAwaiting = state.phase === 'awaiting'
  const isOver = state.phase === 'released' || state.phase === 'rolledBack'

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
  const runAgain = () => {
    release.runAgain()
    focusStatus()
  }
  const firstBroken = checks?.indexOf(false) ?? -1
  const verdict = checks && (firstBroken === -1 ? verified.intact : `${verified.broken} ${firstBroken + 1}.`)

  return (
    <div ref={panel} role="group" aria-labelledby="chain-heading" className="chain rounded-ui border border-line bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line px-4 py-3 md:px-6">
        <h2 id="chain-heading" className="label">{heading}</h2>
        <p className="text-sm text-muted">{note}</p>
      </div>

      <div className="grid md:grid-cols-[21.5rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="px-4 py-3 md:border-r md:border-line md:px-6 md:py-5">
          <Pipeline state={state} />
        </div>
      <div className="needs-js flex min-h-50 flex-col justify-between gap-3 border-line px-4 py-4 max-md:border-t md:justify-center md:gap-6 md:px-6 lg:col-span-2 lg:row-start-2 lg:min-h-22 lg:flex-row lg:items-center lg:justify-between lg:border-t">
        <div>
          <p ref={status} tabIndex={-1} aria-live="polite" className={`outline-none ${isAwaiting ? 'font-medium text-signal-text' : ''}`}>
            {describe(state)}
          </p>
          <p aria-live="polite" className="text-sm text-muted">
            {verdict ?? (isTampered ? messages.tampered : isAwaiting && state.hasWaitedLong ? messages.waitedLong : null)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {canInspect && (
            <>
              <Button variant="quiet" onClick={() => void release.verifyChain()}>{buttons.verify}</Button>
              <Button variant="quiet" onClick={release.tamperWithRecord}>{buttons.tamper}</Button>
            </>
          )}
          {isAwaiting && (
            <>
              <Button variant="secondary" onClick={reject}>{buttons.reject}</Button>
              <Button variant="signal" onClick={approve}>{buttons.approve}</Button>
            </>
          )}
          {isOver && <Button variant="secondary" onClick={runAgain}>{buttons.again}</Button>}
        </div>
      </div>
        <div className="ledger-sheet border-t border-line px-4 py-2 md:px-6 md:py-3 md:max-lg:col-span-2 lg:border-t-0">
          <Ledger records={records} checks={checks} />
        </div>
      </div>
      <p className="needs-no-js border-t border-line px-4 py-4 text-muted md:px-6">{noScript}</p>
    </div>
  )
}

import { content } from '../content'
import { SHORT_HASH, type Check, type SealedEntry } from './hash'
import { isOver, stageStatus, STAGES, type Stage, type State } from './machine'
import { TAMPERED } from './useRelease'
import { FLAT_PATH, TRACE_SIZE, tracePath } from './peaks'

type TraceProps = {
  state: State
  records: readonly SealedEntry[]
  checks: readonly Check[] | null
  isTampered: boolean
}

type PeaksProps = { hasStarted: boolean; record: SealedEntry | undefined; check: Check | undefined }

function Peaks({ hasStarted, record, check }: PeaksProps) {
  return (
    <svg viewBox={`0 0 ${TRACE_SIZE} ${TRACE_SIZE}`} preserveAspectRatio="none" className="peaks" aria-hidden="true">
      <path className="baseline" d={FLAT_PATH} />
      {hasStarted && <path className="reached" d={FLAT_PATH} />}
      {record && <path className="recorded" data-doubted={(check && !check.isMatch) || undefined} d={tracePath(record.hash)} />}
      {check && <path className="recomputed" data-match={check.isMatch || undefined} d={tracePath(check.hash)} />}
    </svg>
  )
}

const GATE_PATH = 'M14 3V97M3 3H25M3 97H25'

/** The barrier across the line. It lifts once the approval is on record. */
function Gate({ isOpen }: { isOpen: boolean }) {
  return (
    <svg viewBox="0 0 28 100" preserveAspectRatio="none" className="gate" data-open={isOpen || undefined} aria-hidden="true">
      <g className="bar">
        <path className="edge" d={GATE_PATH} />
        <path d={GATE_PATH} />
      </g>
    </svg>
  )
}

/** The release as one line across the page: a row of peaks for each record. */
export function Trace({ state, records, checks, isTampered }: TraceProps) {
  const { stages, statuses, pipelineLabel, checks: verdicts } = content.chain
  const statusText = (stage: Stage): string => {
    const status = stageStatus(state, stage)
    // A finished stage has a result a moment before its hash is ready.
    const entry = state.entries.find((candidate) => candidate.stage === stage)
    if (entry) return entry.result
    if (status === 'running' || status === 'awaiting') return statuses[status]
    return isOver(state.phase) || state.phase === 'stopping' ? statuses.notRun : statuses.waiting
  }

  return (
    <ol role="list" aria-label={pipelineLabel} className="trace grid grid-cols-7">
      {STAGES.map((stage) => {
        const index = records.findIndex((record) => record.stage === stage)
        const record = records[index]
        const check = checks?.[index]
        const status = stageStatus(state, stage)
        const isFalse = isTampered && index === TAMPERED.index
        return (
          <li key={stage} data-status={status} className="relative">
            {stage === 'gate' && <Gate isOpen={status === 'done'} />}
            <Peaks hasStarted={status !== 'waiting'} record={record} check={check} />
            <div className="mt-2 pr-2 leading-snug max-md:sr-only md:mt-3">
              <p className="stage-name font-bold">{stages[stage]}</p>
              <p className={`min-h-[2.75em] text-[0.9375rem] xl:min-h-[1.375em] ${isFalse ? 'font-bold' : 'text-muted'}`}>
                <span className={isFalse ? 'changed' : undefined}>{record?.result ?? statusText(stage)}</span>
              </p>
              <p className="min-h-[1.375em] font-mono text-sm">{record?.hash.slice(0, SHORT_HASH)}</p>
            </div>
            {/* Seven names do not fit on a phone: it shows the two that matter. */}
            <p className="stage-name min-h-[1.375em] pl-3 text-xs font-bold whitespace-nowrap md:hidden" aria-hidden="true">
              {(stage === 'gate' || isFalse) && <span className={isFalse ? 'changed' : undefined}>{stages[stage]}</span>}
            </p>
            <p className="verdict min-h-[1.5em] text-center text-sm font-bold md:text-left" data-match={check?.isMatch || undefined}>
              {check && (
                <span className="finding">
                  <svg viewBox="0 0 12 12" className="inline size-3.5 md:hidden" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
                    <path d={check.isMatch ? 'M1.5 6.5l3 3 6-7' : 'M2 2l8 8M10 2l-8 8'} />
                  </svg>
                  <span className="max-md:sr-only">{check.isMatch ? verdicts.match : verdicts.noMatch}</span>
                </span>
              )}
            </p>
          </li>
        )
      })}
    </ol>
  )
}

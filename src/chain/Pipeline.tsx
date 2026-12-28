import { content } from '../content'
import { stageStatus, STAGES, type State } from './machine'

type Layout = 'wide' | 'narrow'

/** `gap` is repeated as --gap in chain.css, which moves the marker. */
const SIZES = {
  wide: { gap: 92, start: 44, height: 92, line: 30 },
  narrow: { gap: 44, start: 14, height: 52, line: 26 },
} as const
const LABEL_DROP = 40
const GATE_REACH = 17

function Track({ state, layout, className }: { state: State; layout: Layout; className: string }) {
  const { stages, statuses, pipelineLabel } = content.chain
  const { gap, start, height, line } = SIZES[layout]
  const length = gap * (STAGES.length - 1)
  const width = length + 2 * start

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={`${pipelineLabel}: ${STAGES.map((stage) => `${stages[stage]} ${statuses[stageStatus(state, stage)]}`).join(', ')}`}
      className={`pipeline pipeline-${layout} h-auto max-w-full ${className}`}
      data-phase={state.phase}
      data-step={state.position}
    >
      <path className="track" d={`M${start} ${line}h${length}`} />
      <rect className="progress" x={start} y={line - 1} width={length} height="2" />
      {STAGES.map((stage, index) => {
        const x = start + index * gap
        return (
          <g key={stage} className="stage" data-status={stageStatus(state, stage)}>
            {stage === 'gate' ? (
              <g className="gate">
                <path d={`M${x - 8} ${line - GATE_REACH}h16M${x - 8} ${line + GATE_REACH}h16`} />
                <path className="gate-arm" d={`M${x} ${line - GATE_REACH}v${2 * GATE_REACH}`} />
              </g>
            ) : (
              <circle cx={x} cy={line} r="6" />
            )}
            {layout === 'wide' && (
              <text x={x} y={line + LABEL_DROP} textAnchor="middle">
                {stages[stage]}
              </text>
            )}
          </g>
        )
      })}
      <circle className="traveller" cx={start} cy={line} r="4" />
    </svg>
  )
}

/** The pipeline drawing. The status line and the ledger carry the same facts as text. */
export function Pipeline({ state }: { state: State }) {
  return (
    <>
      <Track state={state} layout="wide" className="max-md:hidden" />
      <Track state={state} layout="narrow" className="md:hidden" />
    </>
  )
}

import { content } from '../content'
import { stageStatus, STAGES, type Stage, type State } from './machine'

const ROW = 44
const LINE_X = 40
const LABEL_X = 72
const WIDTH = 280
const HEIGHT = ROW * STAGES.length
const GATE_INDEX = STAGES.indexOf('gate')

const centre = (index: number): number => index * ROW + ROW / 2

function Gate({ y }: { y: number }) {
  return (
    <g className="gate">
      <path d={`M${LINE_X - 20} ${y - 9}v18M${LINE_X + 20} ${y - 9}v18`} />
      <path className="gate-arm" d={`M${LINE_X - 20} ${y}h40`} />
    </g>
  )
}

/** The pipeline drawing. The ledger table and live region carry the same facts as text. */
export function Pipeline({ state }: { state: State }) {
  const { stages, statuses, pipelineLabel } = content.chain
  const status = (stage: Stage) => stageStatus(state, stage)

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      width={WIDTH}
      height={HEIGHT}
      role="img"
      aria-label={`${pipelineLabel}: ${STAGES.map((stage) => `${stages[stage]} ${statuses[status(stage)]}`).join(', ')}`}
      className="pipeline max-w-full"
      data-phase={state.phase}
      data-step={state.position}
    >
      <path className="track" d={`M${LINE_X} ${centre(0)}V${centre(STAGES.length - 1)}`} />
      <rect
        className="progress"
        x={LINE_X - 1}
        y={centre(0)}
        width="2"
        height={centre(STAGES.length - 1) - centre(0)}
      />
      <path
        className="rollback"
        d={`M${LINE_X - 24} ${centre(GATE_INDEX)}H10V${centre(0)}H${LINE_X - 12}m-6 -5l6 5l-6 5`}
      />
      {STAGES.map((stage, index) => (
        <g key={stage} className="stage" data-status={status(stage)}>
          {stage === 'gate' ? <Gate y={centre(index)} /> : <circle cx={LINE_X} cy={centre(index)} r="6" />}
          <text x={LABEL_X} y={centre(index)} dominantBaseline="central">
            {stages[stage]}
          </text>
          <text x={WIDTH} y={centre(index)} dominantBaseline="central" textAnchor="end" className="stage-status">
            {statuses[status(stage)]}
          </text>
        </g>
      ))}
      <circle className="traveller" cx={LINE_X} cy={centre(0)} r="4" />
    </svg>
  )
}

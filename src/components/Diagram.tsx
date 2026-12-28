type Position = readonly [column: number, row: number]

export type DiagramNode = {
  readonly id: string
  readonly label: string
  readonly note: string
  readonly at: Position
  /** How many columns the box covers. */
  readonly span?: number
  readonly kind?: 'gate'
}

export type DiagramData = {
  readonly summary: string
  readonly nodes: readonly DiagramNode[]
  readonly edges: readonly (readonly [from: string, to: string])[]
}

type Layout = 'wide' | 'narrow'
type Box = { readonly x: number; readonly y: number; readonly width: number; readonly height: number }

const SIZES = {
  wide: { width: 176, height: 72, gapX: 67, gapY: 52 },
  narrow: { width: 138, height: 60, gapX: 36, gapY: 34 },
} as const
const EDGE_GAP = 5 // space between an arrowhead and the box it points at
const PAD = 2
const GATE_REACH = 14
const GATE_CAP = 6

/** Phones get the same drawing with rows and columns swapped, so text keeps its size. */
function boxOf({ at: [column, row], span = 1 }: DiagramNode, layout: Layout): Box {
  const { width, height, gapX, gapY } = SIZES[layout]
  const [x, y] = layout === 'wide' ? [column, row] : [row, column]
  const extraX = layout === 'wide' ? span - 1 : 0
  const extraY = layout === 'wide' ? 0 : span - 1
  return {
    x: PAD + x * (width + gapX),
    y: PAD + y * (height + gapY),
    width: width + extraX * (width + gapX),
    height: height + extraY * (height + gapY),
  }
}

const isWithin = (value: number, start: number, length: number): boolean => value >= start && value <= start + length

function edgePath(from: Box, to: Box, layout: Layout): string {
  const x = from.x + from.width / 2
  const y = from.y + from.height / 2
  if (isWithin(y, to.y, to.height)) return `M${from.x + from.width} ${y}H${to.x - EDGE_GAP}`
  if (isWithin(x, to.x, to.width)) return `M${x} ${from.y + from.height}V${to.y - EDGE_GAP}`
  return layout === 'wide'
    ? `M${x} ${from.y + from.height}V${to.y + to.height / 2}H${to.x - EDGE_GAP}`
    : `M${from.x + from.width} ${y}H${to.x + to.width / 2}V${to.y - EDGE_GAP}`
}

/** The demo's barrier, across the line that leaves a gate. */
function barrierPath({ x, y, width, height }: Box, layout: Layout): string {
  const { gapX, gapY } = SIZES[layout]
  if (layout === 'wide') {
    const top = y + height / 2 - GATE_REACH
    const left = x + width + gapX / 2 - GATE_CAP
    return `M${left + GATE_CAP} ${top}v${2 * GATE_REACH}M${left} ${top}h${2 * GATE_CAP}M${left} ${top + 2 * GATE_REACH}h${2 * GATE_CAP}`
  }
  const left = x + width / 2 - GATE_REACH
  const top = y + height + gapY / 2 - GATE_CAP
  return `M${left} ${top + GATE_CAP}h${2 * GATE_REACH}M${left} ${top}v${2 * GATE_CAP}M${left + 2 * GATE_REACH} ${top}v${2 * GATE_CAP}`
}

type DiagramProps = { data: DiagramData; name: string }

function Drawing({ data, layout, className, name }: DiagramProps & { layout: Layout; className: string }) {
  const boxes = new Map(data.nodes.map((node) => [node.id, boxOf(node, layout)]))
  const boxFor = (id: string): Box => {
    const box = boxes.get(id)
    if (!box) throw new Error(`Diagram "${name}" has an edge to an unknown node: ${id}`)
    return box
  }
  const width = Math.max(...[...boxes.values()].map((box) => box.x + box.width)) + PAD
  const height = Math.max(...[...boxes.values()].map((box) => box.y + box.height)) + PAD
  const arrow = `arrow-${name}-${layout}`

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={data.summary}
      data-reveal=""
      className={`diagram h-auto max-w-full ${className}`}
    >
      <defs>
        <marker id={arrow} viewBox="0 0 8 8" refX="5" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M1 1l4 3-4 3" />
        </marker>
      </defs>
      {data.edges.map(([from, to]) => {
        const path = edgePath(boxFor(from), boxFor(to), layout)
        return (
          <g key={`${from}-${to}`} className="edge">
            <path d={path} markerEnd={`url(#${arrow})`} />
            <path d={path} className="flow" />
          </g>
        )
      })}
      {data.nodes.map((node) => {
        const { x, y, width: boxWidth, height: boxHeight } = boxFor(node.id)
        const middle = y + boxHeight / 2
        return (
          <g key={node.id} className="node">
            {node.kind === 'gate' && (
              <>
                <path className="barrier barrier-edge" d={barrierPath(boxFor(node.id), layout)} />
                <path className="barrier" d={barrierPath(boxFor(node.id), layout)} />
              </>
            )}
            <rect x={x} y={y} width={boxWidth} height={boxHeight} />
            <text x={x + boxWidth / 2} y={middle - 9} textAnchor="middle" dominantBaseline="central">
              {node.label}
            </text>
            <text x={x + boxWidth / 2} y={middle + 12} textAnchor="middle" dominantBaseline="central" className="note">
              {node.note}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function Diagram(props: DiagramProps) {
  return (
    <>
      <Drawing {...props} layout="wide" className="max-xl:hidden" />
      <Drawing {...props} layout="narrow" className="max-md:mx-auto xl:hidden" />
    </>
  )
}

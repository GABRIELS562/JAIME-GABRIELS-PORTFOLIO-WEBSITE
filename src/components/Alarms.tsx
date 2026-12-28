import { content } from '../content'

const SIZE = 26
const PITCH = 34
const PAD = 1

type Verdict = 'pass' | 'warning' | 'alarm'

/** Empty, half full or full: the same box, so the drawing needs no colour to be read. */
function Box({ verdict, x = PAD }: { verdict: Verdict; x?: number }) {
  return (
    <>
      <rect x={x} y={PAD} width={SIZE} height={SIZE} />
      {verdict === 'warning' && <rect className="fired" x={x} y={PAD + SIZE / 2} width={SIZE} height={SIZE / 2} />}
      {verdict === 'alarm' && <rect className="fired" x={x} y={PAD} width={SIZE} height={SIZE} />}
    </>
  )
}

/** Nine real batches, judged by the rule that was dropped and by the one that replaced it. */
export function Alarms() {
  const { summary, rules, key } = content.lessons.alarms
  return (
    <figure role="img" aria-label={summary} className="alarms">
      <div className="space-y-6">
        {rules.map(({ label, verdicts }) => (
          <div key={label}>
            <p className="mb-2 font-bold">{label}</p>
            <svg viewBox={`0 0 ${verdicts.length * PITCH} ${SIZE + 2 * PAD}`} className="h-auto w-full max-w-lg">
              {verdicts.map((verdict, index) => (
                <Box key={index} verdict={verdict} x={PAD + index * PITCH} />
              ))}
            </svg>
          </div>
        ))}
      </div>
      <ul className="mt-5 flex gap-6 text-[0.9375rem] text-muted">
        {(Object.keys(key) as Verdict[]).map((verdict) => (
          <li key={verdict} className="flex items-center gap-2">
            <svg viewBox={`0 0 ${SIZE + 2 * PAD} ${SIZE + 2 * PAD}`} className="size-4">
              <Box verdict={verdict} />
            </svg>
            {key[verdict]}
          </li>
        ))}
      </ul>
    </figure>
  )
}

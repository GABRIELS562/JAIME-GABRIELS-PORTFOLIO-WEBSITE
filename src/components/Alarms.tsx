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
    <figure role="img" aria-label={summary} className="alarms mt-7">
      <div className="space-y-3">
        {rules.map(({ label, verdicts }) => (
          <div key={label} className="items-center gap-5 sm:flex">
            <p className="w-32 leading-snug font-bold max-sm:mb-1.5">{label}</p>
            <svg viewBox={`0 0 ${verdicts.length * PITCH} ${SIZE + 2 * PAD}`} className="h-7 w-auto max-w-full">
              {verdicts.map((verdict, index) => (
                <Box key={index} verdict={verdict} x={PAD + index * PITCH} />
              ))}
            </svg>
          </div>
        ))}
      </div>
      <ul className="mt-4 flex gap-6 text-[0.9375rem] text-muted sm:pl-37">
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

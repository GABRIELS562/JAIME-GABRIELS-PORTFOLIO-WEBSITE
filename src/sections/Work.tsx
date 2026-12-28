import { content } from '../content'

const TILES_PER_ROW = 10
const TILE = 22
const TILE_GAP = 8

/** One square for each service, so the number can be seen as well as read. */
function Tiles({ count }: { count: number }) {
  const pitch = TILE + TILE_GAP
  const rows = Math.ceil(count / TILES_PER_ROW)
  return (
    <svg
      viewBox={`0 0 ${TILES_PER_ROW * pitch - TILE_GAP} ${rows * pitch - TILE_GAP}`}
      className="tiles w-full max-w-sm"
      aria-hidden="true"
      data-reveal=""
    >
      {Array.from({ length: count }, (_, index) => (
        <rect
          key={index}
          x={(index % TILES_PER_ROW) * pitch}
          y={Math.floor(index / TILES_PER_ROW) * pitch}
          width={TILE}
          height={TILE}
          rx="3"
        />
      ))}
    </svg>
  )
}

export function Work() {
  const { heading, context, lead, numbers, outcomes, soleTag, projects, keywords, keywordsLabel } = content.work
  const [services, ...rest] = numbers
  return (
    <section id="work" aria-labelledby="work-heading" className="border-y border-line bg-surface">
      <div className="page py-(--section)">
        <h2 id="work-heading" className="heading">{heading}</h2>
        <p className="mt-2 text-muted">{context}</p>

        <div className="mt-9 grid gap-x-16 gap-y-10 md:mt-12 lg:grid-cols-2">
          <div>
            <div className="flex items-end gap-5">
              <p className="font-mono text-numeral leading-[0.8] font-medium tracking-tighter">{services.value}</p>
              <p className="max-w-[12ch] leading-tight">{services.label}</p>
            </div>
            <div className="mt-6">
              <Tiles count={services.value} />
            </div>
            <dl className="mt-6 flex gap-10">
              {rest.map(({ value, label }) => (
                <div key={label} className="flex flex-row-reverse items-baseline gap-2.5">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-mono text-2xl font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="max-w-[32ch] text-title leading-snug font-medium text-pretty">{lead}</p>
            <ul className="mt-5">
              {outcomes.map((outcome) => (
                <li key={outcome} className="max-w-[56ch] border-t border-line py-3.5 leading-snug text-pretty">
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14">
          {projects.map(({ title, text }) => (
            <li key={title} data-reveal="" className="rounded-ui border border-line bg-bg p-5 md:p-6">
              <p className="font-mono text-xs text-accent-text">{soleTag}</p>
              <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-muted text-pretty">{text}</p>
            </li>
          ))}
        </ul>

        <ul aria-label={keywordsLabel} className="mt-9 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm leading-relaxed text-muted">
          {keywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

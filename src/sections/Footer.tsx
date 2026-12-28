import { build } from '../build'
import { NEW_TAB, NewTabNote } from '../components/NewTab'
import { content } from '../content'

const LINK = 'underline underline-offset-4 hover:decoration-2'
const SHORT_SHA = 7

export function Footer() {
  const { footer, site } = content
  const sha = build.sha.slice(0, SHORT_SHA)
  return (
    <footer className="on-ink bg-band text-on-band">
      <div className="page">
        <div className="border-t border-current/30 py-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 text-[0.9375rem]">
          {build.isRelease && <p>{`${footer.lead} ${footer.steps.map(({ label }) => label).join(' → ')}`}</p>}
          <p>
            {build.isRelease ? (
              <a href={`${site.source}/commit/${build.sha}`} {...NEW_TAB} className={LINK}>{sha}<NewTabNote /></a>
            ) : (
              `${sha} (${footer.localBuild})`
            )}{' '}
            · <time dateTime={build.date}>{build.date.slice(0, 10)}</time> ·{' '}
            <a href={site.source} {...NEW_TAB} className={LINK}>{footer.source}<NewTabNote /></a>
          </p>
        </div>
      </div>
    </footer>
  )
}

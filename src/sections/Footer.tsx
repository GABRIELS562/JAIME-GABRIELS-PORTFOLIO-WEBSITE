import { build } from '../build'
import { content } from '../content'

const LINK = 'underline decoration-line-strong underline-offset-4 hover:decoration-text'
const SHORT_SHA = 7

export function Footer() {
  const { footer, site } = content
  const sha = build.sha.slice(0, SHORT_SHA)
  return (
    <footer className="border-t border-line">
      <div className="page flex flex-wrap items-center justify-between gap-x-10 gap-y-2 py-7 text-sm text-muted">
        <p>
          {footer.lead}{' '}
          {footer.steps.map(({ id, label }, index) => (
            <span key={id}>
              {index > 0 && ' → '}
              <span className={id === 'approval' ? 'text-signal-text' : 'text-text'}>{label}</span>
            </span>
          ))}
        </p>
        <p className="font-mono text-xs">
          {build.isRelease ? (
            <a href={`${site.source}/commit/${build.sha}`} className={LINK}>{sha}</a>
          ) : (
            `${sha} (${footer.localBuild})`
          )}{' '}
          · <time dateTime={build.date}>{build.date.slice(0, 10)}</time> ·{' '}
          <a href={site.source} className={LINK}>{footer.source}</a>
        </p>
      </div>
    </footer>
  )
}

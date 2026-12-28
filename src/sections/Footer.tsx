import { build } from '../build'
import { Diagram } from '../components/Diagram'
import { content } from '../content'

const LINK = 'underline decoration-line-strong underline-offset-4 hover:decoration-text'

export function Footer() {
  const { footer, site, person } = content
  return (
    <footer className="border-t border-line">
      <div className="page py-16 md:py-20">
        <div className="grid gap-x-12 gap-y-3 lg:grid-cols-3">
          <h2 className="label pt-1 text-muted">{footer.label}</h2>
          <p className="max-w-[60ch] text-lg leading-relaxed lg:col-span-2">{footer.lead}</p>
        </div>
        <div className="my-10 flex justify-center">
          <Diagram data={footer.diagram} name="site" />
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-2 border-t border-line pt-5 font-mono text-sm">
          <div className="flex gap-3">
            <dt className="text-muted">{footer.commit}</dt>
            <dd>
              {build.isRelease ? (
                <a href={`${site.source}/commit/${build.sha}`} className={LINK}>
                  {build.sha.slice(0, 7)}
                </a>
              ) : (
                `${build.sha.slice(0, 7)} (${footer.localBuild})`
              )}
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-muted">{footer.built}</dt>
            <dd>
              <time dateTime={build.date}>{build.date.slice(0, 10)}</time>
            </dd>
          </div>
          <div className="md:ml-auto">
            <dt className="sr-only">{footer.source}</dt>
            <dd>
              <a href={site.source} className={LINK}>
                {footer.source}
              </a>
              <span className="text-muted"> · © {build.date.slice(0, 4)} {person.name}</span>
            </dd>
          </div>
        </dl>
      </div>
    </footer>
  )
}

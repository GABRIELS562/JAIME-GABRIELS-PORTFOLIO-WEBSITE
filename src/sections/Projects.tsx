import { useState } from 'react'
import { ButtonLink } from '../components/ButtonLink'
import { Diagram, type DiagramData } from '../components/Diagram'
import { Disclosure } from '../components/Disclosure'
import { content, type MaybeSupplied } from '../content'

type Project = {
  readonly id: string
  readonly title: string
  readonly summary: string
  readonly diagram: DiagramData
  readonly decisions: readonly { readonly node: string; readonly choice: string; readonly reason: string }[]
  readonly repo: MaybeSupplied
}

function CaseStudy({ project }: { project: Project }) {
  const { source, decisionsLabel } = content.projects
  const { id, title, summary, diagram, decisions, repo } = project
  // Decisions are claims about code, so they are shown only with the code.
  const isPublic = repo.status === 'ready'
  const [activeNode, setActiveNode] = useState<string | null>(isPublic ? (decisions[0]?.node ?? null) : null)

  const onToggle = (node: string) => (isOpen: boolean) =>
    setActiveNode((current) => (isOpen ? node : current === node ? null : current))

  return (
    <article aria-labelledby={`${id}-title`}>
      <div className="grid gap-x-12 gap-y-3 lg:grid-cols-[1fr_2fr]">
        <h3 id={`${id}-title`} className="text-2xl leading-tight font-semibold tracking-tight text-balance">{title}</h3>
        <p className="max-w-[62ch] text-lg leading-relaxed text-pretty">{summary}</p>
      </div>
      <div className="mt-6 flex justify-center rounded-ui border border-line bg-surface px-4 py-6 md:mt-8 md:p-8">
        <Diagram data={diagram} name={id} activeNode={activeNode} />
      </div>
      <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_2fr]">
        <div>
          <ButtonLink target={repo}>
            {source}
            <span className="sr-only">: {title}</span>
          </ButtonLink>
        </div>
        {isPublic && (
          <div role="group" aria-label={`${decisionsLabel}: ${title}`} className="border-b border-line">
            {decisions.map(({ node, choice, reason }, index) => (
              <Disclosure key={choice} group={id} label={choice} isOpenAtStart={index === 0} onToggle={onToggle(node)}>
                <p className="max-w-[62ch] text-muted text-pretty">{reason}</p>
              </Disclosure>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const { heading, items } = content.projects
  return (
    <section id="projects" aria-labelledby="projects-heading" className="page py-(--section)">
      <h2 id="projects-heading" className="heading">{heading}</h2>
      <div className="mt-9 space-y-16 md:mt-12 md:space-y-24">
        {items.map((project) => (
          <CaseStudy key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}

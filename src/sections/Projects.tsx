import { ButtonLink } from '../components/ButtonLink'
import { DevNote } from '../components/DevNote'
import { Diagram } from '../components/Diagram'
import { Section } from '../components/Section'
import { content } from '../content'

type Project = (typeof content.projects.items)[number]

function CaseStudy({ project }: { project: Project }) {
  const { labels } = content.projects
  const { id, title, problem, diagram, decisions, stack, evidence, repo, repoPending } = project
  return (
    <article aria-labelledby={`${id}-title`} className="border-t border-line-strong pt-8 md:pt-10">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-3">
        <h3 id={`${id}-title`} className="text-2xl leading-tight font-semibold tracking-tight text-balance">
          {title}
        </h3>
        <p className="max-w-[62ch] text-lg leading-relaxed text-pretty lg:col-span-2">{problem}</p>
      </div>
      <div className="my-8 flex justify-center rounded-ui border border-line bg-surface p-4 py-6 md:my-10 md:p-8">
        <Diagram data={diagram} name={id} />
      </div>
      <h4 className="label text-muted">{labels.decisions}</h4>
      <ol className="mt-4 grid gap-x-12 gap-y-7 md:grid-cols-3">
        {decisions.map(({ choice, reason }) => (
          <li key={choice}>
            <p className="leading-snug font-semibold text-balance">{choice}</p>
            <p className="mt-2 text-muted text-pretty">{reason}</p>
          </li>
        ))}
      </ol>
      {evidence.status === 'todo' && (
        <div className="mt-8 empty:hidden">
          <DevNote>{evidence.need}</DevNote>
        </div>
      )}
      <div className="mt-8 flex flex-col justify-between gap-x-12 gap-y-5 md:flex-row md:items-center">
        <p className="font-mono text-sm text-muted">
          <span className="sr-only">{labels.stack}: </span>
          {stack.join(' · ')}
        </p>
        {repo.status === 'ready' ? (
          <ButtonLink target={repo}>
            {labels.source}
            <span className="sr-only">: {title}</span>
          </ButtonLink>
        ) : (
          <p className="font-mono text-sm whitespace-nowrap text-muted">{repoPending}</p>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  const { label, heading, items } = content.projects
  return (
    <div className="border-y border-line">
      <Section id="projects" label={label} heading={heading}>
        <div className="space-y-20 md:space-y-28">
          {items.map((project) => (
            <CaseStudy key={project.id} project={project} />
          ))}
        </div>
      </Section>
    </div>
  )
}

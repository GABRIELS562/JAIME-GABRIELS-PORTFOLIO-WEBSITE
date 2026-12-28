import { ButtonLink } from '../components/ButtonLink'
import { content } from '../content'

export function NotFound() {
  const { notFound } = content
  return (
    <main className="page flex min-h-svh flex-col items-start justify-center py-16">
      <p className="label text-muted">404</p>
      <h1 className="mt-4 text-heading leading-tight font-[620] tracking-[-0.025em]">{notFound.title}</h1>
      <p className="mt-3 mb-8 text-story text-muted">{notFound.text}</p>
      <ButtonLink target={{ status: 'ready', value: '/' }}>{notFound.home}</ButtonLink>
    </main>
  )
}

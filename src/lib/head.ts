import type { content } from '../content'

const escapeHtml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

/** Builds the document head from the content file, so no text lives in index.html. */
export function renderHead({ person, hero, site }: typeof content): string {
  const title = `${person.name}, ${person.title}`
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(hero.story)}" />`,
    `<link rel="canonical" href="${escapeHtml(site.url)}/" />`,
  ].join('\n    ')
}

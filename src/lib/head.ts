import type { content } from '../content'

type Content = typeof content

const escapeHtml = (text: string): string =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

const meta = (key: 'name' | 'property', name: string, value: string): string =>
  `<meta ${key}="${name}" content="${escapeHtml(value)}" />`

function personJsonLd({ person, site, work, background }: Content): string {
  const profiles = [person.github, person.linkedin].flatMap((link) => (link.status === 'ready' ? [link.value] : []))
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    jobTitle: person.title,
    url: `${site.url}/`,
    email: `mailto:${person.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Cape Town', addressCountry: 'ZA' },
    alumniOf: background.education.map(({ place }) => ({ '@type': 'EducationalOrganization', name: place })),
    knowsAbout: work.keywords,
    sameAs: profiles,
  }
  // Escaping "<" keeps any text from closing the script element.
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

/** Builds the document head from the content file, so no text lives in the HTML files. */
export function renderHead(content: Content): string {
  const { person, hero, site } = content
  const title = `${person.name}, ${person.title}`
  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', hero.story),
    `<link rel="canonical" href="${escapeHtml(site.url)}/" />`,
    '<meta name="theme-color" data-for="dark" media="(prefers-color-scheme: dark)" content="#0f172a" />',
    '<meta name="theme-color" data-for="light" media="(prefers-color-scheme: light)" content="#f1f5f9" />',
    meta('property', 'og:type', 'profile'),
    meta('property', 'og:url', `${site.url}/`),
    meta('property', 'og:title', title),
    meta('property', 'og:description', hero.story),
    meta('property', 'og:image', `${site.url}/og.png`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${title}. ${hero.story}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    personJsonLd(content),
  ].join('\n    ')
}

export const renderNotFoundHead = ({ notFound, person }: Content): string =>
  [`<title>${escapeHtml(`${notFound.title}, ${person.name}`)}</title>`, meta('name', 'robots', 'noindex')].join('\n    ')

export const renderRobots = ({ site }: Content): string => `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`

export const renderSitemap = ({ site }: Content): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(site.url)}/</loc></url>\n</urlset>\n`

export const renderManifest = ({ person }: Content): string =>
  JSON.stringify({
    name: `${person.name}, ${person.title}`,
    short_name: person.name,
    start_url: '/',
    display: 'browser',
    background_color: '#0f172a',
    theme_color: '#0f172a',
    icons: [192, 512].map((size) => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png' })),
  })

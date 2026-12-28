import { expect, test } from 'vitest'
import { content } from '../content'
import { renderHead } from './head'

test('puts the name, title and canonical address in the head', () => {
  const head = renderHead(content)
  expect(head).toContain('<title>Jaime Gabriels, DevOps Engineer</title>')
  expect(head).toContain(`<link rel="canonical" href="${content.site.url}/" />`)
})

test('escapes text that would break out of an attribute', () => {
  const hostile = { ...content, hero: { ...content.hero, story: '"><script>' } } as unknown as typeof content
  expect(renderHead(hostile)).toContain('content="&quot;&gt;&lt;script&gt;"')
})

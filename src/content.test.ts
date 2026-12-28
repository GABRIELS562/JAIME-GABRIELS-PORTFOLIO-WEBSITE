import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { content } from './content'

describe('content', () => {
  test('every number shown at large size is in docs/claims.md', () => {
    const claims = readFileSync('docs/claims.md', 'utf8')
    const unsourced = content.work.numbers.filter(({ value, label }) => !claims.includes(`| ${value} ${label} |`))
    expect(unsourced).toEqual([])
  })

  test('every decision points at a box in its diagram', () => {
    for (const { diagram, decisions } of content.projects.items) {
      const boxes: string[] = diagram.nodes.map(({ id }) => id)
      expect(decisions.filter(({ node }) => !boxes.includes(node))).toEqual([])
    }
  })

  test('the site address is a bare https origin', () => {
    expect(new URL(content.site.url).origin).toBe(content.site.url)
    expect(content.site.url).toMatch(/^https:/)
  })
})

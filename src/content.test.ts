import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { content } from './content'

describe('content', () => {
  test('every number on the proof strip is in docs/claims.md', () => {
    const claims = readFileSync('docs/claims.md', 'utf8')
    const { facts } = content.proof
    const unsourced = facts.filter(({ value, label }) => !claims.includes(`| ${value} ${label} |`))
    expect(unsourced).toEqual([])
  })

  test('the proof strip has five facts and the nav has four links', () => {
    expect(content.proof.facts).toHaveLength(5)
    expect(content.nav.links).toHaveLength(4)
  })

  test('the site address is a bare https origin', () => {
    expect(new URL(content.site.url).origin).toBe(content.site.url)
    expect(content.site.url).toMatch(/^https:/)
  })
})

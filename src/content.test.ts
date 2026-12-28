import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { content } from './content'

describe('content', () => {
  test('every story links to a file in the public project, listed in docs/claims.md', () => {
    const claims = readFileSync('docs/claims.md', 'utf8')
    const { items, repo } = content.lessons
    for (const { source } of items) {
      expect(source.startsWith(`${repo.value}/blob/main/`)).toBe(true)
      expect(claims).toContain(source.split('/blob/main/')[1])
    }
  })

  test('both alarm rules judge the same nine batches', () => {
    expect(content.lessons.alarms.rules.map(({ verdicts }) => verdicts.length)).toEqual([9, 9])
  })

  test('the site address is a bare https origin', () => {
    expect(new URL(content.site.url).origin).toBe(content.site.url)
    expect(content.site.url).toMatch(/^https:/)
  })
})

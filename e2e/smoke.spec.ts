import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { content } from '../src/content.ts'
import { readGlobalHeaders } from '../src/lib/headers.ts'
import { watch } from './watch'

/** Runs against the local build and, after a deploy, against the live address. */
test('the page is up, with its title and no request leaving the origin', async ({ page, baseURL }) => {
  const problems = watch(page, baseURL)
  const response = await page.goto('/', { waitUntil: 'networkidle' })
  expect(response?.status()).toBe(200)
  await expect(page).toHaveTitle(`${content.person.name}, ${content.person.title}`)
  expect(problems).toEqual([])
})

test('every security header in public/_headers is sent', async ({ request }) => {
  const sent = (await request.get('/')).headers()
  for (const [name, value] of Object.entries(readGlobalHeaders(readFileSync('public/_headers', 'utf8')))) {
    expect(sent[name.toLowerCase()], name).toBe(value)
  }
})

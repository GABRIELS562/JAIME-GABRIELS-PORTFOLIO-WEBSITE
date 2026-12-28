import type { Page } from '@playwright/test'

/** Collects console errors, page errors and requests that leave the site's origin. */
export function watch(page: Page, baseURL: string | undefined): readonly string[] {
  if (!baseURL) throw new Error('baseURL is not set in the Playwright config')
  const { origin } = new URL(baseURL)
  const problems: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`error: ${error.message}`))
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) problems.push(`external: ${request.url()}`)
  })
  return problems
}

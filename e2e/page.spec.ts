import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const PHONE = { width: 360, height: 640 }
const WIDTHS = [360, 768, 1024, 1440]

/** Records console errors and any request that leaves the site's own origin. */
function watch(page: Page) {
  const problems: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => problems.push(`error: ${error.message}`))
  page.on('request', (request) => {
    const url = new URL(request.url())
    if (url.hostname !== 'localhost') problems.push(`external: ${url.href}`)
  })
  return problems
}

test('on a small phone the name, title, story and buttons fit the first screen', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/')
  const hero = page.locator('#top')
  for (const item of [
    hero.getByRole('heading', { name: 'Jaime Gabriels' }),
    hero.getByText('DevOps Engineer', { exact: true }),
    hero.getByText(/^16 years in an audited/),
    hero.getByRole('link', { name: 'GitHub' }),
  ]) {
    await expect(item).toBeInViewport({ ratio: 1 })
  }
})

for (const width of WIDTHS) {
  test(`no sideways scroll, console errors or external requests at ${width}px`, async ({ page }) => {
    const problems = watch(page)
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(problems).toEqual([])
  })
}

for (const colorScheme of ['dark', 'light'] as const) {
  test(`${colorScheme} theme follows the system and passes axe`, async ({ page }) => {
    await page.emulateMedia({ colorScheme })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme)
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations).toEqual([])
  })
}

test('a chosen theme survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to light theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('the proof numbers wait at zero, then count up to their real values', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/')
  const first = page.locator('#proof li').first()
  await expect(first.locator('[aria-hidden]')).toHaveText('0')
  await first.scrollIntoViewIfNeeded()
  await expect(first.locator('[aria-hidden]')).toHaveText('40')
})

test('printing before scrolling shows the real numbers', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/')
  const number = page.locator('#proof li').first().locator('[aria-hidden]')
  await expect(number).toHaveText('0')
  await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')))
  await expect(number).toHaveText('40')
})

test('under reduced motion the proof numbers never move', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('#proof li').first().locator('[aria-hidden]')).toHaveText('40')
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('the text and navigation are still there on a phone', async ({ page }) => {
    await page.setViewportSize(PHONE)
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Jaime Gabriels' })).toBeVisible()
    await expect(page.locator('#proof li').first()).toContainText('40')
    await expect(page.getByRole('link', { name: 'Experience' })).toBeVisible()
    await expect(page.getByRole('button')).toHaveCount(0)
  })
})

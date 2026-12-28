import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { watch } from './watch'

const PHONE = { width: 360, height: 640 }
const WIDTHS = [360, 768, 1024, 1440]

/** With reduced motion the run reaches the gate at once, so tests need no waiting. */
async function openAtGate(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('.chain').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Approve release' }).waitFor()
}

test.describe('first screen', () => {
  test('on a small phone the name, title, story, facts and button fit', async ({ page }) => {
    await page.setViewportSize(PHONE)
    await page.goto('/')
    const hero = page.locator('#top')
    for (const item of [
      hero.getByRole('heading', { name: 'Jaime Gabriels' }),
      hero.getByText('DevOps Engineer', { exact: true }),
      hero.getByText(/^I build and run the pipelines/),
      hero.getByText('Open to relocation'),
      hero.getByRole('link', { name: 'Request CV' }),
    ]) {
      await expect(item).toBeInViewport({ ratio: 1 })
    }
  })

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1280, height: 720 },
    { width: 1440, height: 900 },
  ]) {
    test(`the approve button is on the first screen at ${viewport.width}x${viewport.height}`, async ({ page }) => {
      await page.setViewportSize(viewport)
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      await expect(page.getByRole('button', { name: 'Approve release' })).toBeInViewport({ ratio: 1 })
    })
  }

  for (const width of WIDTHS) {
    test(`no sideways scroll, console errors or external requests at ${width}px`, async ({ page, baseURL }) => {
      const problems = watch(page, baseURL)
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/', { waitUntil: 'networkidle' })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(0)
      expect(problems).toEqual([])
    })
  }
})

test.describe('chain of custody', () => {
  test('approve, falsify a record, and get caught', async ({ page, baseURL }) => {
    const problems = watch(page, baseURL)
    await openAtGate(page)
    const table = page.locator('table')
    const written = table.locator('tbody tr')
    await expect(table).toBeHidden()
    await expect(written).toHaveCount(4)

    await page.getByRole('button', { name: 'Approve release' }).click()
    await page.getByRole('button', { name: 'See the record' }).click()
    await expect(table.getByText('approved by visitor')).toBeVisible()
    await expect(written).toHaveCount(7)

    await page.getByRole('button', { name: 'Change a record' }).click()
    await expect(table.getByText('skipped')).toBeVisible()
    await page.getByRole('button', { name: 'Check records' }).click()
    await expect(page.getByText('Caught. Nothing matches from Scan onwards.')).toBeVisible()
    await expect(page.locator('.recomputed:not([data-match])')).toHaveCount(4)
    // The mismatch must be visible, not only labelled: each pair of drawings differs or agrees.
    const pairs = await page.locator('.peaks').evaluateAll((all) =>
      all.map((svg) => svg.querySelector('.recorded')?.getAttribute('d') === svg.querySelector('.recomputed')?.getAttribute('d')),
    )
    expect(pairs).toEqual([true, true, true, false, false, false, false])
    expect(problems).toEqual([])
  })

  test('works from the keyboard, and rejecting stops the release', async ({ page }) => {
    await openAtGate(page)
    await page.getByRole('button', { name: 'Approve release' }).focus()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: 'Reject' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByText('Stopped. Production is unchanged.')).toBeVisible()
  })

  test('the animated run reaches the gate in a few seconds and never approves itself', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const approve = page.getByRole('button', { name: 'Approve release' })
    await approve.waitFor({ timeout: 9000 })
    await expect(page.getByText('Still waiting. It never approves itself.')).toBeVisible({ timeout: 12_000 })
    await expect(approve).toBeVisible()
    await expect(page.getByRole('listitem').filter({ hasText: 'Deploy' })).toContainText('waiting')
  })

  test('with motion, the page passes axe while the check runs, and the end is the same', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Approve release' }).click()
    await page.getByRole('button', { name: 'Change a record' }).click()
    await page.getByRole('button', { name: 'Check records' }).click()
    await expect(page.getByText('Checking each record.')).toBeVisible()
    // Hold the check half-way, so a slow machine tests the same picture.
    await page.locator('.recomputed').first().waitFor({ state: 'attached' })
    await page.evaluate(() => {
      for (const animation of document.getAnimations()) {
        animation.pause()
        animation.currentTime = 700
      }
    })
    expect((await new AxeBuilder({ page }).include('.chain').analyze()).violations).toEqual([])
    await page.evaluate(() => document.getAnimations().forEach((animation) => animation.finish()))
    await expect(page.getByText('no match')).toHaveCount(4)
    await expect(page.getByText('Caught. Nothing matches from Scan onwards.')).toBeVisible()
    for (const finding of await page.locator('.finding').all()) await expect(finding).toHaveCSS('opacity', '1')
  })

  test('a double click never answers the next question', async ({ page }) => {
    await openAtGate(page)
    await page.getByRole('button', { name: 'Reject' }).dblclick()
    await expect(page.getByText('Stopped. Production is unchanged.')).toBeVisible()
    await page.getByRole('button', { name: 'Run again' }).dblclick()
    await expect(page.getByRole('button', { name: 'Approve release' })).toBeVisible()
    await page.getByRole('button', { name: 'Approve release' }).dblclick()
    await expect(page.getByRole('button', { name: 'Change a record' })).toBeVisible()
  })

  for (const width of [320, PHONE.width]) {
    test(`the page does not move at any step on a ${width}px phone`, async ({ page }) => {
      await page.setViewportSize({ width, height: PHONE.height })
      await openAtGate(page)
      const heightOf = () => page.locator('.chain').evaluate((chain) => Math.round(chain.getBoundingClientRect().height))
      const atGate = await heightOf()
      for (const [button, message] of [
        ['Approve release', /^Released/],
        ['Change a record', /^The Scan record/],
        ['Check records', /^Caught/],
        ['Run again', /^Waiting for your/],
        ['Reject', /^Stopped/],
      ] as const) {
        await page.getByRole('button', { name: button }).click()
        await page.getByText(message).waitFor()
        expect(await heightOf(), button).toBe(atGate)
      }
    })
  }
})

test.describe('themes and accessibility', () => {
  for (const theme of ['light', 'dark'] as const) {
    test(`the ${theme} theme passes axe at the gate and after a failed check`, async ({ page }) => {
      await page.addInitScript((chosen) => localStorage.setItem('theme', chosen), theme)
      await openAtGate(page)
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      await page.getByRole('button', { name: 'Approve release' }).click()
      await page.getByRole('button', { name: 'See the record' }).click()
      await page.getByRole('button', { name: 'Change a record' }).click()
      await page.getByRole('button', { name: 'Check records' }).click()
      await page.getByText('Caught. Nothing matches from Scan onwards.').waitFor()
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations).toEqual([])
    })
  }

  test('the page starts light, and a chosen theme survives a reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.getByRole('button', { name: 'Switch to dark theme' }).click()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await expect(page.locator('meta[name=theme-color][media=all]')).toHaveAttribute('data-for', 'dark')
  })
})

test('every link on the page leads somewhere', async ({ page, request }) => {
  await page.goto('/')
  const links = await page.locator('a').evaluateAll((all) => all.map((link) => link.getAttribute('href') ?? ''))
  for (const href of new Set(links)) {
    if (href.startsWith('#')) await expect(page.locator(href), href).toHaveCount(1)
    else if (href.startsWith('/')) expect((await request.get(href)).status(), href).toBe(200)
    else expect(href).toMatch(/^(https:\/\/|mailto:)/)
  }
})

test('other sites open in a new tab, and this one stays open', async ({ page }) => {
  await page.goto('/')
  const links = await page.locator('a[href^=http]').evaluateAll((all) => all.map((link) => [link.getAttribute('target'), link.getAttribute('rel')]))
  expect(links.length).toBeGreaterThan(5)
  for (const link of links) expect(link).toEqual(['_blank', 'noopener noreferrer'])
  await expect(page.locator('a[target=_blank]:not([href^=http])')).toHaveCount(0)
})

test('scrolling reveals every section', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-reveal=pending]').first()).toBeAttached()
  // Hidden drawings are the other screen size's copy.
  for (const element of await page.locator('[data-reveal]:visible').all()) {
    await element.evaluate((node) => node.scrollIntoView({ block: 'center' }))
    await expect(element).toHaveAttribute('data-reveal', 'shown')
  }
})

test('the 404 page is finished and has no errors', async ({ page, baseURL }) => {
  const problems = watch(page, baseURL)
  await page.goto('/404.html')
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute('href', '/')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(problems).toEqual([])
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('the text and navigation are still there on a phone', async ({ page }) => {
    await page.setViewportSize(PHONE)
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Jaime Gabriels' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'What went wrong' })).toBeVisible()
    await expect(page.getByText('This demonstration needs JavaScript.')).toBeVisible()
    await expect(page.getByRole('button')).toHaveCount(0)
  })
})

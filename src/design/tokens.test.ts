import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { CHECK_MS, STEP_MS } from '../chain/useRelease'

const AA_TEXT = 4.5
const TEXT_TOKENS = ['text', 'text-muted', 'accent-text', 'signal-text', 'ok-text', 'error-text']
const BACKGROUNDS = ['bg', 'surface']

const css = readFileSync('src/design/tokens.css', 'utf8')
const [lightCss = '', darkCss = ''] = css.split(":root[data-theme='dark']")

const readColours = (block: string): Record<string, string> =>
  Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map(([, name, hex]) => [name, hex]))

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5]
    .map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [light = 0, dark = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

describe.each([
  ['dark', readColours(darkCss)],
  ['light', readColours(lightCss)],
])('%s theme', (_name, colours) => {
  const colour = (token: string): string => {
    const hex = colours[token]
    if (!hex) throw new Error(`Token --${token} is missing`)
    return hex
  }

  test.each(TEXT_TOKENS.flatMap((text) => BACKGROUNDS.map((background) => [text, background] as const)))(
    '%s on %s is readable (WCAG AA)',
    (text, background) => {
      expect(contrast(colour(text), colour(background))).toBeGreaterThanOrEqual(AA_TEXT)
    },
  )

  test('the text on the amber approval button is readable', () => {
    expect(contrast(colour('on-signal'), colour('signal'))).toBeGreaterThanOrEqual(AA_TEXT)
  })
})

test('the drawing and the code keep the same time', () => {
  expect(css).toContain(`--duration-step: ${STEP_MS}ms;`)
  expect(css).toContain(`--duration-check: ${CHECK_MS}ms;`)
})

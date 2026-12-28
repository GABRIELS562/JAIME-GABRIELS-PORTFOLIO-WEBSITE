import { expect, test } from 'vitest'
import { tracePath } from './peaks'

/** The end point of the first curve in each peak is its tip. */
const tips = (hash: string) => [...tracePath(hash).matchAll(/ ([\d.]+)S/g)].map(([, y]) => Number(y))

test('draws one peak for each of the first eight digits', () => {
  expect(tips('0123456789abcdef')).toHaveLength(8)
})

test('a larger digit gives a taller peak, and zero still shows', () => {
  const [zero = 0, seven = 0, fifteen = 0] = tips('07f00000')
  expect(zero).toBeLessThan(98)
  expect(seven).toBeLessThan(zero)
  expect(fifteen).toBeLessThan(seven)
  expect(fifteen).toBeGreaterThan(0)
})

test('different hashes give different drawings', () => {
  expect(tracePath('ab000000')).not.toBe(tracePath('ba000000'))
})

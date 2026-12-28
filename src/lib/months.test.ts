import { expect, test } from 'vitest'
import { monthsBetween } from './months'

test('counts both the first and the last month', () => {
  expect(monthsBetween('2024-04', '2024-04')).toBe(1)
  expect(monthsBetween('2008-06', '2024-03')).toBe(190)
})

test('accepts a full timestamp, which is what a build date is', () => {
  expect(monthsBetween('2025-12', '2026-12-28T10:00:00Z')).toBe(13)
})

test('refuses text that is not a date', () => {
  expect(() => monthsBetween('June', '2024-03')).toThrow('Not a YYYY-MM date')
})

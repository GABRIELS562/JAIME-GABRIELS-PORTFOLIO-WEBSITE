import { createHash } from 'node:crypto'
import { describe, expect, test } from 'vitest'
import { GENESIS, seal, tamper, verify } from './hash'
import type { Entry } from './machine'

const entries: readonly Entry[] = [
  { stage: 'commit', result: 'recorded', time: '2026-01-01T10:00:00.000Z' },
  { stage: 'build', result: 'passed', time: '2026-01-01T10:00:01.000Z' },
  { stage: 'test', result: 'passed', time: '2026-01-01T10:00:02.000Z' },
  { stage: 'scan', result: 'passed', time: '2026-01-01T10:00:03.000Z' },
]

describe('hash chain', () => {
  test('hashes are real SHA-256, checked against a separate implementation', async () => {
    const [first] = await seal(entries)
    const expected = createHash('sha256')
      .update(JSON.stringify([first?.time, 'commit', 'recorded', GENESIS]))
      .digest('hex')
    expect(first?.hash).toBe(expected)
  })

  test('each record carries the hash of the one before', async () => {
    const sealed = await seal(entries)
    expect(sealed.map(({ prev }) => prev)).toEqual([GENESIS, ...sealed.slice(0, -1).map(({ hash }) => hash)])
  })

  test('an untouched chain verifies', async () => {
    const sealed = await seal(entries)
    expect(await verify(sealed)).toEqual(sealed.map(({ hash }) => ({ hash, isMatch: true })))
  })

  test.each(entries.map((_, index) => index))('changing record %i breaks it and every later one', async (index) => {
    const sealed = await seal(entries)
    const checks = await verify(tamper(sealed, index, 'changed'))
    expect(checks.map(({ isMatch }) => isMatch)).toEqual(entries.map((_, at) => at < index))
    expect(checks[index]?.hash).not.toBe(sealed[index]?.hash)
  })
})

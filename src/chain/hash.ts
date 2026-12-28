import type { Entry } from './machine'

/** What the first record points back to. */
export const GENESIS = '0'.repeat(64)
export const SHORT_HASH = 8

/** `result` is widened to text because a tampered record can say anything. */
export type SealedEntry = Omit<Entry, 'result'> & {
  readonly result: string
  readonly prev: string
  readonly hash: string
}

type Content = Pick<SealedEntry, 'time' | 'stage' | 'result'>

export async function hashRecord({ time, stage, result }: Content, prev: string): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify([time, stage, result, prev]))
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

/** Adds hashes to a run's entries, each one covering the hash before it. */
export async function seal(entries: readonly Entry[]): Promise<readonly SealedEntry[]> {
  let sealed: readonly SealedEntry[] = []
  for (const entry of entries) {
    const prev = sealed.at(-1)?.hash ?? GENESIS
    sealed = [...sealed, { ...entry, prev, hash: await hashRecord(entry, prev) }]
  }
  return sealed
}

/** `hash` is what the record's hash should be, given everything before it. */
export type Check = { readonly isMatch: boolean; readonly hash: string }

/**
 * Recomputes the chain from the first record. Each hash is built on the
 * recomputed one before it, so a changed record fails and so does every
 * record after it.
 */
export async function verify(records: readonly SealedEntry[]): Promise<readonly Check[]> {
  let prev = GENESIS
  let checks: readonly Check[] = []
  for (const record of records) {
    const hash = await hashRecord(record, prev)
    checks = [...checks, { hash, isMatch: hash === record.hash && prev === record.prev }]
    prev = hash
  }
  return checks
}

export const tamper = (records: readonly SealedEntry[], index: number, result: string): readonly SealedEntry[] =>
  records.map((record, at) => (at === index ? { ...record, result } : record))

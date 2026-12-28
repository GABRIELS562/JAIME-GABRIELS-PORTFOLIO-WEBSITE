import { SHORT_HASH } from './hash.ts'

/** The drawing is a square of this size, stretched to fit its column. */
export const TRACE_SIZE = 100
const BASELINE = 98
const LOWEST = 4 // so that a zero can still be seen
const HIGHEST = 90
const MAX_DIGIT = 15
const PITCH = TRACE_SIZE / SHORT_HASH
const SHOULDER = PITCH / 5

/** One peak for each of the first eight digits of a hash, as tall as the digit is large. */
export function tracePath(hash: string): string {
  const peaks = [...hash.slice(0, SHORT_HASH)].map((digit, index) => {
    const centre = (index + 0.5) * PITCH
    const top = BASELINE - LOWEST - (parseInt(digit, 16) / MAX_DIGIT) * (HIGHEST - LOWEST)
    const [start, end] = [centre - PITCH / 2, centre + PITCH / 2]
    return `C${centre - SHOULDER} ${BASELINE} ${start + SHOULDER * 1.5} ${top} ${centre} ${top}S${centre + SHOULDER} ${BASELINE} ${end} ${BASELINE}`
  })
  return `M0 ${BASELINE}${peaks.join('')}`
}

export const FLAT_PATH = `M0 ${BASELINE}H${TRACE_SIZE}`

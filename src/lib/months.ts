const MONTHS_IN_YEAR = 12

/** Whole months from one `YYYY-MM` (or longer ISO date) to another, counting both ends. */
export function monthsBetween(from: string, to: string): number {
  const count = (date: string): number => {
    const [year, month] = date.split('-').map(Number)
    if (!year || !month) throw new Error(`Not a YYYY-MM date: ${date}`)
    return year * MONTHS_IN_YEAR + month
  }
  return count(to) - count(from) + 1
}

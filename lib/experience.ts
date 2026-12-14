/**
 * Experience timeline helpers.
 * Entries are sorted from the data itself (newest first) so the order never
 * depends on how items were typed in.
 * TODO (owner): add entries after 2023 to lib/constants.ts → EXPERIENCE_TIMELINE.
 */

/** Parses "2020 - 2021", "2019 – Present", "2022" → [startYear, endYear]. */
export function parsePeriod(period: string): [number, number] {
  const text = String(period || '')
  const years = (text.match(/\d{4}/g) || []).map(Number)
  const start = years[0] ?? 0
  const open = /present|current|now|ongoing/i.test(text)
  const end = open ? 9999 : years[years.length - 1] ?? start
  return [start, end]
}

export function sortExperience<T extends { period: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const [aStart, aEnd] = parsePeriod(a.period)
    const [bStart, bEnd] = parsePeriod(b.period)
    return bEnd - aEnd || bStart - aStart
  })
}

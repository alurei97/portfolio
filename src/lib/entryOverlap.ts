import type { Entry } from '../data/types'

export function getCurrentMonth(): string {
  const now = new Date()
  return `${String(now.getFullYear())}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function getEntryRange(entry: Entry, today: string): [number, number] | null {
  if (!entry.start && entry.status !== 'ongoing') {
    return null
  }

  const start = entry.start ?? today
  const end =
    entry.status === 'ongoing'
      ? today
      : entry.end ?? (entry.status === 'planned' ? entry.start ?? today : null)

  if (!end) {
    return null
  }

  return [Number(start.replace('-', '')), Number(end.replace('-', ''))]
}

export function findOverlappingEntries(
  entry: Entry,
  entries: Entry[],
  today: string,
): Entry[] {
  const range = getEntryRange(entry, today)
  if (!range) {
    return []
  }

  return entries.filter((candidate) => {
    if (candidate.id === entry.id) {
      return false
    }
    const candidateRange = getEntryRange(candidate, today)
    return (
      candidateRange !== null &&
      range[0] <= candidateRange[1] &&
      candidateRange[0] <= range[1]
    )
  })
}

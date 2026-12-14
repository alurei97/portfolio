import type { Entry, EntryType, Status } from '../data/types'
import { monthsBetween } from './timeline'

const typeOrder: Record<EntryType, number> = {
  campaign: 0,
  sidequest: 1,
  training: 2,
}

const statusOrder: Record<Status, number> = {
  planned: 0,
  ongoing: 1,
  done: 2,
}

const titleCollator = new Intl.Collator('en')

function currentMonth(): string {
  const now = new Date()
  return `${String(now.getFullYear())}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

function compareTieBreakers(a: Entry, b: Entry): number {
  return (
    typeOrder[a.type] - typeOrder[b.type] ||
    titleCollator.compare(a.title.en, b.title.en) ||
    a.id.localeCompare(b.id, 'en')
  )
}

function getStart(entry: Entry): string {
  if (!entry.start) {
    throw new Error(`Entry "${entry.id}" must have a start month.`)
  }
  return entry.start
}

function getEnd(entry: Entry, today: string): string {
  if (entry.status === 'ongoing') {
    return today
  }
  if (!entry.end) {
    throw new Error(`Done entry "${entry.id}" must have an end month.`)
  }
  return entry.end
}

export function orderEntries(
  entries: readonly Entry[],
  today = currentMonth(),
): Entry[] {
  for (const entry of entries) {
    if (entry.status !== 'planned' && !entry.start) {
      throw new Error(`Entry "${entry.id}" must have a start month.`)
    }
    if (entry.status === 'done' && !entry.end) {
      throw new Error(`Done entry "${entry.id}" must have an end month.`)
    }
  }

  return [...entries].sort((a, b) => {
    const statusDifference = statusOrder[a.status] - statusOrder[b.status]
    if (statusDifference) {
      return statusDifference
    }

    if (a.status === 'planned' && b.status === 'planned') {
      const undatedOrder = Number(!a.start) - Number(!b.start)
      return (
        undatedOrder ||
        (b.start ?? '').localeCompare(a.start ?? '') ||
        compareTieBreakers(a, b)
      )
    }

    const aStart = getStart(a)
    const bStart = getStart(b)
    const aEnd = getEnd(a, today)
    const bEnd = getEnd(b, today)
    const aDuration = monthsBetween(aStart, aEnd)
    const bDuration = monthsBetween(bStart, bEnd)

    return (
      bEnd.localeCompare(aEnd) ||
      typeOrder[a.type] - typeOrder[b.type] ||
      bDuration - aDuration ||
      bStart.localeCompare(aStart) ||
      compareTieBreakers(a, b)
    )
  })
}

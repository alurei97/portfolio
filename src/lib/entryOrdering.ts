import type { Entry, EntryType } from '../data/types'

const typeOrder: Record<EntryType, number> = {
  campaign: 0,
  sidequest: 1,
  training: 2,
}

const titleCollator = new Intl.Collator('en')

export function orderEntries(entries: readonly Entry[]): Entry[] {
  for (const entry of entries) {
    if (entry.status !== 'planned' && !entry.start) {
      throw new Error(`Entry "${entry.id}" must have a start month.`)
    }
    if (entry.status === 'done' && !entry.end) {
      throw new Error(`Done entry "${entry.id}" must have an end month.`)
    }
  }

  return [...entries].sort((a, b) => {
    const plannedOrder =
      Number(b.status === 'planned') - Number(a.status === 'planned')
    const startOrder = (b.start ?? '').localeCompare(a.start ?? '')
    const ongoingOrder =
      Number(b.status === 'ongoing') - Number(a.status === 'ongoing')
    const aEnd = a.end ?? a.start ?? ''
    const bEnd = b.end ?? b.start ?? ''

    return (
      plannedOrder ||
      startOrder ||
      ongoingOrder ||
      bEnd.localeCompare(aEnd) ||
      typeOrder[a.type] - typeOrder[b.type] ||
      titleCollator.compare(a.title.en, b.title.en) ||
      a.id.localeCompare(b.id, 'en')
    )
  })
}

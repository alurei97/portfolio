import type { Entry } from '../../data/types'
import { layoutLane } from '../../lib/timeline'
import { TimelineCard } from '../TimelineCard'

interface TimelineLaneProps {
  entries: Entry[]
  height: number
  label: string
  maxDate: string
  selectedEntryId: string | null
  onSelectEntry: (id: string) => void
  today: string
}

export function TimelineLane({
  entries,
  height,
  label,
  maxDate,
  selectedEntryId,
  onSelectEntry,
  today,
}: TimelineLaneProps) {
  const items = layoutLane(entries, { maxDate, today })

  return (
    <section className="relative z-10 min-w-40" aria-label={label}>
      <h2 className="sticky top-0 z-30 -mx-1.5 h-10 bg-page-bg px-1.5 pt-2 pb-0.5 text-sm font-semibold">
        {label}
      </h2>
      <div className="relative" style={{ height }}>
        {items.map((item) => (
          <TimelineCard
            key={item.entry.id}
            item={item}
            isSelected={item.entry.id === selectedEntryId}
            isDimmed={selectedEntryId !== null && item.entry.id !== selectedEntryId}
            onSelect={onSelectEntry}
          />
        ))}
      </div>
    </section>
  )
}

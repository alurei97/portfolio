import { useLanguage } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import type { EntryType } from '../../data/types'
import {
  getTimelineRange,
  TIMELINE_MONTH_SCALE,
} from '../../lib/timeline'
import { TimelineLane } from '../TimelineLane'

const laneTypes: EntryType[] = ['campaign', 'sidequest', 'training']

interface TimelineProps {
  selectedEntryId: string | null
  onSelectEntry: (id: string) => void
}

function getTodayMonth(): string {
  const now = new Date()
  return `${String(now.getFullYear())}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function Timeline({ selectedEntryId, onSelectEntry }: TimelineProps) {
  const { t } = useLanguage()
  const today = getTodayMonth()
  const range = getTimelineRange(entries, today)
  const monthGuideTops = Array.from(
    { length: Math.floor(range.height / TIMELINE_MONTH_SCALE) },
    (_, index) => index * TIMELINE_MONTH_SCALE,
  )
  const yearGuideTops = new Set(range.years.map(({ top }) => top))

  return (
    <section
      className="relative mt-6 hidden min-w-136 grid-cols-[34px_repeat(3,minmax(160px,1fr))] gap-2.5 pb-4 md:grid"
      aria-label={t('timeline.label')}
    >
      <div aria-hidden="true" className="relative z-10">
        <div className="h-10" />
        <div
          className="relative text-xs text-muted-text"
          style={{ height: range.height }}
        >
          {range.years.map(({ year, top }) => (
            <span
              className="absolute right-0 border-t border-border pr-2 pt-1"
              key={year}
              style={{ top, width: 34 }}
            >
              {year}
            </span>
          ))}
        </div>
      </div>
      {laneTypes.map((type) => (
        <TimelineLane
          key={type}
          entries={entries.filter((entry) => entry.type === type)}
          height={range.height}
          label={t(`timeline.lanes.${type}`)}
          maxDate={range.maxDate}
          selectedEntryId={selectedEntryId}
          onSelectEntry={onSelectEntry}
          today={today}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 left-11 z-0"
        style={{ height: range.height }}
      >
        {range.years.map(({ year, top }) => (
          <span
            key={year}
            className="absolute right-0 left-0 border-t border-border"
            style={{ top }}
          />
        ))}
        {monthGuideTops.map(
          (top) =>
            !yearGuideTops.has(top) && (
              <span
                key={top}
                className="absolute right-0 left-0 border-t border-dotted border-border/50"
                style={{ top }}
              />
            ),
        )}
      </div>
    </section>
  )
}

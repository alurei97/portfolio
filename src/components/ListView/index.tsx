import { useLanguage } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import type { Entry } from '../../data/types'
import { orderEntries } from '../../lib/entryOrdering'
import { ListEntryCard } from '../ListEntryCard'

type ListViewProps =
  | {
      variant: 'mobile'
      selectedEntryId: string | null
      onSelectEntry: (id: string) => void
    }
  | {
      variant?: 'desktop'
      selectedEntryId: string | null
      onSelectEntry: (id: string) => void
    }

function getYear(entry: Entry): string {
  if (entry.status === 'planned') {
    return entry.start?.slice(0, 4) ?? 'undated'
  }
  return (
    (entry.status === 'ongoing' ? getCurrentYear() : entry.end?.slice(0, 4)) ??
    'undated'
  )
}

function getCurrentYear(): string {
  return String(new Date().getFullYear())
}

export function ListView(props: ListViewProps) {
  const isMobile = props.variant === 'mobile'
  const { selectedEntryId } = props
  const { t } = useLanguage()
  const grouped = new Map<string, Entry[]>()

  const sortedEntries = orderEntries(entries)

  sortedEntries.forEach((entry) => {
    const year = getYear(entry)
    grouped.set(year, [...(grouped.get(year) ?? []), entry])
  })

  return (
    <div
      {...(isMobile ? {} : { 'data-list-scroll': '' })}
      role="region"
      aria-label={t('timeline.list.label')}
      className="min-w-0 space-y-5 pb-4"
    >
      {[...grouped.entries()].map(([year, yearEntries]) => (
        <section
          key={year}
          aria-labelledby={`${isMobile ? 'mobile-' : ''}year-${year}`}
        >
          <h2
            id={`${isMobile ? 'mobile-' : ''}year-${year}`}
            className="mb-2 text-sm font-semibold text-muted-text"
          >
            {year === 'undated' ? t('timeline.list.undated') : year}
          </h2>
          <div className="space-y-2" role={isMobile ? 'list' : undefined}>
            {yearEntries.map((entry) => (
              <ListEntryCard
                key={entry.id}
                entry={entry}
                isMobile={isMobile}
                isSelected={entry.id === selectedEntryId}
                onSelectEntry={props.onSelectEntry}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

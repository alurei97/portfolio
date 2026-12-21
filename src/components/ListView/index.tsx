import { useLanguage } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import type { Entry } from '../../data/types'
import { orderEntries } from '../../lib/entryOrdering'
import { formatEntryDateRange } from '../../lib/timeline'

const typeDetails = {
  campaign: {
    border: 'border-l-campaign',
    text: 'text-campaign-foreground',
  },
  sidequest: {
    border: 'border-l-sidequest',
    text: 'text-sidequest-foreground',
  },
  training: {
    border: 'border-l-training',
    text: 'text-training-foreground',
  },
} as const

const rowClassName = [
  'min-h-20 w-full rounded-lg border border-l-4 bg-card-bg p-3 text-left ring-text',
  'focus-visible:outline-3 focus-visible:outline-offset-2',
  'focus-visible:outline-training-foreground',
  'aria-pressed:ring-2 aria-pressed:ring-inset',
].join(' ')

interface ListViewProps {
  selectedEntryId: string | null
  onSelectEntry: (id: string) => void
}

function getYear(entry: Entry): string {
  if (entry.status === 'planned') {
    return entry.start?.slice(0, 4) ?? 'undated'
  }
  return (entry.status === 'ongoing' ? getCurrentYear() : entry.end?.slice(0, 4)) ?? 'undated'
}

function getCurrentYear(): string {
  return String(new Date().getFullYear())
}

export function ListView({
  selectedEntryId,
  onSelectEntry,
}: ListViewProps) {
  const { locale, t } = useLanguage()
  const grouped = new Map<string, Entry[]>()

  const sortedEntries = orderEntries(entries)

  sortedEntries.forEach((entry) => {
    const year = getYear(entry)
    grouped.set(year, [...(grouped.get(year) ?? []), entry])
  })

  return (
    <div
      data-list-scroll
      aria-label={t('timeline.list.label')}
      className="min-w-0 space-y-5 pb-4"
    >
      {[...grouped.entries()].map(([year, yearEntries]) => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <h2
            id={`year-${year}`}
            className="mb-2 text-sm font-semibold text-muted-text"
          >
            {year === 'undated' ? t('timeline.list.undated') : year}
          </h2>
          <div className="space-y-2">
            {yearEntries.map((entry) => {
              const details = typeDetails[entry.type]
              const dateRange = formatEntryDateRange(
                entry,
                locale,
                t('entry.status.ongoing'),
              )
              const isSelected = entry.id === selectedEntryId

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-selection-controls
                  data-list-card
                  aria-pressed={isSelected}
                  onClick={() => {
                    onSelectEntry(entry.id)
                  }}
                  className={`${rowClassName} border-border ${details.border}`}
                >
                  <span className={`text-xs font-semibold uppercase ${details.text}`}>
                    {entry.type === 'campaign'
                      ? '●'
                      : entry.type === 'sidequest'
                        ? '◆'
                        : '▲'}{' '}
                    {t(`entry.type.${entry.type}`)}
                  </span>
                  <span className="mt-1 block font-semibold">
                    {entry.title[locale]}
                  </span>
                  <span className="mt-1 block line-clamp-2 text-sm italic text-muted-text">
                    {entry.cardSummary?.[locale] ?? entry.tagline[locale]}
                  </span>
                  {dateRange && (
                    <span className="mt-1 block text-xs text-muted-text">
                      {dateRange}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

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

const mobileRowClassName =
  'min-h-20 rounded-lg border border-l-4 bg-card-bg p-3 text-left'

const durationPillClassName =
  'mt-2 inline-flex w-fit rounded-full border border-border px-2 py-1 text-xs text-muted-text'

type ListViewProps =
  | { variant: 'mobile' }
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
  const selectedEntryId = isMobile ? null : props.selectedEntryId
  const { locale, t } = useLanguage()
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
            {yearEntries.map((entry) => {
              const details = typeDetails[entry.type]
              const dateRange = formatEntryDateRange(
                entry,
                locale,
                t('entry.status.ongoing'),
              )
              const isSelected = entry.id === selectedEntryId
              const description = isMobile
                ? entry.tagline[locale]
                : (entry.cardSummary?.[locale] ?? entry.tagline[locale])
              const dateRangeClassName = isMobile
                ? durationPillClassName
                : 'mt-1 block text-xs text-muted-text'
              const cardContent = (
                <>
                  <span
                    className={`text-xs font-semibold uppercase ${details.text}`}
                  >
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
                    {description}
                  </span>
                  {dateRange && (
                    <span className={dateRangeClassName}>{dateRange}</span>
                  )}
                </>
              )

              if (isMobile) {
                return (
                  <article
                    key={entry.id}
                    role="listitem"
                    className={`${mobileRowClassName} border-border ${details.border}`}
                  >
                    {cardContent}
                  </article>
                )
              }

              return (
                <button
                  key={entry.id}
                  type="button"
                  data-selection-controls
                  data-list-card
                  aria-pressed={isSelected}
                  onClick={() => {
                    props.onSelectEntry(entry.id)
                  }}
                  className={`${rowClassName} border-border ${details.border}`}
                >
                  {cardContent}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

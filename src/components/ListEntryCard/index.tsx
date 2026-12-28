import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { formatEntryDateRange } from '../../lib/timeline'
import { EntryDatePill } from '../EntryDatePill'

const typeDetails = {
  campaign: {
    border: 'border-l-campaign',
    text: 'text-campaign-foreground',
    icon: '●',
  },
  sidequest: {
    border: 'border-l-sidequest',
    text: 'text-sidequest-foreground',
    icon: '◆',
  },
  training: {
    border: 'border-l-training',
    text: 'text-training-foreground',
    icon: '▲',
  },
} as const

const rowClassName = [
  'min-h-20 w-full rounded-lg border border-l-4 bg-card-bg p-3 text-left ring-text',
  'focus-visible:outline-3 focus-visible:outline-offset-2',
  'focus-visible:outline-training-foreground',
  'aria-pressed:ring-2 aria-pressed:ring-inset',
].join(' ')

interface ListEntryCardProps {
  entry: Entry
  isMobile: boolean
  isSelected: boolean
  onSelectEntry: (id: string) => void
}

export function ListEntryCard({
  entry,
  isMobile,
  isSelected,
  onSelectEntry,
}: ListEntryCardProps) {
  const { locale, t } = useLanguage()
  const details = typeDetails[entry.type]
  const dateRange = formatEntryDateRange(
    entry,
    locale,
    t('entry.status.ongoing'),
  )
  const description = isMobile
    ? entry.tagline[locale]
    : (entry.cardSummary?.[locale] ?? entry.tagline[locale])

  const card = (
    <button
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
        {details.icon} {t(`entry.type.${entry.type}`)}
      </span>
      <span className="mt-1 block font-semibold wrap-anywhere">
        {entry.title[locale]}
      </span>
      <span className="mt-1 block line-clamp-2 text-sm italic text-muted-text">
        {description}
      </span>
      {dateRange && <EntryDatePill dateRange={dateRange} />}
    </button>
  )

  return isMobile ? <div role="listitem">{card}</div> : card
}

import type { CSSProperties } from 'react'
import type { EntryType } from '../../data/types'
import {
  formatEntryDateRange,
  TIMELINE_CARD_GAP,
  parseCardTitle,
  type TimelineLayoutItem,
} from '../../lib/timeline'
import { useLanguage } from '../../context/LanguageContext'

const solidClassNames: Record<EntryType, string> = {
  campaign: 'bg-campaign',
  sidequest: 'bg-sidequest',
  training: 'bg-training',
}

const dimmedSolidClassNames: Record<EntryType, string> = {
  campaign: 'bg-campaign-dim text-campaign-dim-text',
  sidequest: 'bg-sidequest-dim text-sidequest-dim-text',
  training: 'bg-training-dim text-training-dim-text',
}

const outlinedClassNames: Record<EntryType, string> = {
  campaign: 'bg-page-bg text-campaign-foreground',
  sidequest: 'bg-page-bg text-sidequest-foreground',
  training: 'bg-page-bg text-training-foreground',
}

const borderClassNames: Record<EntryType, string> = {
  campaign: 'border-campaign-foreground',
  sidequest: 'border-sidequest-foreground',
  training: 'border-training-foreground',
}

const dimmedBorderClassNames: Record<EntryType, string> = {
  campaign: 'border-campaign-foreground/70',
  sidequest: 'border-sidequest-foreground/70',
  training: 'border-training-foreground/70',
}

interface TimelineCardProps {
  item: TimelineLayoutItem
  isSelected: boolean
  isDimmed: boolean
  onSelect: (id: string) => void
}

export function TimelineCard({
  item,
  isSelected,
  isDimmed,
  onSelect,
}: TimelineCardProps) {
  const { locale, t } = useLanguage()
  const { entry } = item
  const isPlanned = entry.status === 'planned'
  const isOngoing = entry.status === 'ongoing'
  const isTall = item.height > 120
  const hasCompactMeta = item.durationMonths >= 2 && item.height >= 66
  const cardTitle = entry.cardTitle?.[locale] ?? entry.title[locale]
  const cardSummary = entry.cardSummary?.[locale] ?? entry.tagline[locale]
  const parsedCardTitle = parseCardTitle(cardTitle)
  const dateRange = formatEntryDateRange(
    entry,
    locale,
    t('entry.status.ongoing'),
  )
  const subLaneWidth = 100 / item.subLaneCount
  const leftInset = item.subLane > 0 ? TIMELINE_CARD_GAP / 2 : 0
  const rightInset =
    item.subLane < item.subLaneCount - 1 ? TIMELINE_CARD_GAP / 2 : 0
  const position: CSSProperties = {
    top: item.top,
    left: `calc(${String(item.subLane * subLaneWidth)}% + ${String(leftInset)}px)`,
    width: `calc(${String(subLaneWidth)}% - ${String(leftInset + rightInset)}px)`,
    height: item.height,
  }
  const outlinedBorder = isDimmed
    ? dimmedBorderClassNames[entry.type]
    : borderClassNames[entry.type]
  const colorClassName =
    isPlanned || isOngoing
      ? `${isPlanned ? 'border border-dashed' : 'border-2'} ${outlinedBorder} ${outlinedClassNames[entry.type]}`
      : isDimmed
        ? dimmedSolidClassNames[entry.type]
        : `${solidClassNames[entry.type]} text-onfill-text`
  const titleClassName =
    item.height <= 36
      ? 'block truncate'
      : isTall
        ? 'block'
        : hasCompactMeta
          ? 'block'
          : 'flex h-full items-center'
  const contentClassName = isTall
    ? 'flex h-full flex-col justify-center py-1'
    : hasCompactMeta
      ? 'flex h-full flex-col justify-center'
      : 'flex h-full items-center'
  const selectionClassName = isSelected
    ? 'z-20 ring-2 ring-inset ring-text'
    : 'ring-1 ring-inset ring-page-bg'
  const verticalPaddingClassName = item.height <= 36 ? 'py-0' : 'py-2'

  return (
    <button
      type="button"
      data-timeline-card
      aria-pressed={isSelected}
      onClick={() => {
        onSelect(entry.id)
      }}
      title={item.subLaneCount > 1 ? entry.title[locale] : undefined}
      className={`absolute block overflow-hidden rounded-lg px-2.5 ${verticalPaddingClassName} text-left
        focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-training-foreground
        ${selectionClassName} ${colorClassName}`}
      style={position}
    >
      <div className={contentClassName}>
        <span
          className={`${titleClassName} whitespace-pre-line font-bold leading-tight wrap-anywhere`}
        >
          {parsedCardTitle}
        </span>
        {hasCompactMeta && !isTall && (
          <>
            {item.height >= 66 && entry.org && (
              <span className="mt-0.5 block truncate text-[11px] leading-tight">
                {entry.org[locale]}
              </span>
            )}
            {dateRange && (
              <span className="mt-0.5 block truncate text-[10px] leading-tight">
                {dateRange}
              </span>
            )}
          </>
        )}
        {isTall && (
          <>
            {entry.org && (
              <span className="mt-1 block text-[11px] leading-tight">
                {entry.org[locale]}
              </span>
            )}
            {dateRange && (
              <span className="mt-0.5 block text-[11px] leading-tight">
                {dateRange}
              </span>
            )}
            <span className="mt-1 block text-xs leading-relaxed">
              <span className="italic">{cardSummary}</span>
            </span>
          </>
        )}
      </div>
    </button>
  )
}

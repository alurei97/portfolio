import type { CSSProperties } from 'react'
import type { EntryType } from '../../data/types'
import {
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

const plannedClassNames: Record<EntryType, string> = {
  campaign: 'border-campaign-foreground bg-page-bg text-campaign-foreground',
  sidequest: 'border-sidequest-foreground bg-page-bg text-sidequest-foreground',
  training: 'border-training-foreground bg-page-bg text-training-foreground',
}

const ongoingClassNames: Record<EntryType, string> = {
  campaign:
    'border-2 border-campaign-foreground bg-page-bg text-campaign-foreground',
  sidequest:
    'border-2 border-sidequest-foreground bg-page-bg text-sidequest-foreground',
  training:
    'border-2 border-training-foreground bg-page-bg text-training-foreground',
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
  const { locale } = useLanguage()
  const { entry } = item
  const isPlanned = entry.status === 'planned'
  const isOngoing = entry.status === 'ongoing'
  const isTall = item.height > 120
  const cardTitle = entry.cardTitle?.[locale] ?? entry.title[locale]
  const cardSummary = entry.cardSummary?.[locale] ?? entry.tagline[locale]
  const parsedCardTitle = parseCardTitle(cardTitle)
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
  const colorClassName = isPlanned
    ? `border border-dashed ${plannedClassNames[entry.type]}`
    : isOngoing
      ? ongoingClassNames[entry.type]
      : `${solidClassNames[entry.type]} text-onfill-text`
  const titleClassName = isTall
    ? 'sticky top-0 block'
    : 'flex h-full items-center'
  const selectionClassName = isSelected
    ? 'z-20 ring-2 ring-text ring-offset-2 ring-offset-page-bg'
    : 'ring-1 ring-inset ring-page-bg'

  return (
    <button
      type="button"
      data-timeline-card
      aria-pressed={isSelected}
      onClick={() => {
        onSelect(entry.id)
      }}
      title={item.subLaneCount > 1 ? entry.title[locale] : undefined}
      className={`absolute block overflow-hidden rounded-lg px-2.5 py-2 text-left
        focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-training-foreground
        ${selectionClassName} ${isDimmed ? 'opacity-70' : ''} ${colorClassName}`}
      style={position}
    >
      <span
        className={`${titleClassName} whitespace-pre-line font-bold leading-tight`}
      >
        {parsedCardTitle}
      </span>
      {isTall && (
        <span className="mt-1 block text-xs leading-relaxed">
          {cardSummary}
        </span>
      )}
    </button>
  )
}

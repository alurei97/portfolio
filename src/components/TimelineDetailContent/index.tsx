import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { findOverlappingEntries, getCurrentMonth } from '../../lib/entryOverlap'
import { formatEntryDateRange } from '../../lib/timeline'
import { EntryDatePill } from '../EntryDatePill'
import { ScreenshotGallery } from '../ScreenshotGallery'

interface TimelineDetailContentProps {
  entry: Entry
  entries: Entry[]
  onSelectEntry: (id: string) => void
  headingId?: string
}

const overlapButtonClassName = [
  'rounded-full bg-detail-pill px-2 py-1 text-xs font-semibold text-detail-summary',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text',
  'max-w-full wrap-anywhere',
].join(' ')

export function TimelineDetailContent({
  entry,
  entries,
  onSelectEntry,
  headingId = 'timeline-detail-title',
}: TimelineDetailContentProps) {
  const { locale, t } = useLanguage()
  const dateRange = formatEntryDateRange(
    entry,
    locale,
    t('entry.status.ongoing'),
  )
  const overlappingEntries = findOverlappingEntries(
    entry,
    entries,
    getCurrentMonth(),
  )

  const typeDetails = {
    campaign: { icon: '●', className: 'text-campaign-foreground' },
    sidequest: { icon: '◆', className: 'text-sidequest-foreground' },
    training: { icon: '▲', className: 'text-training-foreground' },
  }[entry.type]

  return (
    <>
      {overlappingEntries.length > 0 && (
        <div
          className="mb-3"
          data-selection-controls
          aria-label={t('entry.detail.sameTime')}
        >
          <p className="mb-1.5 text-xs font-semibold text-detail-summary">
            {t('entry.detail.sameTime')}
          </p>
          <div className="flex flex-wrap gap-2">
            {overlappingEntries.map((overlap) => (
              <button
                key={overlap.id}
                type="button"
                aria-label={`${t('entry.detail.sameTime')} ${overlap.title[locale]}`}
                onClick={(event) => {
                  event.stopPropagation()
                  onSelectEntry(overlap.id)
                }}
                className={overlapButtonClassName}
              >
                {overlap.cardTitle?.[locale] ?? overlap.title[locale]}
              </button>
            ))}
          </div>
        </div>
      )}
      <p
        className={`mt-1 text-[11px] font-semibold uppercase tracking-wide ${typeDetails.className}`}
      >
        <span aria-hidden="true">{typeDetails.icon} </span>
        {t(`entry.type.${entry.type}`)}
      </p>
      <h2 id={headingId} className="mt-1 text-lg leading-tight font-semibold wrap-anywhere">
        {entry.title[locale]}
      </h2>
      {entry.org && (
        <p className="mt-0.5 text-sm leading-tight text-muted-text">
          {entry.org[locale]}
        </p>
      )}
      {dateRange && <EntryDatePill dateRange={dateRange} />}
      <p className="mt-3 border-l-2 border-border pl-3 text-sm leading-5 font-serif italic">
        {entry.tagline[locale]}
      </p>
      {/* entry.summary remains in the data model for a later layout. */}
      {entry.highlights[locale].length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">
            {t('entry.detail.highlights')}
          </h3>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-[1.35]">
            {entry.highlights[locale].map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}
      {entry.tech.legendary.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">
            {t('entry.detail.legendary')}
          </h3>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {entry.tech.legendary.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-campaign-foreground/70 px-2 py-1 text-xs text-campaign-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      )}
      {entry.tech.common.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">{t('entry.detail.common')}</h3>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {entry.tech.common.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-page-bg px-2 py-1 text-xs text-muted-text"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      )}
      {entry.screenshots && entry.screenshots.length > 0 && (
        <ScreenshotGallery screenshots={entry.screenshots} />
      )}
    </>
  )
}

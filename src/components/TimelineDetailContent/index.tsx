import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { findOverlappingEntries, getCurrentMonth } from '../../lib/entryOverlap'

interface TimelineDetailContentProps {
  entry: Entry
  entries: Entry[]
  onSelectEntry: (id: string) => void
}

function formatMonth(month: string, locale: 'en' | 'es') {
  const [year, monthNumber] = month.split('-').map(Number)
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, monthNumber - 1))
}

function formatDateRange(entry: Entry, locale: 'en' | 'es', present: string) {
  if (entry.status === 'planned') {
    return entry.start ? `${formatMonth(entry.start, locale)} — ...` : null
  }
  if (entry.status === 'ongoing') {
    return entry.start ? `${formatMonth(entry.start, locale)} — ${present}` : present
  }
  if (entry.start && entry.end) {
    return `${formatMonth(entry.start, locale)} — ${formatMonth(entry.end, locale)}`
  }
  return null
}

export function TimelineDetailContent({
  entry,
  entries,
  onSelectEntry,
}: TimelineDetailContentProps) {
  const { locale, t } = useLanguage()
  const dateRange = formatDateRange(entry, locale, t('entry.status.ongoing'))
  const overlappingEntries = findOverlappingEntries(entry, entries, getCurrentMonth())
  const typeDetails = {
    campaign: { icon: '●', className: 'text-campaign' },
    sidequest: { icon: '◆', className: 'text-sidequest' },
    training: { icon: '▲', className: 'text-training' },
  }[entry.type]

  return (
    <>
      {overlappingEntries.length > 0 && (
        <div className="mb-3" aria-label={t('entry.detail.sameTime')}>
          <p className="mb-1.5 text-xs font-semibold text-detail-summary">
            {t('entry.detail.sameTime')}
          </p>
          <div className="flex flex-wrap gap-2">
            {overlappingEntries.map((overlap) => (
              <a
                key={overlap.id}
                href={`#${overlap.id}`}
                onClick={() => {
                  onSelectEntry(overlap.id)
                }}
                className="inline-flex p-0.5 items-center rounded-full bg-detail-pill px-2.5 text-xs font-semibold text-detail-summary"
              >
                {overlap.cardTitle?.[locale] ?? overlap.title[locale]}
              </a>
            ))}
          </div>
        </div>
      )}      
      <p className={`mt-1 text-[11px] font-semibold uppercase tracking-wide ${typeDetails.className}`}>
        <span aria-hidden="true">{typeDetails.icon} </span>
        {t(`entry.type.${entry.type}`)}
      </p>
      <h2 id="timeline-detail-title" className="mt-1 text-lg leading-tight font-semibold">
        {entry.title[locale]}
      </h2>
      {entry.org && <p className="mt-0.5 text-sm leading-tight text-muted-text">{entry.org[locale]}</p>}
      {dateRange && <p className="mt-0.5 text-xs text-muted-text">{dateRange}</p>}
      <p className="mt-3 border-l-2 border-border pl-3 text-sm leading-5 font-serif italic">
        {entry.tagline[locale]}
      </p>
      {/* entry.summary remains in the data model for a later layout. */}
      {entry.highlights[locale].length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">{t('entry.detail.highlights')}</h3>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-[1.35]">
            {entry.highlights[locale].map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}
      {entry.tech.legendary.length > 0 && (
        <section className="mt-4">
          <h3 className="text-sm font-semibold">{t('entry.detail.legendary')}</h3>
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
              <li key={tech} className="rounded-full border border-border bg-page-bg px-2 py-1 text-xs text-muted-text">
                {tech}
              </li>
            ))}
          </ul>
        </section>
      )}
      {entry.screenshots && entry.screenshots.length > 0 && (
        <div className="mt-4 grid gap-2">
          {entry.screenshots.map((screenshot) => (
            <img
              key={screenshot.src}
              src={screenshot.src}
              alt={screenshot.alt[locale]}
              width={screenshot.w}
              height={screenshot.h}
              className="h-auto w-full rounded-lg"
            />
          ))}
        </div>
      )}
    </>
  )
}

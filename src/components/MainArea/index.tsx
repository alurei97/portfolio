import { useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import { useEntrySelection } from '../../hooks/useEntrySelection'
import { useTimelineAutoPan } from '../../hooks/useTimelineAutoPan'
import { orderEntries } from '../../lib/entryOrdering'
import { Timeline } from '../Timeline'
import { TimelineDetail } from '../TimelineDetail'

export function MainArea() {
  const { t } = useLanguage()
  const { selectedEntryId, selectEntry } = useEntrySelection()
  const timelineContainerRef = useRef<HTMLDivElement>(null)
  useTimelineAutoPan(selectedEntryId, timelineContainerRef)
  const selectedEntry = entries.find((entry) => entry.id === selectedEntryId)
  const orderedEntries = selectedEntry ? orderEntries(entries) : []

  return (
    <section className="themed-scrollbar min-w-0 md:h-dvh md:overflow-auto md:overscroll-contain md:pl-6 md:pr-1">
      <div className="h-8" aria-hidden="true" />
      <h1 className="text-3xl">{t('timeline.title')}</h1>
      <div ref={timelineContainerRef} className="relative xl:flex xl:items-start xl:gap-6">
        <div data-timeline-scroll className="min-w-0 flex-1 overflow-x-auto px-1.5 md:overflow-visible">
          <div className="flex">
            <div className="w-full min-w-136 shrink-0">
              <Timeline selectedEntryId={selectedEntryId} onSelectEntry={selectEntry} />
            </div>
            {selectedEntry && (
              <div aria-hidden="true" className="hidden w-84 shrink-0 md:block xl:hidden" />
            )}
          </div>
        </div>
        {selectedEntry && (
          <TimelineDetail
            entry={selectedEntry}
            entries={orderedEntries}
            onSelectEntry={selectEntry}
            onClose={() => {
              selectEntry(null)
            }}
          />
        )}
        {selectedEntry && (
          <div aria-hidden="true" className="hidden w-80 shrink-0 xl:block" />
        )}
      </div>
    </section>
  )
}

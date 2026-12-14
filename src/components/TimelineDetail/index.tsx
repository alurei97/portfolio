import type { KeyboardEvent } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { SelectionNavigation } from '../SelectionNavigation'

interface TimelineDetailProps {
  entry: Entry
  entries: Entry[]
  onSelectEntry: (id: string) => void
  onClose: () => void
}

export function TimelineDetail({
  entry,
  entries,
  onSelectEntry,
  onClose,
}: TimelineDetailProps) {
  const { locale, t } = useLanguage()

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return
    }
    if (event.target instanceof Element && event.target.closest('details[open]')) {
      return
    }

    const index = entries.findIndex((item) => item.id === entry.id)
    const nextIndex = index + (event.key === 'ArrowLeft' ? -1 : 1)
    if (index >= 0 && nextIndex >= 0 && nextIndex < entries.length) {
      event.preventDefault()
      onSelectEntry(entries[nextIndex].id)
    }
  }

  return (
    <aside
      aria-labelledby="timeline-detail-title"
      data-timeline-detail
      data-selection-controls
      onKeyDown={handleKeyDown}
      className="fixed top-4 right-4 z-40 hidden max-h-[calc(100dvh-2rem)] w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card-bg p-5 shadow-lg md:block xl:sticky xl:top-4 xl:z-20 xl:w-80 xl:shrink-0"
    >
      <div className="flex items-center justify-between gap-2">
        <SelectionNavigation
          entries={entries}
          selectedEntryId={entry.id}
          onSelectEntry={onSelectEntry}
        />
        <button
          type="button"
          aria-label={t('selection.close')}
          onClick={onClose}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-xl"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <h2 id="timeline-detail-title" className="text-xl font-semibold">
        {entry.title[locale]}
      </h2>
    </aside>
  )
}

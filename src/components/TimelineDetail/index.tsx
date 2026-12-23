import type { CSSProperties, KeyboardEvent } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { SelectionNavigation } from '../SelectionNavigation'
import { TimelineDetailContent } from '../TimelineDetailContent'
import { EntryLinkButtons } from '../EntryLinkButtons'
import { useDetailFocus } from './useDetailFocus'

const detailPanelClassName = [
  'fixed top-(--detail-top) right-4 z-40 hidden',
  'max-h-[calc(100dvh-2rem)] w-80 max-w-[calc(100vw-2rem)]',
  'flex-col overflow-hidden rounded-2xl border border-border bg-card-bg shadow-lg',
  'md:flex',
  'xl:sticky xl:top-4 xl:right-auto xl:z-20 xl:mt-6',
  'xl:max-h-[calc(100dvh-2rem)] xl:w-80 xl:shrink-0 xl:self-start xl:shadow-none',
].join(' ')

interface TimelineDetailProps {
  entry: Entry
  entries: Entry[]
  onSelectEntry: (id: string) => void
  onClose: () => void
  isDrawer?: boolean
  verticalScrollTop?: number
}

export function TimelineDetail({
  entry,
  entries,
  onSelectEntry,
  onClose,
  isDrawer = false,
  verticalScrollTop = 0,
}: TimelineDetailProps) {
  const { t } = useLanguage()
  const { closeButtonRef, restoreFocus } = useDetailFocus(isDrawer)
  const positionStyle = {
    '--detail-top': `${String(Math.max(16, 96 - verticalScrollTop))}px`,
  } as CSSProperties

  function closeDetail() {
    restoreFocus()
    onClose()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') {
      const openDetails =
        event.target instanceof Element
          ? event.target.closest<HTMLDetailsElement>('details[open]')
          : null
      if (openDetails) {
        openDetails.open = false
        openDetails.querySelector('summary')?.focus()
      } else {
        closeDetail()
      }
      event.stopPropagation()
      event.preventDefault()
      return
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return
    }
    if (
      event.target instanceof Element &&
      event.target.closest('details[open]')
    ) {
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
      role={isDrawer ? 'dialog' : undefined}
      aria-modal={isDrawer ? false : undefined}
      aria-labelledby="timeline-detail-title"
      data-timeline-detail
      data-selection-controls
      onKeyDown={handleKeyDown}
      style={positionStyle}
      className={detailPanelClassName}
    >
      <div className="flex items-center justify-between gap-2 px-5 pt-3">
        <SelectionNavigation
          entries={entries}
          selectedEntryId={entry.id}
          onSelectEntry={onSelectEntry}
        />
        <button
          ref={closeButtonRef}
          type="button"
          aria-label={t('selection.close')}
          onClick={closeDetail}
          className="flex h-11 w-11 shrink-0 items-center justify-center text-xl"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border"
          >
            ×
          </span>
        </button>
      </div>
      <div className="themed-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-4">
        <TimelineDetailContent
          entry={entry}
          entries={entries}
          onSelectEntry={onSelectEntry}
        />
      </div>
      {entry.links && (
        <div className="shrink-0 border-t border-border bg-card-bg px-5 py-3">
          <EntryLinkButtons entry={entry} />
        </div>
      )}
    </aside>
  )
}

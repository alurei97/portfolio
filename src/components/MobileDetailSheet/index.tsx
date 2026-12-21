import { useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry, EntryType } from '../../data/types'
import { EntryLinkButtons } from '../EntryLinkButtons'
import { SelectionNavigation } from '../SelectionNavigation'
import { TimelineDetailContent } from '../TimelineDetailContent'

const backdropClassName =
  'fixed inset-0 z-100 flex items-end overscroll-contain bg-page-bg/80 backdrop-blur-sm md:hidden'

const sheetAccentClassNames: Record<EntryType, string> = {
  campaign: 'border-t-campaign',
  sidequest: 'border-t-sidequest',
  training: 'border-t-training',
}

const sheetBaseClassName = [
  'flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-2xl',
  'border border-border border-t-4 bg-card-bg shadow-lg',
].join(' ')

const closeButtonClassName = [
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-xl',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text',
].join(' ')

interface MobileDetailSheetProps {
  entry: Entry
  entries: Entry[]
  onSelectEntry: (id: string) => void
  onClose: () => void
}

export function MobileDetailSheet({
  entry,
  entries,
  onSelectEntry,
  onClose,
}: MobileDetailSheetProps) {
  const { t } = useLanguage()

  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 767px)')
    const originalBodyOverflow = document.body.style.overflow

    function syncBodyScrollLock() {
      document.body.style.overflow = mobileViewport.matches
        ? 'hidden'
        : originalBodyOverflow
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    syncBodyScrollLock()
    mobileViewport.addEventListener('change', syncBodyScrollLock)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      mobileViewport.removeEventListener('change', syncBodyScrollLock)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalBodyOverflow
    }
  }, [onClose])

  return (
    <div
      data-selection-controls
      className={backdropClassName}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-timeline-detail-title"
        data-selection-controls
        className={`${sheetBaseClassName} ${sheetAccentClassNames[entry.type]}`}
      >
        <div className="flex items-center justify-between gap-2 px-4 pt-3">
          <SelectionNavigation
            entries={entries}
            selectedEntryId={entry.id}
            onSelectEntry={onSelectEntry}
          />
          <button
            type="button"
            aria-label={t('selection.close')}
            onClick={onClose}
            className={closeButtonClassName}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="themed-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
          <TimelineDetailContent
            entry={entry}
            entries={entries}
            onSelectEntry={onSelectEntry}
            headingId="mobile-timeline-detail-title"
          />
        </div>
        {entry.links && (
          <div className="shrink-0 border-t border-border bg-card-bg px-5 py-3">
            <EntryLinkButtons entry={entry} />
          </div>
        )}
      </section>
    </div>
  )
}

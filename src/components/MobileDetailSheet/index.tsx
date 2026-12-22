import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry, EntryType } from '../../data/types'
import { EntryLinkButtons } from '../EntryLinkButtons'
import { SelectionNavigation } from '../SelectionNavigation'
import { TimelineDetailContent } from '../TimelineDetailContent'
import { useMobileDetailSheetBehavior } from './useMobileDetailSheetBehavior'
import { useSheetEntrySwipe } from './useSheetEntrySwipe'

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

const sheetTransitionClassName =
  'motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-in'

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
  const [isClosing, setIsClosing] = useState(false)
  const closingRef = useRef(false)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        clearTimeout(closeTimerRef.current)
      }
    }
  }, [])

  function requestClose() {
    if (closingRef.current) {
      return
    }
    closingRef.current = true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose()
      return
    }
    setIsClosing(true)
    closeTimerRef.current = setTimeout(onClose, 250)
  }

  const {
    closeButtonRef,
    dialogRef,
    dragOffset,
    handleDialogKeyDown,
    isDragging,
    swipeAreaProps,
  } = useMobileDetailSheetBehavior(requestClose)
  const { contentRef, swipeProps } = useSheetEntrySwipe(
    entries,
    entry.id,
    onSelectEntry,
    isClosing,
  )
  const sheetClassName = [
    sheetBaseClassName,
    sheetAccentClassNames[entry.type],
    isDragging ? '' : sheetTransitionClassName,
    isClosing ? 'translate-y-full' : '',
  ].join(' ')

  return (
    <div
      data-selection-controls
      className={backdropClassName}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          requestClose()
        }
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-timeline-detail-title"
        tabIndex={-1}
        data-selection-controls
        onKeyDown={handleDialogKeyDown}
        {...swipeProps}
        className={sheetClassName}
        style={
          isClosing ? undefined : { translate: `0 ${String(dragOffset)}px` }
        }
      >
        <div
          data-sheet-swipe-area
          {...swipeAreaProps}
          className="flex touch-none items-center justify-between gap-2 px-4 pt-3 [&:has(details[open])]:touch-auto"
        >
          <SelectionNavigation
            entries={entries}
            selectedEntryId={entry.id}
            onSelectEntry={onSelectEntry}
          />
          <button
            type="button"
            aria-label={t('selection.close')}
            ref={closeButtonRef}
            onClick={requestClose}
            className={closeButtonClassName}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div
          ref={contentRef}
          className="themed-scrollbar min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain px-5 pb-4"
        >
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

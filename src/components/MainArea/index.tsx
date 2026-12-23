import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import { useTimelineAutoPan } from '../../hooks/useTimelineAutoPan'
import { orderEntries } from '../../lib/entryOrdering'
import { Timeline } from '../Timeline'
import { TimelineDetail } from '../TimelineDetail'
import { MobileDetailSheet } from '../MobileDetailSheet'
import { ListView } from '../ListView'
import { ViewSwitcher, type ViewMode } from '../ViewSwitcher'

const mainAreaClassName = [
  'themed-scrollbar min-w-0',
  'md:h-dvh md:overflow-auto md:overscroll-contain md:pl-6 md:pr-1',
].join(' ')

const timelineScrollerClassName = [
  'min-w-0 flex-1 overflow-x-scroll px-1.5',
  'md:max-w-full md:overflow-x-scroll md:overscroll-x-contain',
  'xl:max-w-none xl:overflow-visible',
].join(' ')

const listLayoutClassName = [
  'mt-4 grid min-w-0 flex-1 gap-6',
  'md:grid-cols-[minmax(320px,1fr)_320px]',
].join(' ')

interface MainAreaProps {
  selectedEntryId: string | null
  onSelectEntry: (id: string | null) => void
  onViewChange: () => void
}

function getInitialView(): ViewMode {
  try {
    return localStorage.getItem('view-mode') === 'list' ? 'list' : 'timeline'
  } catch {
    return 'timeline'
  }
}

export function MainArea({
  selectedEntryId,
  onSelectEntry,
  onViewChange,
}: MainAreaProps) {
  const { t } = useLanguage()
  const [view, setView] = useState<ViewMode>(getInitialView)
  const [verticalScrollTop, setVerticalScrollTop] = useState(0)
  const timelineContainerRef = useRef<HTMLDivElement>(null)
  useTimelineAutoPan(selectedEntryId, timelineContainerRef)
  const selectedEntry = entries.find((entry) => entry.id === selectedEntryId)
  const orderedEntries = selectedEntry ? orderEntries(entries) : []

  useEffect(() => {
    const desktopMediaQuery = window.matchMedia('(min-width: 768px)')

    function selectFirstEntryForDesktopList() {
      if (view !== 'list' || selectedEntryId || !desktopMediaQuery.matches) {
        return
      }

      const ordered = orderEntries(entries)
      if (ordered[0]) {
        onSelectEntry(ordered[0].id)
      }
    }

    selectFirstEntryForDesktopList()
    desktopMediaQuery.addEventListener('change', selectFirstEntryForDesktopList)

    return () => {
      desktopMediaQuery.removeEventListener(
        'change',
        selectFirstEntryForDesktopList,
      )
    }
  }, [onSelectEntry, selectedEntryId, view])

  function changeView(nextView: ViewMode) {
    setView(nextView)
    onViewChange()
    try {
      localStorage.setItem('view-mode', nextView)
    } catch {
      // Keep the current session state when storage is unavailable.
    }
  }

  return (
    <section
      onScroll={(event) => {
        setVerticalScrollTop(event.currentTarget.scrollTop)
      }}
      className={mainAreaClassName}
    >
      <div className="hidden h-8 md:block" aria-hidden="true" />
      <div className="relative z-50 hidden items-center justify-between md:flex">
        <h1 className="text-3xl">{t('timeline.title')}</h1>
        <ViewSwitcher view={view} onChange={changeView} />
      </div>
      <div className="md:hidden">
        <h1 className="mb-4 text-2xl">{t('timeline.title')}</h1>
        <ListView
          variant="mobile"
          selectedEntryId={selectedEntryId}
          onSelectEntry={onSelectEntry}
        />
        {selectedEntry && (
          <MobileDetailSheet
            entry={selectedEntry}
            entries={orderedEntries}
            onSelectEntry={onSelectEntry}
            onClose={() => {
              onSelectEntry(null)
            }}
          />
        )}
      </div>
      <div
        ref={timelineContainerRef}
        className="hidden md:relative md:block xl:flex xl:items-start xl:gap-6"
      >
        {view === 'timeline' ? (
          <>
            <div data-timeline-scroll className={timelineScrollerClassName}>
              <div className="flex">
                <div className="w-full min-w-136 shrink-0">
                  <Timeline
                    selectedEntryId={selectedEntryId}
                    onSelectEntry={onSelectEntry}
                  />
                </div>
                {selectedEntry && (
                  <div
                    aria-hidden="true"
                    className="hidden w-84 shrink-0 md:block xl:hidden"
                  />
                )}
              </div>
            </div>
            {selectedEntry && (
              <TimelineDetail
                entry={selectedEntry}
                entries={orderedEntries}
                onSelectEntry={onSelectEntry}
                isDrawer
                onClose={() => {
                  onSelectEntry(null)
                }}
                verticalScrollTop={verticalScrollTop}
              />
            )}
          </>
        ) : (
          <div className={listLayoutClassName}>
            <ListView
              variant="desktop"
              selectedEntryId={selectedEntryId}
              onSelectEntry={onSelectEntry}
            />
            {selectedEntry && (
              <div className="hidden md:block">
                <TimelineDetail
                  entry={selectedEntry}
                  entries={orderedEntries}
                  onSelectEntry={onSelectEntry}
                  onClose={() => {
                    onSelectEntry(null)
                  }}
                  verticalScrollTop={verticalScrollTop}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

import { useCallback, useState } from 'react'
import { About } from './components/About'
import { AboutMobile } from './components/AboutMobile'
import { MainArea } from './components/MainArea'
import { entries } from './data/entries'
import { useEntrySelection } from './hooks/useEntrySelection'

const appLayoutClassName = [
  'flex min-h-dvh flex-col gap-4 bg-page-bg p-4',
  'md:h-dvh md:grid md:gap-0 md:overflow-hidden',
  'md:py-0 md:pl-8 md:pr-0',
].join(' ')

const desktopColumnsClassName = {
  expanded: 'md:grid-cols-[280px_minmax(0,1fr)]',
  collapsed: 'md:grid-cols-[64px_minmax(0,1fr)]',
} as const

function getInitialRailState(): boolean {
  try {
    const manuallyCollapsed =
      localStorage.getItem('about-rail-collapsed') === 'true'
    const selectedEntryId = window.location.hash.slice(1)
    const isMediumDesktop =
      window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches
    const hasMediumSelection =
      isMediumDesktop &&
      entries.some((entry) => entry.id === selectedEntryId)
    return manuallyCollapsed || hasMediumSelection
  } catch {
    const selectedEntryId = window.location.hash.slice(1)
    const isMediumDesktop =
      window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches
    return (
      isMediumDesktop &&
      entries.some((entry) => entry.id === selectedEntryId)
    )
  }
}

function App() {
  const [railCollapsed, setRailCollapsed] = useState(getInitialRailState)
  const { selectedEntryId, selectEntry } = useEntrySelection()

  const selectEntryWithRail = useCallback(
    (id: string | null) => {
      if (
        id &&
        window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches
      ) {
        if (!railCollapsed) {
          setRailCollapsed(true)
        }
      }
      selectEntry(id)
    },
    [railCollapsed, selectEntry],
  )

  function toggleRail() {
    setRailCollapsed((collapsed) => {
      const next = !collapsed
      try {
        localStorage.setItem('about-rail-collapsed', String(next))
      } catch {
        // Keep the current session state when storage is unavailable.
      }
      return next
    })
  }

  function collapseRailForOpenDetail() {
    if (
      selectedEntryId &&
      window.matchMedia('(min-width: 768px) and (max-width: 1279px)').matches
    ) {
      setRailCollapsed(true)
    }
  }

  const columnsClassName = railCollapsed
    ? desktopColumnsClassName.collapsed
    : desktopColumnsClassName.expanded

  return (
    <main className={`${appLayoutClassName} ${columnsClassName}`}>
      <AboutMobile />
      <About
        collapsed={railCollapsed}
        onToggleCollapsed={toggleRail}
      />
      <MainArea
        selectedEntryId={selectedEntryId}
        onSelectEntry={selectEntryWithRail}
        onViewChange={collapseRailForOpenDetail}
      />
    </main>
  )
}

export default App

import { useCallback, useState } from 'react'
import { About } from './components/About'
import { AboutMobile } from './components/AboutMobile'
import { MainArea } from './components/MainArea'
import { entries } from './data/entries'
import { useEntrySelection } from './hooks/useEntrySelection'

function getInitialRailState(): boolean {
  try {
    const manuallyCollapsed =
      localStorage.getItem('about-rail-collapsed') === 'true'
    const selectedEntryId = window.location.hash.slice(1)
    const hasDesktopSelection =
      window.matchMedia('(min-width: 1280px)').matches &&
      entries.some((entry) => entry.id === selectedEntryId)
    return manuallyCollapsed || hasDesktopSelection
  } catch {
    const selectedEntryId = window.location.hash.slice(1)
    return (
      window.matchMedia('(min-width: 1280px)').matches &&
      entries.some((entry) => entry.id === selectedEntryId)
    )
  }
}

function App() {
  const [railCollapsed, setRailCollapsed] = useState(getInitialRailState)
  const { selectedEntryId, selectEntry } = useEntrySelection()

  const selectEntryWithRail = useCallback(
    (id: string | null) => {
      if (id && window.matchMedia('(min-width: 1280px)').matches) {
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

  return (
    <main
      className={`flex min-h-dvh flex-col gap-4 bg-page-bg p-4 md:h-dvh md:grid md:grid-cols-[280px_minmax(0,1fr)] md:gap-0 md:overflow-hidden md:py-0 md:pl-8 md:pr-0 ${
        railCollapsed
          ? 'xl:grid-cols-[64px_minmax(0,1fr)]'
          : 'xl:grid-cols-[280px_minmax(0,1fr)]'
      }`}
    >
      <AboutMobile />
      <About
        collapsed={railCollapsed}
        onToggleCollapsed={toggleRail}
      />
      <MainArea
        selectedEntryId={selectedEntryId}
        onSelectEntry={selectEntryWithRail}
      />
    </main>
  )
}

export default App

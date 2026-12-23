import { useCallback, useEffect, useState } from 'react'
import { entries } from '../data/entries'

function getSelectedEntryId(): string | null {
  const id = window.location.hash.slice(1)
  if (!id) {
    return null
  }
  if (entries.some((entry) => entry.id === id)) {
    return id
  }

  console.warn(`No entry found for URL hash: ${window.location.hash}`)
  return null
}

export function useEntrySelection() {
  const [selectedEntryId, setSelectedEntryId] = useState(getSelectedEntryId)

  const selectEntry = useCallback((id: string | null) => {
    const url = new URL(window.location.href)
    url.hash = id ?? ''
    if (url.href !== window.location.href) {
      window.history.pushState(window.history.state, '', url)
    }
    setSelectedEntryId(id)
  }, [])

  useEffect(() => {
    function handleHashChange() {
      setSelectedEntryId(getSelectedEntryId())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        selectedEntryId !== null &&
        event.target instanceof Element &&
        !event.target.closest(
          '[data-timeline-card], [data-timeline-detail], [data-selection-controls], [data-view-switcher]',
        )
      ) {
        selectEntry(null)
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [selectedEntryId, selectEntry])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === 'Escape' &&
        selectedEntryId !== null &&
        !Array.from(
          document.querySelectorAll('[role="dialog"][aria-modal="true"]'),
        ).some((dialog) => dialog.getClientRects().length > 0)
      ) {
        selectEntry(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedEntryId, selectEntry])

  return { selectedEntryId, selectEntry }
}

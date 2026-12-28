import { useEffect } from 'react'
import { entries } from '../../data/entries'
import { orderEntries } from '../../lib/entryOrdering'
import type { ViewMode } from '../ViewSwitcher'

export function useDesktopListSelection(
  view: ViewMode,
  selectedEntryId: string | null,
  onSelectEntry: (id: string | null) => void,
) {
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
}

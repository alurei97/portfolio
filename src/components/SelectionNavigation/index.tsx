import { useRef } from 'react'
import type { Entry } from '../../data/types'
import { useLanguage } from '../../context/LanguageContext'

const jumpListClassName = [
  'themed-scrollbar absolute top-full left-0 z-30',
  'mt-2 max-h-80 w-64 overflow-auto rounded-xl',
  'border border-border bg-card-bg p-2 shadow-lg',
].join(' ')

interface SelectionNavigationProps {
  entries: Entry[]
  selectedEntryId: string
  onSelectEntry: (id: string) => void
}

interface NavigationArrowProps {
  entryId: string | null
  label: string
  symbol: string
  onSelectEntry: (id: string) => void
}

function NavigationArrow({
  entryId,
  label,
  symbol,
  onSelectEntry,
}: NavigationArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={entryId === null}
      onClick={() => {
        if (entryId !== null) {
          onSelectEntry(entryId)
        }
      }}
      className="flex h-11 w-11 items-center justify-center text-xl disabled:opacity-50"
    >
      <span aria-hidden="true">{symbol}</span>
    </button>
  )
}

export function SelectionNavigation({
  entries,
  selectedEntryId,
  onSelectEntry,
}: SelectionNavigationProps) {
  const { locale, t } = useLanguage()
  const jumpListRef = useRef<HTMLDetailsElement>(null)
  const selectedIndex = entries.findIndex(
    (entry) => entry.id === selectedEntryId,
  )

  if (selectedIndex === -1) {
    return null
  }

  const previousEntryId =
    selectedIndex > 0 ? entries[selectedIndex - 1].id : null
  const nextEntryId =
    selectedIndex < entries.length - 1 ? entries[selectedIndex + 1].id : null

  function selectEntry(id: string) {
    onSelectEntry(id)
    if (jumpListRef.current) {
      const focusWasInList =
        document.activeElement instanceof HTMLElement &&
        document.activeElement.closest('ul')?.parentElement ===
          jumpListRef.current
      jumpListRef.current.open = false
      if (focusWasInList) {
        jumpListRef.current.querySelector('summary')?.focus()
      }
    }
  }

  return (
    <nav
      aria-label={t('selection.navigation.label')}
      data-selection-controls
      className="relative flex items-center gap-1"
    >
      <NavigationArrow
        entryId={previousEntryId}
        label={t('selection.navigation.previous')}
        symbol="‹"
        onSelectEntry={selectEntry}
      />
      <details ref={jumpListRef}>
        <summary
          aria-label={t('selection.navigation.jump', {
            current: String(selectedIndex + 1),
            total: String(entries.length),
          })}
          className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-md px-2 text-sm [&::-webkit-details-marker]:hidden"
        >
          <span>
            {selectedIndex + 1} / {entries.length}
          </span>
          <span aria-hidden="true">▾</span>
        </summary>
        <ul className={jumpListClassName}>
          {entries.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                aria-current={entry.id === selectedEntryId ? 'true' : undefined}
                onClick={() => {
                  selectEntry(entry.id)
                }}
                className="min-h-11 w-full rounded-lg px-3 text-left wrap-anywhere hover:bg-page-bg aria-current:font-semibold"
              >
                {entry.title[locale]}
              </button>
            </li>
          ))}
        </ul>
      </details>
      <NavigationArrow
        entryId={nextEntryId}
        label={t('selection.navigation.next')}
        symbol="›"
        onSelectEntry={selectEntry}
      />
    </nav>
  )
}

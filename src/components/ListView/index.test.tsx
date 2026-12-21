import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import { strings } from '../../i18n/strings'
import { ListView } from './index'

function renderWithLanguage(children: ReactNode) {
  return renderToStaticMarkup(
    <LanguageContext
      value={{
        locale: 'en',
        setLocale: vi.fn(),
        t: (key) => strings.en[key] ?? key,
      }}
    >
      {children}
    </LanguageContext>,
  )
}

describe('ListView', () => {
  it('renders mobile entries as grouped selectable cards with date pills', () => {
    const html = renderWithLanguage(
      <ListView
        variant="mobile"
        selectedEntryId={null}
        onSelectEntry={vi.fn()}
      />,
    )

    expect(html).toContain('aria-label="Chronological entry list"')
    expect(html).toContain('id="mobile-year-')
    expect(html).toContain('role="listitem"')
    expect(html).toContain('mt-2 inline-flex w-fit rounded-full')
    expect(html).toContain(
      'border border-border px-2 py-1 text-xs text-muted-text',
    )
    expect(html).toContain('data-list-card')
    expect(html).toContain('aria-pressed="false"')
    expect(html).toContain('<button')
  })

  it('marks the selected mobile card while its sheet is open', () => {
    const html = renderWithLanguage(
      <ListView
        variant="mobile"
        selectedEntryId={entries[0].id}
        onSelectEntry={vi.fn()}
      />,
    )

    expect(html).toContain('aria-pressed="true"')
  })

  it('preserves selectable cards in the desktop list', () => {
    const html = renderWithLanguage(
      <ListView
        variant="desktop"
        selectedEntryId={null}
        onSelectEntry={vi.fn()}
      />,
    )

    expect(html).toContain('data-list-card')
    expect(html).toContain('aria-pressed="false"')
    expect(html).toContain(
      'border border-border px-2 py-1 text-xs text-muted-text',
    )
    expect(html).not.toContain('mobile-year-')
  })
})

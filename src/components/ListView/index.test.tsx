import type { ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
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
  it('renders mobile entries as grouped, non-interactive cards with date pills', () => {
    const html = renderWithLanguage(<ListView variant="mobile" />)

    expect(html).toContain('aria-label="Chronological entry list"')
    expect(html).toContain('id="mobile-year-')
    expect(html).toContain('role="listitem"')
    expect(html).toContain('mt-2 inline-flex w-fit rounded-full')
    expect(html).not.toContain('<button')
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
    expect(html).not.toContain('mobile-year-')
  })
})

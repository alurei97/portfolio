import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import { strings } from '../../i18n/strings'
import { MobileDetailSheet } from './index'

describe('MobileDetailSheet', () => {
  it('renders the selected entry as a labelled dialog with navigation and close control', () => {
    const entry = entries[0]
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <MobileDetailSheet
          entry={entry}
          entries={entries}
          onSelectEntry={vi.fn()}
          onClose={vi.fn()}
        />
      </LanguageContext>,
    )

    expect(html).toContain('role="dialog"')
    expect(html).toContain('aria-modal="true"')
    expect(html).toContain('aria-labelledby="mobile-timeline-detail-title"')
    expect(html).toContain(`id="mobile-timeline-detail-title"`)
    expect(html).toContain('tabindex="-1"')
    expect(html).toContain('data-sheet-swipe-area="true"')
    expect(html).not.toContain('data-sheet-swipe-handle')
    expect(html).toContain('aria-label="Close entry details"')
    expect(html).toContain('aria-label="Entry navigation"')
    expect(html).toContain(
      'class="rounded-full bg-detail-pill px-2 py-1 text-xs font-semibold text-detail-summary focus-visible:outline-2',
    )
    expect(html).not.toContain(
      'inline-flex min-h-11 items-center justify-center rounded-full',
    )
    expect(html).toContain(
      'class="mt-2 inline-flex w-fit rounded-full border border-border px-2 py-1 text-xs text-muted-text"',
    )
    expect(html).toContain('border-t-4')
    expect(html).toContain('border-t-campaign')
  })
})

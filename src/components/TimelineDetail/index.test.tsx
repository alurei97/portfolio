import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import { strings } from '../../i18n/strings'
import { TimelineDetail } from './index'

describe('TimelineDetail', () => {
  it('renders the selected entry and navigation inside the detail panel', () => {
    const entry = entries[0]
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <TimelineDetail
          entry={entry}
          entries={entries}
          onSelectEntry={vi.fn()}
          onClose={vi.fn()}
        />
      </LanguageContext>,
    )

    expect(html).toContain(entry.title.en)
    expect(html).toContain('aria-label="Entry navigation"')
    expect(html).toContain('aria-label="Close entry details"')
    expect(html).toContain('aria-current="true"')
    expect(html).toContain(entry.tagline.en)
    expect(html).not.toContain(entry.summary.en)
    expect(html).toContain(entry.highlights.en[0])
    expect(html).toContain(entry.tech.legendary[0])
    expect(html).toContain(entry.tech.common[0])
    expect(html).toContain('data-selection-controls="true"')
    expect(html).toContain('aria-label="↔ At the same time: Pitbox Wall"')
  })
})

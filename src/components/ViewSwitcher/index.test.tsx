import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { strings } from '../../i18n/strings'
import { ViewSwitcher } from './index'

describe('ViewSwitcher', () => {
  it('renders the active timeline option', () => {
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <ViewSwitcher view="timeline" onChange={vi.fn()} />
      </LanguageContext>,
    )

    expect(html).toContain('aria-pressed="true"')
    expect(html).toContain('Timeline')
    expect(html).toContain('List')
  })
})

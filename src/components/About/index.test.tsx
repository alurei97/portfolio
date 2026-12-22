import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { strings } from '../../i18n/strings'
import { About } from './index'

vi.mock('../ThemeSwitcher', () => ({ ThemeSwitcher: () => null }))

describe('About rail', () => {
  it('provides a live region for copy feedback when collapsed', () => {
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <About collapsed onToggleCollapsed={vi.fn()} />
      </LanguageContext>,
    )

    expect(html).toContain('aria-label="Copy email"')
    expect(html).toContain('aria-live="polite" class="sr-only"')
  })
})

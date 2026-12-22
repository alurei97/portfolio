import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { about } from '../../data/entries'
import { strings } from '../../i18n/strings'
import { AboutMobile } from './index'

vi.mock('../ThemeSwitcher', () => ({ ThemeSwitcher: () => null }))

describe('AboutMobile', () => {
  it('includes the full email address inside the About disclosure', () => {
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <AboutMobile />
      </LanguageContext>,
    )
    const details = html.match(/<details[\s\S]*?<\/details>/)?.[0]

    expect(details).toContain(
      `${about.contact.email.user}@${about.contact.email.domain}`,
    )
  })
})

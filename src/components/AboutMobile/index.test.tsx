import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { about } from '../../data/entries'
import { strings } from '../../i18n/strings'
import { AboutMobile } from './index'

vi.mock('../ThemeSwitcher', () => ({ ThemeSwitcher: () => null }))

describe('AboutMobile', () => {
  it('keeps the email in the contact links outside the About disclosure', () => {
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

    const email = `${about.contact.email.user}@${about.contact.email.domain}`

    expect(details).toBeDefined()
    expect(details).not.toContain(email)
    expect(html).toContain(`mailto:${email}`)
    expect(html.replace(details ?? '', '')).toContain(`>${email}</span>`)
  })
})

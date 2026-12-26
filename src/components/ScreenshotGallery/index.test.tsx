import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { strings } from '../../i18n/strings'
import { ScreenshotGallery } from './index'

describe('ScreenshotGallery', () => {
  it('loads gallery images lazily while preserving their dimensions and alt text', () => {
    const html = renderToStaticMarkup(
      <LanguageContext
        value={{
          locale: 'en',
          setLocale: vi.fn(),
          t: (key) => strings.en[key] ?? key,
        }}
      >
        <ScreenshotGallery
          screenshots={[
            {
              src: '/screenshot.webp',
              alt: { en: 'Screenshot', es: 'Captura' },
              w: 810,
              h: 1440,
            },
          ]}
        />
      </LanguageContext>,
    )

    expect(html).toContain('src="/screenshot.webp"')
    expect(html).toContain('alt="Screenshot"')
    expect(html).toContain('width="810" height="1440"')
    expect(html).toContain('loading="lazy"')
    expect(html).toContain('decoding="async"')
  })
})

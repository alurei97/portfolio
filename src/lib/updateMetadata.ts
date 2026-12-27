import { type Locale, strings } from '../i18n/strings'

export function updateMetadata(locale: Locale) {
  const title = strings[locale]['site.title']
  const description = strings[locale]['site.description']
  document.title = title

  const tags: [string, string][] = [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[property="og:locale"]', locale === 'es' ? 'es_ES' : 'en_US'],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description],
  ]

  for (const [selector, content] of tags) {
    const tag = document.querySelector<HTMLMetaElement>(selector)
    if (!tag) {
      throw new Error(`Missing metadata element: ${selector}`)
    }
    tag.content = content
  }
}

import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { strings } from '../i18n/strings'
import { updateMetadata } from './updateMetadata'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('updateMetadata', () => {
  it('updates the page and social metadata when the language changes', () => {
    const tags = new Map<string, { content: string }>()
    const document = {
      title: '',
      querySelector: (selector: string) => {
        let tag = tags.get(selector)
        if (!tag) {
          tag = { content: '' }
          tags.set(selector, tag)
        }
        return tag
      },
    }
    vi.stubGlobal('document', document)

    updateMetadata('es')
    expect(document.title).toBe(strings.es['site.title'])
    expect(tags.get('meta[name="description"]')?.content).toBe(
      strings.es['site.description'],
    )
    expect(tags.get('meta[property="og:description"]')?.content).toBe(
      strings.es['site.description'],
    )
    expect(tags.get('meta[name="twitter:description"]')?.content).toBe(
      strings.es['site.description'],
    )
    expect(tags.get('meta[property="og:locale"]')?.content).toBe('es_ES')

    updateMetadata('en')
    expect(document.title).toBe(strings.en['site.title'])
    expect(tags.get('meta[name="description"]')?.content).toBe(
      strings.en['site.description'],
    )
    expect(tags.get('meta[property="og:locale"]')?.content).toBe('en_US')
  })

  it('reports a missing metadata tag', () => {
    vi.stubGlobal('document', { title: '', querySelector: () => null })

    expect(() => {
      updateMetadata('en')
    }).toThrow('Missing metadata element')
  })

  it('provides English metadata in the HTML before JavaScript runs', () => {
    const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')

    expect(html).toContain(`<title>${strings.en['site.title']}</title>`)
    expect(html).toContain(
      `<meta name="description" content="${strings.en['site.description']}" />`,
    )
    expect(html).toContain(
      `<meta property="og:description" content="${strings.en['site.description']}" />`,
    )
    expect(html).toContain(
      `<meta name="twitter:description" content="${strings.en['site.description']}" />`,
    )
  })
})

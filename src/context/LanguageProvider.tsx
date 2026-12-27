import { useEffect, useState, type ReactNode } from 'react'
import { LanguageContext } from './LanguageContext'
import { type Locale, strings } from '../i18n/strings'
import { updateMetadata } from '../lib/updateMetadata'

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem('locale')
    if (saved === 'en' || saved === 'es') return saved
  } catch (error) {
    console.warn('Could not read the saved language preference.', error)
  }
  return navigator.language.startsWith('es') ? 'es' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    updateMetadata(locale)
    try {
      localStorage.setItem('locale', locale)
    } catch (error) {
      console.warn('Could not save the language preference.', error)
    }
  }, [locale])

  const t = (key: string, params?: Record<string, string>) => {
    let text = strings[locale][key] ?? key
    if (params) {
      Object.entries(params).forEach(([placeholder, value]) => {
        text = text.replace(
          new RegExp(`\\{${placeholder}\\}`, 'g'),
          value,
        )
      })
    }
    return text
  }

  return (
    <LanguageContext value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext>
  )
}

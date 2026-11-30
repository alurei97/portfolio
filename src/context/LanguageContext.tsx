import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type Locale, strings } from '../i18n/strings'

type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string, params?: Record<string, string>) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem('locale')
      if (saved === 'en' || saved === 'es') return saved
    } catch {}
    return navigator.language.startsWith('es') ? 'es' : 'en'
  })

  useEffect(() => {
    document.documentElement.lang = locale
    try { localStorage.setItem('locale', locale) } catch {}
  }, [locale])

  const t = (key: string, params?: Record<string, string>) => {
    let text = strings[locale][key] ?? key
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v)
      })
    }
    return text
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
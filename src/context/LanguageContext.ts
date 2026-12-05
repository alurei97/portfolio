import { createContext, use } from 'react'
import type { Locale } from '../i18n/strings'

export type LanguageContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string, params?: Record<string, string>) => string
}

export const LanguageContext = createContext<
  LanguageContextType | undefined
>(undefined)

export function useLanguage() {
  const context = use(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

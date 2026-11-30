import { useLanguage } from '../context/LanguageContext'

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()
  
  return (
    <button
      type="button"
      onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}
      className="p-2 rounded hover:bg-muted transition-colors"
      aria-pressed={locale === 'es'}
      aria-label={t('lang.toggle')}
    >
      {locale === 'en' ? 'ES' : 'EN'}
    </button>
  )
}
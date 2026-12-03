import { useLanguage } from '../../context/LanguageContext'
import type { Locale } from '../../i18n/strings'

const languages: { locale: Locale; labelKey: string; nameKey: string }[] = [
  { locale: 'en', labelKey: 'language.code.en', nameKey: 'language.english' },
  { locale: 'es', labelKey: 'language.code.es', nameKey: 'language.spanish' },
]

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t('language.select')}
      className="flex overflow-hidden rounded-full border border-border bg-page-bg"
    >
      {languages.map((language) => (
        <button
          key={language.locale}
          type="button"
          aria-label={t(language.nameKey)}
          aria-pressed={locale === language.locale}
          onClick={() => {
            setLocale(language.locale)
          }}
          className={
            locale === language.locale
              ? 'min-h-12 min-w-12 bg-campaign text-sm font-medium text-onfill-text focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text'
              : 'min-h-12 min-w-12 text-sm font-medium text-muted-text hover:text-text focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text'
          }
        >
          {t(language.labelKey)}
        </button>
      ))}
    </div>
  )
}

import { useLanguage } from '../../context/LanguageContext'
import type { Locale } from '../../i18n/strings'

const languages: { locale: Locale; labelKey: string; nameKey: string }[] = [
  { locale: 'en', labelKey: 'language.code.en', nameKey: 'language.english' },
  { locale: 'es', labelKey: 'language.code.es', nameKey: 'language.spanish' },
]

const activeButtonClassName = 'bg-campaign text-onfill-text hover:opacity-90'
const inactiveButtonClassName =
  'text-muted-text hover:text-text hover:bg-card-bg'
const buttonClassName = [
  'text-sm font-medium',
  'focus-visible:outline-2 focus-visible:outline-offset-[-3px]',
  'focus-visible:outline-text',
].join(' ')

interface LanguageSwitcherProps {
  compact?: boolean
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t('language.select')}
      className={`flex overflow-hidden rounded-full border border-border bg-page-bg ${
        compact ? 'flex-col' : ''
      }`}
    >
      {languages.map((language) => (
        <button
          key={language.locale}
          type="button"
          aria-label={t(language.nameKey)}
          aria-pressed={locale === language.locale}
          onClick={() => {
            setLocale(locale === 'en' ? 'es' : 'en')
          }}
          className={`${compact ? 'h-11 w-11' : 'min-h-12 min-w-12'} ${buttonClassName} ${
            locale === language.locale
              ? activeButtonClassName
              : inactiveButtonClassName
          }`}
        >
          {t(language.labelKey)}
        </button>
      ))}
    </div>
  )
}

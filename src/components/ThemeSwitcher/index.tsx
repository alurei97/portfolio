import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

type Theme = 'light' | 'dark'

export function ThemeSwitcher() {
  const { t } = useLanguage()
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  )

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)

    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      return
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex h-12 w-12 items-center justify-center rounded-full border border-border 
        text-text transition-colors hover:bg-card-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
      aria-label={t('theme.toggle', {
        theme: t(theme === 'dark' ? 'theme.light' : 'theme.dark'),
      })}
    >
      {theme === 'light' ? (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M20 14.2A8 8 0 0 1 9.8 4 8 8 0 1 0 20 14.2Z" />
        </svg>
      )}
    </button>
  )
}

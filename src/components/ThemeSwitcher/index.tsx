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
      className="p-2 rounded text-text"
      aria-label={t('theme.toggle', {
        theme: theme === 'dark' ? 'light' : 'dark',
      })}
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  )
}

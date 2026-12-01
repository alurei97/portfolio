import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { useLanguage } from '../../context/LanguageContext'

export function AboutDesktop() {
  const { t } = useLanguage()

  return (
    <aside>
      <h2>{t('owner.name')}</h2>
      <ThemeSwitcher />
      <LanguageSwitcher />
    </aside>
  )
}

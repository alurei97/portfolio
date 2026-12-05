import { AboutIdentity } from '../AboutIdentity'
import { AboutStackGroups } from '../AboutStackGroups'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ContactLinksMobile } from '../ContactLinksMobile'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

export function AboutMobile() {
  const { locale, t } = useLanguage()

  return (
    <aside className="space-y-4 md:hidden" aria-labelledby="about-mobile-name">
      <div className="flex items-center justify-between">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
      <AboutIdentity headingId="about-mobile-name" compact />
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-base font-medium [&::-webkit-details-marker]:hidden">
          {t('about.mobile.label')}
          <span aria-hidden="true">
            <span className="group-open:hidden">↓</span>
            <span className="hidden group-open:inline">↑</span>
          </span>
        </summary>
        <div className="flex flex-col gap-4 pb-4">
          <p className="text-sm">{about.bioLong[locale]}</p>
          <AboutStackGroups idPrefix="mobile" />
        </div>
      </details>
      <ContactLinksMobile />
    </aside>
  )
}

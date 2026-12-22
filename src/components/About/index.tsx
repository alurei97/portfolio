import { useState } from 'react'
import { AboutIdentity } from '../AboutIdentity'
import { AboutStackGroups } from '../AboutStackGroups'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ContactLinks } from '../ContactLinks'
import { AboutRail } from '../AboutRail'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

interface AboutProps {
  collapsed: boolean
  onToggleCollapsed: () => void
}

const aboutContentClassName = [
  'flex flex-col gap-3.5',
  'focus-visible:outline-2 focus-visible:outline-offset-2',
  'focus-visible:outline-text',
  'md:min-h-32 md:flex-1 md:overflow-y-auto md:overscroll-contain md:pr-0',
  'md:scrollbar-thin',
  'md:[scrollbar-color:var(--color-border)_var(--color-card-bg)]',
].join(' ')

const collapseButtonClassName = [
  'absolute top-0 right-0 hidden h-11 w-11',
  'items-center justify-center rounded-full border border-border',
  'bg-page-bg text-lg text-text md:flex',
].join(' ')

export function About({ collapsed, onToggleCollapsed }: AboutProps) {
  const { locale, t } = useLanguage()
  const [isBioExpanded, setIsBioExpanded] = useState(false)
  const bioText = isBioExpanded ? about.bioLong[locale] : about.bioShort[locale]
  const bioToggleLabel = t(
    isBioExpanded ? 'about.bio.readLess' : 'about.bio.readMore',
  )

  function toggleBio() {
    setIsBioExpanded((expanded) => !expanded)
  }

  return (
    <aside
      className={`hidden flex-col md:flex md:h-dvh md:self-start md:overflow-hidden md:py-8 ${
        collapsed ? 'md:items-center md:px-2.5' : ''
      }`}
    >
      {!collapsed && (
        <div className="relative shrink-0">
          <AboutIdentity headingId="about-name" />
          <button
            type="button"
            aria-label={t('about.rail.collapse')}
            aria-expanded={true}
            onClick={onToggleCollapsed}
            className={collapseButtonClassName}
          >
            <span aria-hidden="true">«</span>
          </button>
        </div>
      )}

      <div
        role="region"
        aria-labelledby="about-name"
        tabIndex={0}
        className={`${aboutContentClassName} ${collapsed ? 'md:hidden' : ''}`}
      >
        <section className="-mb-5">
          <p id="about-bio" className="text-sm text-justify">
            {bioText}
          </p>
          <button
            type="button"
            aria-controls="about-bio"
            aria-expanded={isBioExpanded}
            className="inline-flex min-h-12 min-w-12 items-start pt-1 text-sm text-muted-text underline-offset-4 hover:underline"
            onClick={toggleBio}
          >
            {bioToggleLabel}
          </button>
        </section>

        <AboutStackGroups idPrefix="desktop" />
      </div>

      <footer
        className={`mt-auto shrink-0 bg-page-bg pt-3 ${collapsed ? 'md:hidden' : ''}`}
      >
        <ContactLinks />
        <div className="flex items-center justify-between pt-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </footer>

      {collapsed && <AboutRail onToggleCollapsed={onToggleCollapsed} />}
    </aside>
  )
}

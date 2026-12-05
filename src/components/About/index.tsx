import { useState } from 'react'
import { AboutIdentity } from '../AboutIdentity'
import { AboutStackGroups } from '../AboutStackGroups'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ContactLinks } from '../ContactLinks'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

export function About() {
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
    <aside className="hidden flex-col md:flex md:h-[calc(100dvh-4rem)] md:self-start md:overflow-hidden">
      <AboutIdentity headingId="about-name" />

      <div
        role="region"
        aria-labelledby="about-name"
        tabIndex={0}
        className="flex flex-col gap-3.5 
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text 
          md:min-h-32 md:flex-1 md:overflow-y-auto md:overscroll-contain 
          md:pr-2 md:scrollbar-thin md:[scrollbar-color:var(--color-border)_var(--color-card-bg)]"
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

      <footer className="mt-auto shrink-0 bg-page-bg pt-3">
        <ContactLinks />
        <div className="flex items-center justify-between pt-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </footer>
    </aside>
  )
}

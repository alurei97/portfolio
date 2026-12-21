import { useState } from 'react'
import { AboutIdentity } from '../AboutIdentity'
import { AboutStackGroups } from '../AboutStackGroups'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ContactLinks } from '../ContactLinks'
import { useContactLinks } from '../ContactLinks/useContactLinks'
import { CopyIcon } from '../ContactLinks/CopyIcon'
import avatar from '../../assets/avatar.jpeg'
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

export function About({
  collapsed,
  onToggleCollapsed,
}: AboutProps) {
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

      <footer className={`mt-auto shrink-0 bg-page-bg pt-3 ${collapsed ? 'md:hidden' : ''}`}>
        <ContactLinks />
        <div className="flex items-center justify-between pt-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </footer>

      {collapsed && (
        <AboutRail
          onToggleCollapsed={onToggleCollapsed}
        />
      )}
    </aside>
  )
}

function AboutRail({
  onToggleCollapsed,
}: {
  onToggleCollapsed: () => void
}) {
  const { t } = useLanguage()
  const { copyEmail, cvHref, emailHref } = useContactLinks()
  const railButtonClassName =
    'flex h-11 w-11 items-center justify-center rounded-lg border border-border text-sm font-semibold'

  return (
    <div className="hidden h-full flex-col items-center gap-2 md:flex">
      <button
        type="button"
        aria-label={t('about.rail.expand')}
        aria-expanded={false}
        onClick={onToggleCollapsed}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-page-bg text-lg"
      >
        <span aria-hidden="true">»</span>
      </button>
      <img
        src={avatar}
        alt=""
        className="h-11 w-11 rounded-full object-cover"
      />
      <a
        href={emailHref}
        aria-label={t('about.email.ariaLabel')}
        className={`${railButtonClassName} bg-campaign text-onfill-text`}
      >
        @
      </a>
      <button
        type="button"
        aria-label={t('about.email.copy')}
        onClick={() => {
          void copyEmail()
        }}
        className={railButtonClassName}
      >
        <CopyIcon />
      </button>
      <a href={cvHref} download aria-label={t('about.cv.download')} className={railButtonClassName}>
        {t('about.cv.short')}
      </a>
      <a
        href={about.contact.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.github')}
        className={railButtonClassName}
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 7.83c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      </a>
      <a
        href={about.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.linkedin')}
        className={railButtonClassName}
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
        </svg>
      </a>
      <div className="mt-auto flex flex-col gap-2">
        <LanguageSwitcher compact />
        <ThemeSwitcher />
      </div>
    </div>
  )
}

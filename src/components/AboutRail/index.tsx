import avatar from '../../assets/avatar.jpeg'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'
import { CopyIcon } from '../ContactLinks/CopyIcon'
import { useContactLinks } from '../ContactLinks/useContactLinks'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ProfileIcon } from '../ProfileIcon'
import { ThemeSwitcher } from '../ThemeSwitcher'

const railButtonClassName =
  'flex h-11 w-11 items-center justify-center rounded-lg border border-border text-sm font-semibold'

export function AboutRail({
  onToggleCollapsed,
}: {
  onToggleCollapsed: () => void
}) {
  const { t } = useLanguage()
  const { copyEmail, copyStatusMessage, cvHref, emailHref } = useContactLinks()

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
      <p aria-live="polite" className="sr-only">
        {copyStatusMessage}
      </p>
      {copyStatusMessage && (
        <p
          aria-hidden="true"
          className="w-full wrap-break-words text-center text-xs text-muted-text"
        >
          {copyStatusMessage}
        </p>
      )}
      <a
        href={cvHref}
        download
        aria-label={t('about.cv.download')}
        className={railButtonClassName}
      >
        {t('about.cv.short')}
      </a>
      <a
        href={about.contact.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.github')}
        className={railButtonClassName}
      >
        <ProfileIcon profile="github" />
      </a>
      <a
        href={about.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.linkedin')}
        className={railButtonClassName}
      >
        <ProfileIcon profile="linkedin" />
      </a>
      <div className="mt-auto flex flex-col gap-2">
        <LanguageSwitcher compact />
        <ThemeSwitcher />
      </div>
    </div>
  )
}

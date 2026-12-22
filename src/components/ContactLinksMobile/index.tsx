import { about } from '../../data/entries'
import { useContactLinks } from '../ContactLinks/useContactLinks'
import { EmailCopyButton } from '../EmailCopyButton'
import { ProfileIcon } from '../ProfileIcon'

const iconButtonClassName = [
  'flex h-12 w-12 shrink-0 items-center justify-center rounded-lg',
  'border border-border text-text transition-colors hover:bg-card-bg',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text',
].join(' ')

export function ContactLinksMobile() {
  const { copyEmail, copyStatusMessage, cvHref, emailAddress, emailHref, t } =
    useContactLinks()

  return (
    <section aria-label={t('about.contact.label')} className="flex gap-2">
      <div className="relative flex min-w-0 flex-1">
        <p
          aria-live="polite"
          className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-muted-text"
        >
          {copyStatusMessage}
        </p>
        <EmailCopyButton
          compact
          copyEmail={copyEmail}
          copyLabel={t('about.email.copy')}
          emailAddress={emailAddress}
          emailHref={emailHref}
          emailLabel={t('about.email.ariaLabel')}
          text={t('about.email.button')}
        />
      </div>
      <a
        href={cvHref}
        download
        aria-label={t('about.cv.download')}
        className={`${iconButtonClassName} text-sm font-semibold`}
      >
        {t('about.cv.short')}
      </a>
      <a
        href={about.contact.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.github')}
        className={iconButtonClassName}
      >
        <ProfileIcon profile="github" />
      </a>
      <a
        href={about.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.linkedin')}
        className={iconButtonClassName}
      >
        <ProfileIcon profile="linkedin" />
      </a>
    </section>
  )
}

import { about } from '../../data/entries'
import { useContactLinks } from '../ContactLinks/useContactLinks'
import { EmailCopyButton } from '../EmailCopyButton'

const iconButtonClassName = [
  'flex h-12 w-12 shrink-0 items-center justify-center rounded-lg',
  'border border-border text-text transition-colors hover:bg-card-bg',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text',
].join(' ')

export function ContactLinksMobile() {
  const {
    copyEmail,
    copyStatusMessage,
    cvHref,
    emailAddress,
    emailHref,
    t,
  } = useContactLinks()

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
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 7.83c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      </a>
      <a
        href={about.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('about.profile.linkedin')}
        className={iconButtonClassName}
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
        </svg>
      </a>
    </section>
  )
}

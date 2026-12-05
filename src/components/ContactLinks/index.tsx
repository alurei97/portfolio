import { about } from '../../data/entries'
import { EmailCopyButton } from '../EmailCopyButton'
import { useContactLinks } from './useContactLinks'

const linkClassName =
  'flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-border px-3 py-2 text-sm font-semibold transition-colors hover:bg-card-bg'

export function ContactLinks() {
  const {
    copyEmail,
    copyStatusMessage,
    cvHref,
    emailAddress,
    emailHref,
    t,
  } = useContactLinks()
  const profileLinks = [
    {
      id: 'github',
      href: about.contact.github,
      label: t('about.profile.github'),
    },
    {
      id: 'linkedin',
      href: about.contact.linkedin,
      label: t('about.profile.linkedin'),
    },
  ]

  return (
    <section aria-label={t('about.contact.label')} className="space-y-2">
      <p aria-live="polite" className="text-center text-sm text-muted-text">
        {copyStatusMessage}
      </p>
      <EmailCopyButton
        copyEmail={copyEmail}
        copyLabel={t('about.email.copy')}
        emailAddress={emailAddress}
        emailHref={emailHref}
        emailLabel={t('about.email.ariaLabel')}
        text={t('about.email.button')}
      />
      <a href={cvHref} download className={linkClassName}>
        {t('about.cv.download')}
      </a>
      {profileLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {link.label}
        </a>
      ))}
    </section>
  )
}

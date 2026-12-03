import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

type CopyStatus = 'idle' | 'copied' | 'failed'

const linkClassName =
  'flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-border px-3 py-2 text-sm font-semibold transition-colors hover:bg-card-bg'

function supportsClipboardWriteText(
  value: unknown,
): value is Pick<Clipboard, 'writeText'> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'writeText' in value &&
    typeof value.writeText === 'function'
  )
}

function copyWithLegacyApi(text: string) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.className = 'fixed -left-[9999px] opacity-0'
  textarea.setAttribute('readonly', '')
  textarea.setAttribute('aria-hidden', 'true')
  document.body.appendChild(textarea)

  try {
    textarea.select()
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- legacy fallback required when Clipboard API is unavailable
    return document.execCommand('copy')
  } finally {
    textarea.remove()
  }
}

export function ContactLinks() {
  const { locale, t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const emailAddress = `${about.contact.email.user}@${about.contact.email.domain}`
  const cvHref = `${import.meta.env.BASE_URL}${about.contact.cv[locale]}`
  const emailHref = `mailto:${emailAddress}?subject=${encodeURIComponent(t('about.email.subject'))}`
  const copyStatusMessage =
    copyStatus === 'copied'
      ? t('about.email.copied')
      : copyStatus === 'failed'
        ? t('about.email.copyFailed')
        : ''
  const profileLinks = [
    {
      id: 'github',
      href: about.contact.github,
      label: 'GitHub',
    },
    {
      id: 'linkedin',
      href: about.contact.linkedin,
      label: 'LinkedIn',
    },
  ]

  useEffect(() => {
    if (copyStatus === 'idle') return

    const timeoutId = window.setTimeout(() => {
      setCopyStatus('idle')
    }, 1500)
    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [copyStatus])

  async function handleCopyEmail() {
    try {
      const clipboard: unknown = navigator.clipboard
      if (supportsClipboardWriteText(clipboard)) {
        await clipboard.writeText(emailAddress)
      } else if (!copyWithLegacyApi(emailAddress)) {
        throw new Error('Legacy clipboard copy failed')
      }

      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <section aria-label={t('about.contact.label')} className="space-y-2">
      <p aria-live="polite" className="text-sm text-muted-text text-center">
        {copyStatusMessage}
      </p>
      <div className="flex gap-2">
        <a
          href={emailHref}
          aria-label={t('about.email.ariaLabel')}
          className="flex min-h-12 min-w-12 flex-1 flex-col items-center justify-center rounded-lg bg-campaign px-3 py-1 text-base font-semibold text-onfill-text transition-opacity hover:opacity-90"
        >
          {t('about.email.button')}
          <span className="break-all text-[11px] font-normal">{emailAddress}</span>
        </a>
        <button
          type="button"
          aria-label={t('about.email.copy')}
          className="flex min-h-12 min-w-12 items-center justify-center rounded-lg border border-border text-text transition-colors hover:bg-card-bg"
          onClick={() => {
            void handleCopyEmail()
          }}
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
          </svg>
        </button>
      </div>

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

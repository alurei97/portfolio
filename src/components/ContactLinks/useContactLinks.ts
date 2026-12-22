import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { about, contactEmail } from '../../data/entries'

type CopyStatus = 'idle' | 'copied' | 'failed'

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
  const previousFocus = document.activeElement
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
    if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
      previousFocus.focus()
    }
  }
}

export function useContactLinks() {
  const { locale, t } = useLanguage()
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const emailAddress = contactEmail

  useEffect(() => {
    if (copyStatus === 'idle') return

    const timeoutId = window.setTimeout(() => {
      setCopyStatus('idle')
    }, 1500)
    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [copyStatus])

  async function copyEmail() {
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

  const copyStatusMessage =
    copyStatus === 'copied'
      ? t('about.email.copied')
      : copyStatus === 'failed'
        ? t('about.email.copyFailed')
        : ''

  return {
    copyEmail,
    copyStatusMessage,
    cvHref: `${import.meta.env.BASE_URL}${about.contact.cv[locale]}`,
    emailAddress,
    emailHref: `mailto:${emailAddress}?subject=${encodeURIComponent(t('about.email.subject'))}`,
    t,
  }
}

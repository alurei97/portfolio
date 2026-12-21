import { CopyIcon } from '../ContactLinks/CopyIcon'

type EmailCopyButtonProps = {
  compact?: boolean
  copyEmail: () => Promise<void>
  copyLabel: string
  emailAddress: string
  emailHref: string
  emailLabel: string
  text: string
}

const copyButtonClassName = [
  'flex h-12 w-12 shrink-0 items-center justify-center',
  'bg-page-bg text-text transition-colors hover:bg-card-bg',
  'focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text',
].join(' ')

export function EmailCopyButton({
  compact = false,
  copyEmail,
  copyLabel,
  emailAddress,
  emailHref,
  emailLabel,
  text,
}: EmailCopyButtonProps) {
  const containerClassName =
    'flex min-w-0 flex-1 overflow-hidden rounded-lg border border-border'

  const emailBaseClassName = [
    'flex min-w-0 flex-1 flex-col items-center justify-center',
    'bg-campaign text-onfill-text transition-opacity hover:opacity-80',
    'focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text',
  ].join(' ')
  const emailClassName = compact
    ? `${emailBaseClassName} px-2 text-sm font-semibold`
    : `${emailBaseClassName} px-3 py-1 text-base font-semibold`

  const addressClassName = compact
    ? 'max-w-full truncate text-xs font-normal'
    : 'break-all text-xs font-normal'

  return (
    <div className={`${containerClassName} ${compact ? 'h-12' : 'min-h-12'}`}>
      <a href={emailHref} aria-label={emailLabel} className={emailClassName}>
        {text}
        <span className={addressClassName}>{emailAddress}</span>
      </a>
      <span aria-hidden="true" className="w-px bg-border" />
      <button
        type="button"
        aria-label={copyLabel}
        className={copyButtonClassName}
        onClick={() => {
          void copyEmail()
        }}
      >
        <CopyIcon />
      </button>
    </div>
  )
}

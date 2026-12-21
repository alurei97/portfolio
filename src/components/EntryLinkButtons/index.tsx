import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'

const linkButtonClassName = [
  'inline-flex min-h-11 items-center gap-2 rounded-lg',
  'border border-border bg-page-bg px-3 text-sm font-semibold',
  'transition-colors hover:bg-card-bg',
].join(' ')

interface EntryLinkButtonsProps {
  entry: Entry
}

interface LinkIconProps {
  kind: 'playStore' | 'appStore' | 'github' | 'demo'
}

function LinkIcon({ kind }: LinkIconProps) {
  if (kind === 'github') {
    return (
      <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 7.83c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    )
  }

  if (kind === 'playStore') {
    return (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path d="M4.5 3.5 14.8 12 4.5 20.5c-.33-.29-.5-.72-.5-1.15V4.65c0-.43.17-.86.5-1.15Z" fill="currentColor" />
        <path d="m6.2 3.2 10.4 6.08-2 2.72L6.2 3.2Zm10.4 9.53L14.6 15.45 6.2 20.8l8.4-8.07Zm2.25-3.37c.7.41.7 1.45 0 1.86l-2.25 1.31-1.9-2.53 4.15-1.64Z" fill="currentColor" />
      </svg>
    )
  }

  if (kind === 'appStore') {
    return (
      <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
        <path d="M17.5 13.2c-.04-3.02 2.47-4.48 2.58-4.55-1.41-2.05-3.61-2.33-4.39-2.36-1.84-.19-3.62 1.09-4.56 1.09-.96 0-2.4-1.07-3.96-1.04-2.01.03-3.88 1.18-4.92 3.01-2.12 3.66-.54 9.05 1.5 12.01 1.02 1.47 2.22 3.12 3.8 3.06 1.54-.06 2.12-.98 3.98-.98 1.84 0 2.38.98 3.99.94 1.65-.02 2.69-1.48 3.67-2.96 1.17-1.68 1.64-3.32 1.67-3.4-.04-.02-3.32-1.27-3.36-4.82ZM14.33 4.31c.84-1.04 1.42-2.46 1.26-3.89-1.22.05-2.76.84-3.63 1.85-.78.91-1.47 2.38-1.29 3.78 1.38.1 2.78-.69 3.66-1.74Z" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M14 4h6m0 0v6m0-6-9 9" />
    </svg>
  )
}

export function EntryLinkButtons({ entry }: EntryLinkButtonsProps) {
  const { t } = useLanguage()
  const links: [LinkIconProps['kind'], string | undefined, string][] = [
    ['playStore', entry.links?.playStore, t('entry.link.playStore')],
    ['appStore', entry.links?.appStore, t('entry.link.appStore')],
    ['github', entry.links?.github, t('entry.link.github')],
    ['demo', entry.links?.demo, t('entry.link.demo')],
  ]
  const availableLinks = links.filter(
    (link): link is [LinkIconProps['kind'], string, string] => Boolean(link[1]),
  )

  if (availableLinks.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-2">
      {availableLinks.map(([kind, href, label]) => (
        <a
          key={kind}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkButtonClassName}
        >
          <LinkIcon kind={kind} />
          {label}
        </a>
      ))}
    </div>
  )
}

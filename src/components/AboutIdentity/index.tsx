import avatar from '../../assets/avatar.jpeg'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

type AboutIdentityProps = {
  headingId: string
  compact?: boolean
}

export function AboutIdentity({
  headingId,
  compact = false,
}: AboutIdentityProps) {
  const { locale } = useLanguage()

  const headerClassName = compact
    ? 'flex items-center gap-3'
    : 'shrink-0 pb-3.5'
  const avatarClassName = compact
    ? 'h-10 w-10 shrink-0 rounded-full object-cover'
    : 'h-12 w-12 rounded-full object-cover'

  return (
    <header className={headerClassName}>
      <img src={avatar} alt="" className={avatarClassName} />
      <div>
        <h2 id={headingId} className="text-2xl">
          {about.name[locale]}
        </h2>
        <p className="text-sm text-muted-text">{about.role[locale]}</p>
      </div>
    </header>
  )
}

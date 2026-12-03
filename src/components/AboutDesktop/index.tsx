import { useState } from 'react'
import { LanguageSwitcher } from '../LanguageSwitcher'
import { ThemeSwitcher } from '../ThemeSwitcher'
import { ContactLinks } from '../ContactLinks'
import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'
import avatar from '../../assets/avatar.jpeg'

export function AboutDesktop() {
  const { locale, t } = useLanguage()
  const [isBioExpanded, setIsBioExpanded] = useState(false)
  const bioText = isBioExpanded ? about.bioLong[locale] : about.bioShort[locale]
  const bioToggleLabel = t(
    isBioExpanded ? 'about.bio.readLess' : 'about.bio.readMore',
  )

  const stackGroups = [
    { id: 'main', label: t('about.stack.main'), items: about.stack.main },
    { id: 'also', label: t('about.stack.also'), items: about.stack.also },
    {
      id: 'learning',
      label: t('about.stack.learning'),
      items: about.stack.learning,
    },
  ]

  function toggleBio() {
    setIsBioExpanded((expanded) => !expanded)
  }

  return (
    <aside className="flex flex-col md:sticky md:top-8 md:h-[calc(100dvh-4rem)] md:self-start md:overflow-y-auto">
      <header className="shrink-0 pb-3.5">
        <img
          src={avatar}
          alt=""
          className="h-12 w-12 rounded-full object-cover"
        />
        <h2 id="about-name" className="pt-2 text-2xl">
          Alejandro Luque Reigal
        </h2>
        <p className="text-sm text-muted-text">{about.role[locale]}</p>
      </header>

      <div
        role="region"
        aria-labelledby="about-name"
        tabIndex={0}
        className="flex flex-col gap-3.5 
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text 
          md:min-h-32 md:flex-1 md:overflow-y-auto md:overscroll-contain 
          md:pr-2 md:scrollbar-thin md:[scrollbar-color:var(--color-border)_var(--color-card-bg)]"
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

        {stackGroups.map((group) => (
          <section key={group.id} aria-labelledby={`stack-${group.id}`}>
            <h3
              id={`stack-${group.id}`}
              className="mb-2 text-sm text-muted-text"
            >
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-card-bg px-2 py-1 text-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <footer className="mt-auto shrink-0 bg-page-bg pt-3">
        <ContactLinks />
        <div className="flex items-center justify-between pt-3">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </footer>
    </aside>
  )
}

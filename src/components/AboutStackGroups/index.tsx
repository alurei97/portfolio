import { useLanguage } from '../../context/LanguageContext'
import { about } from '../../data/entries'

type AboutStackGroupsProps = {
  idPrefix: 'desktop' | 'mobile'
}

export function AboutStackGroups({ idPrefix }: AboutStackGroupsProps) {
  const { t } = useLanguage()
  const stackGroups = [
    { id: 'main', label: t('about.stack.main'), items: about.stack.main },
    { id: 'also', label: t('about.stack.also'), items: about.stack.also },
    {
      id: 'learning',
      label: t('about.stack.learning'),
      items: about.stack.learning,
    },
  ]

  return stackGroups.map((group) => (
    <section key={group.id} aria-labelledby={`stack-${idPrefix}-${group.id}`}>
      <h3
        id={`stack-${idPrefix}-${group.id}`}
        className="mb-2 text-sm text-muted-text"
      >
        {group.label}
      </h3>
      <ul className="flex flex-wrap gap-1 ">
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
  ))
}

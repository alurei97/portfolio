import { useLanguage } from '../../context/LanguageContext'
import { useEntrySelection } from '../../hooks/useEntrySelection'
import { Timeline } from '../Timeline'

export function MainArea() {
  const { t } = useLanguage()
  const { selectedEntryId, selectEntry } = useEntrySelection()

  return (
    <section className="themed-scrollbar min-w-0 md:h-dvh md:overflow-auto md:overscroll-contain md:pl-6 md:pr-1">
      <div className="h-8" aria-hidden="true" />
      <h1 className="text-3xl">{t('timeline.title')}</h1>
      <Timeline selectedEntryId={selectedEntryId} onSelectEntry={selectEntry} />
    </section>
  )
}

import { useLanguage } from '../../context/LanguageContext'

export function MainArea() {
  const { t } = useLanguage()

  return (
    <section className="min-w-0 text-3xl md:h-[calc(100dvh-4rem)] md:overflow-y-auto md:overscroll-contain md:pl-6">
      <h1>{t('timeline.title')}</h1>
    </section>
  )
}

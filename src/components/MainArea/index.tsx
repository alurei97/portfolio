import { useLanguage } from '../../context/LanguageContext'

export function MainArea() {
  const { t } = useLanguage()

  return (
    <section className="md:pl-6 text-3xl">
      <h1>{t('timeline.title')}</h1>
    </section>
  )
}

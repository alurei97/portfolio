import { useLanguage } from '../../context/LanguageContext'

export function MainArea() {
  const { t } = useLanguage()

  return (
    <section>
      <h1>{t('timeline.title')}</h1>
    </section>
  )
}

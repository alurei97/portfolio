import { useLanguage } from '../../context/LanguageContext'

export type ViewMode = 'timeline' | 'list'

interface ViewSwitcherProps {
  view: ViewMode
  onChange: (view: ViewMode) => void
}

export function ViewSwitcher({ view, onChange }: ViewSwitcherProps) {
  const { t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t('timeline.view.label')}
      data-view-switcher
      className="flex w-fit items-center overflow-hidden rounded-full border border-border bg-page-bg"
    >
      <button
        type="button"
        aria-pressed={view === 'timeline'}
        onClick={() => {
          onChange(view === 'timeline' ? 'list' : 'timeline')
        }}
        className={`min-h-12 px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text ${
          view === 'timeline'
            ? 'bg-campaign text-onfill-text hover:opacity-90'
            : 'text-muted-text hover:bg-card-bg hover:text-text'
        }`}
      >
        {t('timeline.view.timeline')}
      </button>
      <button
        type="button"
        aria-pressed={view === 'list'}
        onClick={() => {
          onChange(view === 'list' ? 'timeline' : 'list')
        }}
        className={`min-h-12 px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-text ${
          view === 'list'
            ? 'bg-campaign text-onfill-text hover:opacity-90'
            : 'text-muted-text hover:bg-card-bg hover:text-text'
        }`}
      >
        {t('timeline.view.list')}
      </button>
    </div>
  )
}

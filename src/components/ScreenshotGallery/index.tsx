import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'

const screenshotButtonClassName = [
  'block aspect-3/4 w-full overflow-hidden rounded-lg',
  'border border-border bg-page-bg',
  'focus-visible:outline-2 focus-visible:outline-offset-2',
  'focus-visible:outline-text',
].join(' ')

interface ScreenshotGalleryProps {
  screenshots: NonNullable<Entry['screenshots']>
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const { locale, t } = useLanguage()
  const [fullscreenScreenshot, setFullscreenScreenshot] =
    useState<(typeof screenshots)[number] | null>(null)

  useEffect(() => {
    if (!fullscreenScreenshot) {
      return
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setFullscreenScreenshot(null)
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [fullscreenScreenshot])

  return (
    <>
      <section className="mt-4">
        <h3 className="text-sm font-semibold">{t('entry.detail.screenshots')}</h3>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {screenshots.map((screenshot) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => {
                setFullscreenScreenshot(screenshot)
              }}
              aria-label={t('entry.screenshot.open', {
                alt: screenshot.alt[locale],
              })}
              className={screenshotButtonClassName}
            >
              <img
                src={screenshot.src}
                alt={screenshot.alt[locale]}
                width={screenshot.w}
                height={screenshot.h}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>
      {fullscreenScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenScreenshot.alt[locale]}
          data-selection-controls
          className="fixed inset-0 z-100 flex items-center justify-center bg-page-bg/95 p-4 backdrop-blur-sm"
          onClick={() => {
            setFullscreenScreenshot(null)
          }}
        >
          <button
            type="button"
            aria-label={t('entry.screenshot.close')}
            onClick={() => {
              setFullscreenScreenshot(null)
            }}
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card-bg text-xl text-text"
          >
            <span aria-hidden="true">×</span>
          </button>
          <img
            src={fullscreenScreenshot.src}
            alt={fullscreenScreenshot.alt[locale]}
            width={fullscreenScreenshot.w}
            height={fullscreenScreenshot.h}
            className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] rounded-lg object-contain"
            onClick={(event) => {
              event.stopPropagation()
            }}
          />
        </div>
      )}
    </>
  )
}

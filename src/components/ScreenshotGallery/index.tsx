import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import type { Entry } from '../../data/types'
import { isolateModal } from '../../lib/isolateModal'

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
  const [fullscreenScreenshot, setFullscreenScreenshot] = useState<
    (typeof screenshots)[number] | null
  >(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!fullscreenScreenshot) {
      return
    }

    const previousFocus = document.activeElement
    closeRef.current?.focus()
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }
    const restoreBackground = isolateModal(dialog)
    return () => {
      restoreBackground()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus()
      }
    }
  }, [fullscreenScreenshot])

  return (
    <>
      <section className="mt-4">
        <h3 className="text-sm font-semibold">
          {t('entry.detail.screenshots')}
        </h3>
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
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </section>
      {fullscreenScreenshot && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={fullscreenScreenshot.alt[locale]}
          data-selection-controls
          className="fixed inset-0 z-100 flex items-center justify-center bg-page-bg/95 p-4 backdrop-blur-sm"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              setFullscreenScreenshot(null)
            } else if (event.key === 'Tab') {
              event.preventDefault()
              event.stopPropagation()
              closeRef.current?.focus()
            }
          }}
          onClick={() => {
            setFullscreenScreenshot(null)
          }}
        >
          <button
            ref={closeRef}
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

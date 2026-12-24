import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { LanguageContext } from '../../context/LanguageContext'
import { entries } from '../../data/entries'
import type { EntryType, Status } from '../../data/types'
import { strings } from '../../i18n/strings'
import { TimelineCard } from './index'

function renderCard(type: EntryType, status: Status, isDimmed: boolean) {
  return renderToStaticMarkup(
    <LanguageContext
      value={{
        locale: 'en',
        setLocale: vi.fn(),
        t: (key) => strings.en[key] ?? key,
      }}
    >
      <TimelineCard
        item={{
          entry: { ...entries[0], type, status },
          top: 0,
          height: 150,
          durationMonths: 12,
          subLane: 0,
          subLaneCount: 1,
        }}
        isSelected={false}
        isDimmed={isDimmed}
        onSelect={vi.fn()}
      />
    </LanguageContext>,
  )
}

describe('TimelineCard', () => {
  it.each(['campaign', 'sidequest', 'training'] as const)(
    'dims the %s fill without dimming its text',
    (type) => {
      const dimmed = renderCard(type, 'done', true)
      const normal = renderCard(type, 'done', false)

      expect(dimmed).toContain(`bg-${type}-dim text-${type}-dim-text`)
      expect(dimmed).not.toContain('opacity-')
      expect(normal).toContain(`bg-${type} text-onfill-text`)
    },
  )

  it.each(['planned', 'ongoing'] as const)(
    'dims only the outline of a %s card',
    (status) => {
      const html = renderCard('training', status, true)
      expect(html).toContain('border-training-foreground/70')
      expect(html).toContain('text-training-foreground')
      expect(html).not.toContain('opacity-')
    },
  )
})

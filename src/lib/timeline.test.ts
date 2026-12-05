import { describe, expect, it } from 'vitest'
import type { Entry } from '../data/types'
import { layoutLane, monthsBetween } from './timeline'

const entry = (
  id: string,
  start: string,
  end?: string,
  status: Entry['status'] = 'done',
  type: Entry['type'] = 'campaign',
): Entry => ({
  id,
  type,
  status,
  title: { en: id, es: id },
  start,
  end,
  tagline: { en: '', es: '' },
  summary: { en: '', es: '' },
  highlights: { en: [], es: [] },
  tech: { legendary: [], common: [] },
})

describe('monthsBetween', () => {
  it('counts the start and end months inclusively', () => {
    expect(monthsBetween('2024-01', '2024-01')).toBe(1)
    expect(monthsBetween('2024-01', '2024-03')).toBe(3)
  })

  it('rejects an end month before the start month', () => {
    expect(() => monthsBetween('2024-03', '2024-01')).toThrow()
  })
})

describe('layoutLane', () => {
  it('uses 4px per month and 36px minimum height', () => {
    const items = layoutLane(
      [entry('one-week', '2024-03', '2024-03')],
      { maxDate: '2024-03', today: '2024-03-01' },
    )

    expect(items[0]).toMatchObject({ top: 0, height: 36, subLane: 0, subLaneCount: 1 })
  })

  it('places overlapping items in side-by-side sub-lanes', () => {
    const items = layoutLane(
      [
        entry('first', '2024-01', '2024-03'),
        entry('second', '2024-02', '2024-04'),
        entry('third', '2024-05', '2024-06'),
      ],
      { maxDate: '2024-06', today: '2024-06-01' },
    )

    expect(items[0]).toMatchObject({ subLane: 0, subLaneCount: 2 })
    expect(items[1]).toMatchObject({ subLane: 1, subLaneCount: 2 })
    expect(items[2]).toMatchObject({ subLane: 0, subLaneCount: 1 })
  })

  it('treats same-month items as overlapping', () => {
    const items = layoutLane(
      [entry('one', '2024-02', '2024-02'), entry('two', '2024-02', '2024-02')],
      { maxDate: '2024-02', today: '2024-02-01' },
    )

    expect(items.map((item) => item.subLane)).toEqual([0, 1])
    expect(items.every((item) => item.subLaneCount === 2)).toBe(true)
  })

  it('ends ongoing items at today', () => {
    const items = layoutLane(
      [entry('ongoing', '2024-10', undefined, 'ongoing')],
      { maxDate: '2025-01', today: '2025-01' },
    )

    expect(items[0]).toMatchObject({ top: 0, height: 36 })
  })

  it('renders planned items as a 36px minimum-height item', () => {
    const items = layoutLane(
      [entry('planned', '2025-03', undefined, 'planned')],
      { maxDate: '2025-04', today: '2025-01' },
    )

    expect(items[0]).toMatchObject({ top: 4, height: 36, subLane: 0, subLaneCount: 1 })
  })
})

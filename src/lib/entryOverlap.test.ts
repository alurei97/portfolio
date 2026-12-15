import { describe, expect, it } from 'vitest'
import type { Entry } from '../data/types'
import { findOverlappingEntries, getEntryRange } from './entryOverlap'

function entry(
  id: string,
  start: string,
  end: string,
  status: 'done' | 'ongoing' | 'planned' = 'done',
): Entry {
  return {
    id,
    type: 'campaign',
    status,
    title: { en: id, es: id },
    tagline: { en: '', es: '' },
    summary: { en: '', es: '' },
    highlights: { en: [], es: [] },
    tech: { legendary: [], common: [] },
    start,
    end: status === 'ongoing' ? undefined : end,
  }
}

describe('entry overlap', () => {
  it('finds entries whose date ranges intersect', () => {
    const selected = entry('selected', '2024-01', '2024-06')
    const overlapping = entry('overlapping', '2024-05', '2024-08')
    const separate = entry('separate', '2023-01', '2023-12')

    expect(
      findOverlappingEntries(selected, [selected, overlapping, separate], '2026-12'),
    ).toEqual([overlapping])
  })

  it('uses the supplied today month for ongoing entries', () => {
    const ongoing = entry('ongoing', '2026-09', '2026-12', 'ongoing')
    expect(getEntryRange(ongoing, '2026-12')).toEqual([202609, 202612])
  })
})

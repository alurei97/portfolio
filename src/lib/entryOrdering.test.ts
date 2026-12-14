import { describe, expect, it } from 'vitest'
import type { Entry } from '../data/types'
import { orderEntries } from './entryOrdering'

function entry(
  id: string,
  options: Partial<Entry> = {},
): Entry {
  return {
    id,
    type: 'campaign',
    status: 'done',
    start: '2024-01',
    end: '2024-02',
    title: { en: id, es: id },
    tagline: { en: '', es: '' },
    summary: { en: '', es: '' },
    highlights: { en: [], es: [] },
    tech: { legendary: [], common: [] },
    ...options,
  }
}

describe('orderEntries', () => {
  it('orders planned entries first, then start and end dates newest first', () => {
    const input = [
      entry('older', { start: '2022-01', end: '2025-01' }),
      entry('short', { start: '2024-01', end: '2024-02' }),
      entry('long', { start: '2024-01', end: '2024-05' }),
      entry('ongoing', { start: '2024-01', end: undefined, status: 'ongoing' }),
      entry('planned-undated', { start: undefined, end: undefined, status: 'planned' }),
      entry('planned-dated', { start: '2021-01', end: undefined, status: 'planned' }),
    ]

    expect(orderEntries(input).map(({ id }) => id)).toEqual([
      'planned-dated',
      'planned-undated',
      'ongoing',
      'long',
      'short',
      'older',
    ])
    expect(input[0].id).toBe('older')
  })

  it('breaks date ties by type, English title, then id regardless of input order', () => {
    const input = [
      entry('training', { type: 'training', title: { en: 'A', es: 'A' } }),
      entry('z', { title: { en: 'Same', es: 'A' } }),
      entry('sidequest', { type: 'sidequest', title: { en: 'A', es: 'A' } }),
      entry('a', { title: { en: 'Same', es: 'Z' } }),
      entry('first', { title: { en: 'Alpha', es: 'Z' } }),
    ]
    const expected = ['first', 'a', 'z', 'sidequest', 'training']

    expect(orderEntries(input).map(({ id }) => id)).toEqual(expected)
    expect(orderEntries([...input].reverse()).map(({ id }) => id)).toEqual(expected)
  })

  it('rejects missing dates for non-planned entries', () => {
    expect(() => orderEntries([entry('missing-start', { start: undefined })])).toThrow(
      'Entry "missing-start" must have a start month.',
    )
    expect(() => orderEntries([entry('missing-end', { end: undefined })])).toThrow(
      'Done entry "missing-end" must have an end month.',
    )
  })
})

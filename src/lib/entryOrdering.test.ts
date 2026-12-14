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
  it('orders by status, then end date and duration within a lane', () => {
    const input = [
      entry('research-assistant', { start: '2025-05', end: '2025-09' }),
      entry('senior-flutter-developer', { start: '2025-02', end: '2026-09' }),
      entry('short-same-end', { start: '2025-01', end: '2025-09' }),
      entry('long-same-end', { start: '2023-01', end: '2025-09' }),
      entry('ongoing', {
        start: '2024-01',
        end: undefined,
        status: 'ongoing',
      }),
      entry('planned-undated', {
        start: undefined,
        end: undefined,
        status: 'planned',
      }),
      entry('planned-dated', {
        start: '2021-01',
        end: undefined,
        status: 'planned',
      }),
    ]

    expect(orderEntries(input, '2025-09').map(({ id }) => id)).toEqual([
      'planned-dated',
      'planned-undated',
      'ongoing',
      'senior-flutter-developer',
      'long-same-end',
      'short-same-end',
      'research-assistant',
    ])
    expect(input[0].id).toBe('research-assistant')
  })

  it('groups lanes on equal end dates without overriding date order', () => {
    const input = [
      entry('campaign-short', { type: 'campaign', start: '2024-02', end: '2024-03' }),
      entry('sidequest-long', { type: 'sidequest', start: '2023-01', end: '2024-03' }),
      entry('campaign-long', { type: 'campaign', start: '2023-06', end: '2024-03' }),
      entry('newer-training', { type: 'training', start: '2024-01', end: '2024-04' }),
      entry('sidequest-short', { type: 'sidequest', start: '2024-01', end: '2024-03' }),
    ]

    expect(orderEntries(input, '2024-04').map(({ id }) => id)).toEqual([
      'newer-training',
      'campaign-long',
      'campaign-short',
      'sidequest-long',
      'sidequest-short',
    ])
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

    expect(orderEntries(input, '2024-02').map(({ id }) => id)).toEqual(expected)
    expect(
      orderEntries([...input].reverse(), '2024-02').map(({ id }) => id),
    ).toEqual(expected)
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

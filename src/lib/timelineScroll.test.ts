import { describe, expect, it } from 'vitest'
import { getTimelineScrollOffset } from './timelineScroll'

describe('getTimelineScrollOffset', () => {
  const visible = { start: 100, end: 400 }

  it('only scrolls enough to reveal a card outside the visible area', () => {
    expect(getTimelineScrollOffset({ start: 120, end: 300 }, visible)).toBe(0)
    expect(getTimelineScrollOffset({ start: 330, end: 450 }, visible)).toBe(50)
    expect(getTimelineScrollOffset({ start: 70, end: 200 }, visible)).toBe(-30)
  })

  it('aligns the start of a card larger than the visible area', () => {
    expect(getTimelineScrollOffset({ start: 150, end: 500 }, visible)).toBe(50)
  })
})

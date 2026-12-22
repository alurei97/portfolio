import { describe, expect, it } from 'vitest'
import {
  getSheetDragOffset,
  getSwipeEntryIndex,
  shouldCloseSheet,
} from './sheetSwipe'

describe('sheet swipe', () => {
  const start = { x: 100, y: 200 }

  it('tracks downward movement but ignores upward and sideways movement', () => {
    expect(getSheetDragOffset(start, { x: 105, y: 260 })).toBe(60)
    expect(getSheetDragOffset(start, { x: 100, y: 180 })).toBe(0)
    expect(getSheetDragOffset(start, { x: 180, y: 260 })).toBe(0)
  })

  it('closes only after a downward swipe of at least 80 pixels', () => {
    expect(shouldCloseSheet(start, { x: 100, y: 279 })).toBe(false)
    expect(shouldCloseSheet(start, { x: 100, y: 280 })).toBe(true)
    expect(shouldCloseSheet(start, { x: 200, y: 280 })).toBe(false)
  })

  it('navigates left to next and right to previous only for horizontal swipes', () => {
    expect(getSwipeEntryIndex(start, { x: 20, y: 210 }, 1, 3)).toBe(2)
    expect(getSwipeEntryIndex(start, { x: 180, y: 210 }, 1, 3)).toBe(0)
    expect(getSwipeEntryIndex(start, { x: 21, y: 200 }, 1, 3)).toBeNull()
    expect(getSwipeEntryIndex(start, { x: 20, y: 280 }, 1, 3)).toBeNull()
  })

  it('does not navigate past the first or last entry or from an invalid index', () => {
    expect(getSwipeEntryIndex(start, { x: 180, y: 200 }, 0, 3)).toBeNull()
    expect(getSwipeEntryIndex(start, { x: 20, y: 200 }, 2, 3)).toBeNull()
    expect(getSwipeEntryIndex(start, { x: 20, y: 200 }, -1, 3)).toBeNull()
  })
})

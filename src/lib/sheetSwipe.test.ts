import { describe, expect, it } from 'vitest'
import { getSheetDragOffset, shouldCloseSheet } from './sheetSwipe'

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
})

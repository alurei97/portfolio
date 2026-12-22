export interface SwipePosition {
  x: number
  y: number
}

export function getSheetDragOffset(
  start: SwipePosition,
  current: SwipePosition,
) {
  const deltaX = current.x - start.x
  const deltaY = current.y - start.y
  return deltaY > 0 && deltaY > Math.abs(deltaX) ? deltaY : 0
}

export function shouldCloseSheet(start: SwipePosition, current: SwipePosition) {
  return getSheetDragOffset(start, current) >= 80
}

export function getSwipeEntryIndex(
  start: SwipePosition,
  current: SwipePosition,
  selectedIndex: number,
  entryCount: number,
): number | null {
  const deltaX = current.x - start.x
  const deltaY = current.y - start.y
  if (
    Math.abs(deltaX) < 80 ||
    Math.abs(deltaX) <= Math.abs(deltaY) ||
    selectedIndex < 0 ||
    selectedIndex >= entryCount
  ) {
    return null
  }
  const nextIndex = selectedIndex + (deltaX < 0 ? 1 : -1)
  return nextIndex >= 0 && nextIndex < entryCount ? nextIndex : null
}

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

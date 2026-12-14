interface Range {
  start: number
  end: number
}

// Works on a single axis: pass left/right for horizontal, top/bottom for vertical.
export function getTimelineScrollOffset(card: Range, visible: Range): number {
  if (card.start < visible.start || card.end - card.start > visible.end - visible.start) {
    return card.start - visible.start
  }
  if (card.end > visible.end) {
    return card.end - visible.end
  }
  return 0
}

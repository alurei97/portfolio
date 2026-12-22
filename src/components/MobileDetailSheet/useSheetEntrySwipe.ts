import { useRef } from 'react'
import type { MouseEvent, TouchEvent } from 'react'
import type { Entry } from '../../data/types'
import { getSwipeEntryIndex, type SwipePosition } from '../../lib/sheetSwipe'

interface SwipeStart extends SwipePosition {
  identifier: number
}

export function useSheetEntrySwipe(
  entries: Entry[],
  selectedEntryId: string,
  onSelectEntry: (id: string) => void,
  disabled: boolean,
) {
  const startRef = useRef<SwipeStart | null>(null)
  const suppressClickUntilRef = useRef(0)
  const contentRef = useRef<HTMLDivElement>(null)

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    startRef.current = null
    suppressClickUntilRef.current = 0
    const target = event.target
    if (
      disabled ||
      event.touches.length !== 1 ||
      !(target instanceof Element) ||
      target.closest(
        'button, a, input, select, textarea, summary, details, [contenteditable="true"]',
      ) ||
      target.closest('[role="dialog"]') !== event.currentTarget
    ) {
      return
    }

    const touch = event.changedTouches.item(0)
    if (touch) {
      startRef.current = {
        identifier: touch.identifier,
        x: touch.clientX,
        y: touch.clientY,
      }
    }
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = startRef.current
    startRef.current = null
    if (disabled || !start || event.touches.length !== 0) {
      return
    }
    const touch = Array.from(event.changedTouches).find(
      (item) => item.identifier === start.identifier,
    )
    if (!touch) {
      return
    }
    const nextIndex = getSwipeEntryIndex(
      start,
      { x: touch.clientX, y: touch.clientY },
      entries.findIndex((entry) => entry.id === selectedEntryId),
      entries.length,
    )
    if (nextIndex !== null) {
      suppressClickUntilRef.current = performance.now() + 400
      onSelectEntry(entries[nextIndex].id)
      contentRef.current?.scrollTo({ top: 0 })
    }
  }

  function handleClickCapture(event: MouseEvent<HTMLElement>) {
    if (
      performance.now() < suppressClickUntilRef.current &&
      event.detail !== 0
    ) {
      event.preventDefault()
      event.stopPropagation()
    }
    suppressClickUntilRef.current = 0
  }

  return {
    contentRef,
    swipeProps: {
      onTouchStart: handleTouchStart,
      onTouchEnd: handleTouchEnd,
      onTouchCancel: () => {
        startRef.current = null
      },
      onClickCapture: handleClickCapture,
    },
  }
}

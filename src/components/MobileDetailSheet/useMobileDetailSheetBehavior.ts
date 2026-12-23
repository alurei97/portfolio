import { useEffect, useRef, useState } from 'react'
import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  TouchEvent as ReactTouchEvent,
} from 'react'
import {
  getSheetDragOffset,
  shouldCloseSheet,
  type SwipePosition,
} from '../../lib/sheetSwipe'
import { isolateModal } from '../../lib/isolateModal'

const focusableElementSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'

export function useMobileDetailSheetBehavior(onClose: () => void) {
  const dialogRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const swipeStartRef = useRef<SwipePosition | null>(null)
  const suppressClickRef = useRef(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  useEffect(() => {
    const mobileViewport = window.matchMedia('(max-width: 767px)')
    const originalBodyOverflow = document.body.style.overflow
    let previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    let restoreBackground: (() => void) | null = null

    function syncBodyScrollLock() {
      if (mobileViewport.matches) {
        document.body.style.overflow = 'hidden'
        if (
          !restoreBackground &&
          (!previousFocus ||
            previousFocus === document.body ||
            previousFocus.getClientRects().length === 0)
        ) {
          previousFocus =
            Array.from(
              document.querySelectorAll<HTMLElement>(
                '[data-list-card][aria-pressed="true"]',
              ),
            ).find((card) => card.getClientRects().length > 0) ?? null
        }
        closeButtonRef.current?.focus()
        if (!restoreBackground && dialogRef.current) {
          restoreBackground = isolateModal(dialogRef.current)
        }
      } else {
        restoreBackground?.()
        restoreBackground = null
        document.body.style.overflow = originalBodyOverflow
        if (dialogRef.current?.contains(document.activeElement)) {
          document
            .querySelector<HTMLElement>(
              '[data-timeline-detail] button:not([disabled])',
            )
            ?.focus()
        }
      }
    }

    function keepFocusInDialog(event: FocusEvent) {
      if (
        mobileViewport.matches &&
        dialogRef.current &&
        event.target instanceof Node &&
        !dialogRef.current.contains(event.target)
      ) {
        closeButtonRef.current?.focus()
      }
    }

    syncBodyScrollLock()
    mobileViewport.addEventListener('change', syncBodyScrollLock)
    document.addEventListener('focusin', keepFocusInDialog)
    return () => {
      mobileViewport.removeEventListener('change', syncBodyScrollLock)
      document.removeEventListener('focusin', keepFocusInDialog)
      restoreBackground?.()
      document.body.style.overflow = originalBodyOverflow
      if (
        mobileViewport.matches &&
        previousFocus?.isConnected &&
        previousFocus.getClientRects().length > 0
      ) {
        previousFocus.focus()
      }
    }
  }, [])

  function handleDialogKeyDown(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') {
      const openDetails =
        event.target instanceof Element
          ? event.target.closest<HTMLDetailsElement>('details[open]')
          : null
      if (openDetails) {
        openDetails.open = false
        openDetails.querySelector('summary')?.focus()
      } else {
        onClose()
      }
      event.preventDefault()
      event.stopPropagation()
      return
    }

    if (event.key !== 'Tab' || !dialogRef.current) {
      return
    }

    const dialog = dialogRef.current
    const focusableElements = Array.from(
      dialog.querySelectorAll<HTMLElement>(focusableElementSelector),
    ).filter((element) => element.getClientRects().length > 0)

    if (focusableElements.length === 0) {
      event.preventDefault()
      dialog.focus()
      return
    }

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement.focus()
    }
  }

  function startSwipe(x: number, y: number) {
    suppressClickRef.current = false
    swipeStartRef.current = { x, y }
  }

  function moveSwipe(x: number, y: number) {
    const start = swipeStartRef.current
    if (!start) {
      return
    }

    const deltaX = x - start.x
    const deltaY = y - start.y
    if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
      suppressClickRef.current = true
    }
    const offset = getSheetDragOffset(start, { x, y })
    if (offset > 0) {
      setIsDragging(true)
      setDragOffset(offset)
    } else {
      setIsDragging(false)
      setDragOffset(0)
    }
  }

  function resetSwipe() {
    swipeStartRef.current = null
    setIsDragging(false)
    setDragOffset(0)
  }

  function finishSwipe(x: number, y: number) {
    const start = swipeStartRef.current
    if (start && shouldCloseSheet(start, { x, y })) {
      suppressClickRef.current = true
      onClose()
    }
    resetSwipe()
  }

  function handleSwipeStart(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') {
      return
    }

    suppressClickRef.current = false
    if (event.target !== event.currentTarget) {
      return
    }

    startSwipe(event.clientX, event.clientY)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handleSwipeMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch') {
      moveSwipe(event.clientX, event.clientY)
    }
  }

  function handleSwipeEnd(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') {
      return
    }

    finishSwipe(event.clientX, event.clientY)
  }

  function handleTouchSwipeStart(event: ReactTouchEvent<HTMLDivElement>) {
    suppressClickRef.current = false
    if (
      event.touches.length !== 1 ||
      (event.target instanceof Element && event.target.closest('details[open]'))
    ) {
      resetSwipe()
      return
    }

    const touch = event.changedTouches.item(0)
    if (touch) {
      startSwipe(touch.clientX, touch.clientY)
    }
  }

  function handleTouchSwipeMove(event: ReactTouchEvent<HTMLDivElement>) {
    if (event.touches.length !== 1) {
      resetSwipe()
      return
    }
    const touch = event.touches.item(0)
    if (touch) {
      moveSwipe(touch.clientX, touch.clientY)
    }
  }

  function handleTouchSwipeEnd(event: ReactTouchEvent<HTMLDivElement>) {
    const touch = event.changedTouches.item(0)
    if (touch) {
      finishSwipe(touch.clientX, touch.clientY)
    } else {
      resetSwipe()
    }
  }

  const swipeAreaProps = {
    onPointerDown: handleSwipeStart,
    onPointerMove: handleSwipeMove,
    onPointerUp: handleSwipeEnd,
    onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== 'touch') {
        resetSwipe()
      }
    },
    onTouchStart: handleTouchSwipeStart,
    onTouchMove: handleTouchSwipeMove,
    onTouchEnd: handleTouchSwipeEnd,
    onTouchCancel: resetSwipe,
    onClickCapture: (event: ReactMouseEvent<HTMLDivElement>) => {
      if (suppressClickRef.current && event.detail !== 0) {
        event.preventDefault()
        event.stopPropagation()
      }
      suppressClickRef.current = false
    },
  }

  return {
    closeButtonRef,
    dialogRef,
    dragOffset,
    handleDialogKeyDown,
    isDragging,
    swipeAreaProps,
  }
}

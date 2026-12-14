import { useLayoutEffect, type RefObject } from 'react'
import { getTimelineScrollOffset } from '../lib/timelineScroll'

export function useTimelineAutoPan(
  selectedEntryId: string | null,
  containerRef: RefObject<HTMLDivElement | null>,
) {
  useLayoutEffect(() => {
    if (!selectedEntryId) {
      return
    }

    function revealSelectedCard() {
      const container = containerRef.current
      const scroller = container?.querySelector<HTMLElement>('[data-timeline-scroll]')
      const card = scroller?.querySelector<HTMLElement>(
        '[data-timeline-card][aria-pressed="true"]',
      )
      const drawer = container?.querySelector<HTMLElement>('[data-timeline-detail]')
      if (!scroller || !card || !drawer || card.getClientRects().length === 0) {
        return
      }

      const cardBounds = card.getBoundingClientRect()
      const section = container?.closest<HTMLElement>('section') ?? null
      // From md up the section is the scroll container (overflow-x on the wrapper would break the sticky lane headers).
      const horizontalScroller =
        getComputedStyle(scroller).overflowX === 'visible' && section ? section : scroller
      const scrollBounds = horizontalScroller.getBoundingClientRect()
      const drawerBounds = drawer.getBoundingClientRect()
      const rightEdge =
        drawerBounds.left < scrollBounds.right && drawerBounds.right > scrollBounds.left
          ? drawerBounds.left
          : scrollBounds.right
      horizontalScroller.scrollLeft += getTimelineScrollOffset(
        { start: cardBounds.left, end: cardBounds.right },
        { start: scrollBounds.left + 6, end: rightEdge - 6 },
      )
      const verticalScroller = section
      const scrollsInSection =
        !!verticalScroller && verticalScroller.scrollHeight > verticalScroller.clientHeight + 1
      const viewTop = scrollsInSection ? verticalScroller.getBoundingClientRect().top : 0
      const viewBottom = scrollsInSection
        ? verticalScroller.getBoundingClientRect().bottom
        : window.innerHeight
      // Lane headers are sticky and 40px tall.
      const topOffset = getTimelineScrollOffset(
        { start: cardBounds.top, end: cardBounds.bottom },
        { start: viewTop + 40 + 16, end: viewBottom - 16 },
      )
      if (scrollsInSection) {
        verticalScroller.scrollTop += topOffset
      } else {
        window.scrollBy({ top: topOffset })
      }
    }

    revealSelectedCard()
    window.addEventListener('resize', revealSelectedCard)
    return () => {
      window.removeEventListener('resize', revealSelectedCard)
    }
  }, [containerRef, selectedEntryId])
}

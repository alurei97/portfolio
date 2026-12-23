import { useEffect, useRef } from 'react'

export function useDetailFocus(isDrawer: boolean) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!isDrawer) return

    const activeElement = document.activeElement
    if (
      activeElement instanceof HTMLElement &&
      activeElement.matches('[data-timeline-card]') &&
      activeElement.getClientRects().length > 0
    ) {
      openerRef.current = activeElement
      closeButtonRef.current?.focus()
    }

    function rememberCard(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const card = event.target.closest<HTMLElement>('[data-timeline-card]')
      if (card) openerRef.current = card
    }

    document.addEventListener('click', rememberCard)
    return () => {
      document.removeEventListener('click', rememberCard)
    }
  }, [isDrawer])

  function restoreFocus() {
    const selector = isDrawer
      ? '[data-timeline-card][aria-pressed="true"]'
      : '[data-list-card][aria-pressed="true"]'
    const selectedCard = Array.from(
      document.querySelectorAll<HTMLElement>(selector),
    ).find((card) => card.getClientRects().length > 0)
    const opener = openerRef.current
    const target =
      opener?.isConnected && opener.getClientRects().length > 0
        ? opener
        : selectedCard
    target?.focus()
  }

  return { closeButtonRef, restoreFocus }
}

const isolatedElements = new WeakMap<
  HTMLElement,
  { count: number; originalInert: boolean }
>()

export function isolateModal(dialog: HTMLElement): () => void {
  const affected: HTMLElement[] = []
  let current: HTMLElement = dialog

  while (current.parentElement) {
    const parent: HTMLElement = current.parentElement
    for (const sibling of parent.children) {
      if (sibling !== current && sibling instanceof HTMLElement) {
        const state = isolatedElements.get(sibling) ?? {
          count: 0,
          originalInert: sibling.inert,
        }
        state.count += 1
        isolatedElements.set(sibling, state)
        affected.push(sibling)
        sibling.inert = true
      }
    }
    if (parent === document.body) {
      break
    }
    current = parent
  }

  return () => {
    for (const element of affected) {
      const state = isolatedElements.get(element)
      if (state && --state.count === 0) {
        element.inert = state.originalInert
        isolatedElements.delete(element)
      }
    }
  }
}

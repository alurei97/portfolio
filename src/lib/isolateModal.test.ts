import { afterEach, describe, expect, it, vi } from 'vitest'
import { isolateModal } from './isolateModal'

class ElementNode {
  parentElement: ElementNode | null = null
  children: ElementNode[] = []
  inert = false

  append(...children: ElementNode[]) {
    for (const child of children) {
      child.parentElement = this
      this.children.push(child)
    }
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('isolateModal', () => {
  it('isolates siblings at each level and restores their previous state', () => {
    const body = new ElementNode()
    const background = new ElementNode()
    const container = new ElementNode()
    const alreadyInert = new ElementNode()
    const dialog = new ElementNode()
    alreadyInert.inert = true
    body.append(background, container)
    container.append(alreadyInert, dialog)
    vi.stubGlobal('HTMLElement', ElementNode)
    vi.stubGlobal('document', { body })

    const restore = isolateModal(dialog as unknown as HTMLElement)
    expect(background.inert).toBe(true)
    expect(alreadyInert.inert).toBe(true)
    expect(dialog.inert).toBe(false)

    restore()
    expect(background.inert).toBe(false)
    expect(alreadyInert.inert).toBe(true)
  })

  it('keeps the background isolated until all nested dialogs are closed', () => {
    const body = new ElementNode()
    const background = new ElementNode()
    const outer = new ElementNode()
    const inner = new ElementNode()
    body.append(background, outer)
    outer.append(inner)
    vi.stubGlobal('HTMLElement', ElementNode)
    vi.stubGlobal('document', { body })

    const restoreOuter = isolateModal(outer as unknown as HTMLElement)
    const restoreInner = isolateModal(inner as unknown as HTMLElement)
    restoreOuter()
    expect(background.inert).toBe(true)
    restoreInner()
    expect(background.inert).toBe(false)
  })
})

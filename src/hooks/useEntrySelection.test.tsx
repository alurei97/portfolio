import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useEntrySelection } from './useEntrySelection'

function SelectionProbe() {
  const { selectedEntryId } = useEntrySelection()
  return <span>{selectedEntryId ?? 'none'}</span>
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('useEntrySelection', () => {
  it('selects an entry from the initial URL hash', () => {
    vi.stubGlobal('window', { location: { hash: '#pitbox-wall' } })

    expect(renderToStaticMarkup(<SelectionProbe />)).toBe('<span>pitbox-wall</span>')
  })

  it('leaves an unknown hash unselected and reports it', () => {
    vi.stubGlobal('window', { location: { hash: '#unknown' } })
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

    expect(renderToStaticMarkup(<SelectionProbe />)).toBe('<span>none</span>')
    expect(warn).toHaveBeenCalledWith('No entry found for URL hash: #unknown')
  })

  it('starts unselected when there is no hash', () => {
    vi.stubGlobal('window', { location: { hash: '' } })

    expect(renderToStaticMarkup(<SelectionProbe />)).toBe('<span>none</span>')
  })
})

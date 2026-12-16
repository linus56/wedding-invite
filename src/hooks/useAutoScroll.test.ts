import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useAutoScroll, type ScrollStop } from './useAutoScroll'

const stops: ScrollStop[] = [{ section: 'welcome', at: 9000 }]
const scrollTo = vi.fn()

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('scrollTo', scrollTo)
  document.body.innerHTML = '<div data-section="welcome"></div>'
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  scrollTo.mockClear()
  document.body.innerHTML = ''
})

describe('useAutoScroll', () => {
  it('scrolls when the time comes', () => {
    renderHook(() => useAutoScroll(true, stops))
    vi.advanceTimersByTime(8000)
    expect(scrollTo).not.toHaveBeenCalled()

    vi.advanceTimersByTime(2000)
    expect(scrollTo).toHaveBeenCalled()
  })

  it('gives up once the guest takes over', () => {
    renderHook(() => useAutoScroll(true, stops))
    window.dispatchEvent(new Event('wheel'))
    vi.advanceTimersByTime(12_000)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('does nothing while switched off', () => {
    renderHook(() => useAutoScroll(false, stops))
    vi.advanceTimersByTime(12_000)
    expect(scrollTo).not.toHaveBeenCalled()
  })
})

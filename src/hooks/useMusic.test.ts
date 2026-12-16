import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useMusic } from './useMusic'

const play = vi.fn(() => Promise.resolve())
const pause = vi.fn()

beforeEach(() => {
  vi.stubGlobal(
    'Audio',
    class {
      loop = false
      play = play
      pause = pause
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe('useMusic', () => {
  it('plays on start and stops when muted', () => {
    const { result } = renderHook(() => useMusic('/music.mp3'))
    act(() => result.current.start())
    expect(play).toHaveBeenCalledTimes(1)

    act(() => result.current.toggle())
    expect(pause).toHaveBeenCalled()
    expect(result.current.muted).toBe(true)
  })

  it('stays silent if muted before the start', () => {
    const { result } = renderHook(() => useMusic('/music.mp3'))
    act(() => result.current.toggle())
    act(() => result.current.start())
    expect(play).not.toHaveBeenCalled()
  })
})

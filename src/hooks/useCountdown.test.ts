import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useCountdown } from './useCountdown'

afterEach(() => vi.useRealTimers())

describe('useCountdown', () => {
  it('counts down every second', () => {
    vi.useFakeTimers({ now: new Date('2027-02-14T09:21:50+05:30') })
    const { result } = renderHook(() => useCountdown('2027-02-14T09:22:00+05:30'))
    expect(result.current.seconds).toBe(10)

    act(() => vi.advanceTimersByTime(3000))
    expect(result.current.seconds).toBe(7)
  })
})

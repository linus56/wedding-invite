import { describe, expect, it } from 'vitest'
import { formatDate, formatDateTime } from './dates'

describe('dates', () => {
  it('shows the date and time in Indian time', () => {
    // 03:52 UTC is 9:22 AM in India.
    expect(formatDate('2027-02-14T03:52:00Z')).toBe('14 February 2027')
    expect(formatDateTime('2027-02-14T03:52:00Z')).toBe('14 February 2027 · 9:22 AM')
  })
})

import { describe, expect, it } from 'vitest'
import { timeLeft } from './countdown'

const target = '2027-02-14T09:22:00+05:30'
const at = new Date(target).getTime()

describe('timeLeft', () => {
  it('splits the remaining time into days, hours, minutes and seconds', () => {
    const before = at - (2 * 86_400 + 3 * 3600 + 4 * 60 + 5) * 1000
    expect(timeLeft(target, before)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 })
  })

  it('stays at zero after the date has passed', () => {
    expect(timeLeft(target, at + 60_000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  })
})

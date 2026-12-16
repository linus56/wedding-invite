import { describe, expect, it } from 'vitest'
import { calendarFile } from './calendar'

describe('calendarFile', () => {
  const file = calendarFile({
    title: 'Muhurtham, Arjun & Lakshmi',
    startsAt: '2027-02-14T09:22:00+05:30',
    location: 'Hall; Block A\\B',
  })

  it('writes the start and end in UTC', () => {
    expect(file).toContain('DTSTART:20270214T035200Z')
    expect(file).toContain('DTEND:20270214T055200Z')
  })

  it('escapes characters that have a special meaning', () => {
    expect(file).toContain('SUMMARY:Muhurtham\\, Arjun & Lakshmi')
    expect(file).toContain('LOCATION:Hall\\; Block A\\\\B')
  })
})

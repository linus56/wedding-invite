export interface CalendarEntry {
  title: string
  /** ISO date and time with offset. */
  startsAt: string
  location: string
  durationHours?: number
}

// 2027-02-14T03:52:00.000Z -> 20270214T035200Z
const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '')

// Commas, semicolons, backslashes and line breaks have special meanings in calendar files.
const escape = (text: string) => text.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n')

/** The contents of an .ics calendar file for one event. */
export function calendarFile({ title, startsAt, location, durationHours = 2 }: CalendarEntry) {
  const start = new Date(startsAt)
  const end = new Date(start.getTime() + durationHours * 3_600_000)

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//wedding-invite//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(start)}-${encodeURIComponent(title)}@wedding-invite`,
    `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${escape(title)}`,
    `LOCATION:${escape(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

/** A link address that downloads the calendar file. */
export const calendarHref = (entry: CalendarEntry) =>
  `data:text/calendar;charset=utf-8,${encodeURIComponent(calendarFile(entry))}`

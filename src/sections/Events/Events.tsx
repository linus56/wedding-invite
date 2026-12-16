import { ArchCard } from '../../components/ArchCard'
import { Button } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import { calendarHref } from '../../lib/calendar'
import { formatDateTime } from '../../lib/dates'
import { directionsUrl } from '../../lib/maps'
import type { SectionProps } from '../types'
import './Events.css'

export function Events({ wedding }: SectionProps<'events'>) {
  const couple = `${wedding.groom.name} & ${wedding.bride.name}`

  return (
    <section className="events px-5 pt-56 pb-56 text-center">
      <SectionHeading tone="dark" title="పెళ్లి వేడుకలు" subtitle="The celebrations" />
      <div className="flex flex-col gap-5">
        {wedding.events.map((event) => {
          const place = event.mapQuery ?? `${event.place}, ${wedding.city}`
          const calendar = calendarHref({
            title: `${event.name}: ${couple}`,
            startsAt: event.startsAt,
            location: `${event.place}, ${wedding.city}`,
          })

          return (
            <Reveal key={event.name}>
              <ArchCard>
                <h3 className="text-kumkum text-[28px] font-bold">{event.name}</h3>
                <p className="text-leaf text-lg font-semibold">{formatDateTime(event.startsAt)}</p>
                <p>{event.place}</p>
                <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
                  <Button href={calendar} download={`${event.name.toLowerCase()}.ics`}>
                    Add to calendar
                  </Button>
                  <Button
                    variant="outline"
                    href={directionsUrl(place)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Directions
                  </Button>
                </div>
              </ArchCard>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

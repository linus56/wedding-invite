import { ArchCard } from '../../components/ArchCard'
import { Button } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import { formatDateTime } from '../../lib/dates'
import type { SectionProps } from '../types'

export function Events({ wedding }: SectionProps<'events'>) {
  return (
    <section className="from-ivory via-sand to-ivory bg-linear-to-b px-5 py-16 text-center">
      <SectionHeading title="పెళ్లి వేడుకలు" subtitle="The celebrations" />
      <div className="flex flex-col gap-5">
        {wedding.events.map((event) => (
          <Reveal key={event.name}>
            <ArchCard>
              <h3 className="text-kumkum text-[28px] font-bold">{event.name}</h3>
              <p className="text-leaf text-lg font-semibold">{formatDateTime(event.startsAt)}</p>
              <p>{event.place}</p>
              {/* These get their actions in step 6. */}
              <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
                <Button>Add to calendar</Button>
                <Button variant="outline">Directions</Button>
              </div>
            </ArchCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

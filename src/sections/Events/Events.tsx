import { formatDateTime } from '../../lib/dates'
import type { SectionProps } from '../types'

export function Events({ wedding }: SectionProps<'events'>) {
  return (
    <section className="bg-sand px-6 py-16 text-center">
      <h2 lang="te" className="font-telugu text-kumkum text-2xl font-bold">
        పెళ్లి వేడుకలు
      </h2>
      {wedding.events.map((event) => (
        <article key={event.name} className="mt-6">
          <h3 className="text-kumkum text-2xl font-bold">{event.name}</h3>
          <p className="text-leaf font-semibold">{formatDateTime(event.startsAt)}</p>
          <p>{event.place}</p>
        </article>
      ))}
    </section>
  )
}

import type { SectionProps } from '../types'

export function Venue({ wedding }: SectionProps<'venue'>) {
  return (
    <section className="px-6 py-16 text-center">
      <h2 lang="te" className="font-telugu text-kumkum text-2xl font-bold">
        కళ్యాణ వేదిక
      </h2>
      <p className="text-leaf mt-4 text-2xl font-bold">{wedding.venue.name}</p>
      <p>{wedding.venue.address}</p>
    </section>
  )
}

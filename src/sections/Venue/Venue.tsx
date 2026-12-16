import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import type { SectionProps } from '../types'

export function Venue({ wedding }: SectionProps<'venue'>) {
  return (
    <section className="px-7 pt-12 pb-16 text-center">
      <Reveal>
        <SectionHeading title="కళ్యాణ వేదిక" subtitle="The venue" />
        <p className="text-leaf text-2xl font-bold">{wedding.venue.name}</p>
        <p className="text-lg">{wedding.venue.address}</p>
        <p lang="te" className="font-telugu text-kumkum mt-9 text-lg">
          మీ రాక మాకు ఆనందం
        </p>
        <p className="text-ink-soft text-lg italic">Your presence is our joy</p>
      </Reveal>
    </section>
  )
}

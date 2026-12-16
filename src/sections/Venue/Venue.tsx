import { Button } from '../../components/Button'
import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import { directionsUrl, mapEmbedUrl } from '../../lib/maps'
import type { SectionProps } from '../types'

export function Venue({ wedding }: SectionProps<'venue'>) {
  const { name, address, mapQuery } = wedding.venue
  const place = mapQuery ?? `${name}, ${address}`

  return (
    <section className="px-7 pt-12 pb-16 text-center">
      <Reveal>
        <SectionHeading title="కళ్యాణ వేదిక" subtitle="The venue" />
        <p className="text-leaf text-2xl font-bold">{name}</p>
        <p className="mb-4 text-lg">{address}</p>
        <iframe
          title={`Map of ${name}`}
          src={mapEmbedUrl(place)}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="border-gold-line bg-sand mb-4 h-56 w-full rounded-2xl border"
        />
        <Button href={directionsUrl(place)} target="_blank" rel="noreferrer">
          Get directions
        </Button>
        <p lang="te" className="font-telugu text-kumkum mt-9 text-lg">
          మీ రాక మాకు ఆనందం
        </p>
        <p className="text-ink-soft text-lg italic">Your presence is our joy</p>
      </Reveal>
    </section>
  )
}

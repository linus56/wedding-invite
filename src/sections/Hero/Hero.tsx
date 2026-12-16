import { formatDate } from '../../lib/dates'
import type { SectionProps } from '../types'

export function Hero({ wedding }: SectionProps<'hero'>) {
  const { groom, bride, muhurtham, city } = wedding

  return (
    <section className="px-6 py-16 text-center">
      <p lang="te" className="font-telugu text-kumkum">
        శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు
      </p>
      <h1 className="text-kumkum my-4 text-5xl font-bold">
        {groom.name} &amp; {bride.name}
      </h1>
      <p>{groom.parents}</p>
      <p>{bride.parents}</p>
      <p className="text-leaf mt-4 text-xl font-bold">
        {formatDate(muhurtham)} · {city}
      </p>
    </section>
  )
}

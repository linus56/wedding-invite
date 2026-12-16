import { useInView } from '../../hooks/useInView'
import { formatDate } from '../../lib/dates'
import type { SectionProps } from '../types'
import { Foliage } from './Foliage'
import { Rings } from './Rings'
import { WeddingCar } from './WeddingCar'
import './SaveTheDate.css'

/** A wedding car drives down a garden road and uncovers the date behind it. */
export function SaveTheDate({ section, wedding }: SectionProps<'saveTheDate'>) {
  // Waits until most of the road is on screen, so the drive is not missed.
  const { ref, inView } = useInView<HTMLElement>(0.6)
  const [day, month, year] = formatDate(wedding.muhurtham).split(' ')

  return (
    <section ref={ref} className="save-date" data-playing={inView}>
      <Foliage side="left" />
      <Foliage side="right" />

      {/* Written along the road until the car wipes it away. */}
      <p aria-hidden="true" className="save-date-road text-kumkum italic">
        Save the Date
      </p>

      <div className="save-date-content">
        <Rings />
        <h2 className="text-leaf text-lg font-bold tracking-[0.1em] uppercase">Save the Date</h2>
        <p className="text-kumkum text-[44px] leading-[1.05] font-bold">
          <span className="block">{day}</span> <span className="block">{month}</span>{' '}
          <span className="block">{year}</span>
        </p>
        <p className="text-ink-soft max-w-[170px] text-xl leading-snug italic">{section.tagline}</p>
        <p className="text-kumkum text-[34px] leading-tight font-bold">
          <span className="block">{wedding.groom.name}</span>{' '}
          <span className="text-gold-dark block text-[28px] italic">&amp;</span>{' '}
          <span className="block">{wedding.bride.name}</span>
        </p>
        {section.hashtag && <p className="text-leaf text-base font-semibold">{section.hashtag}</p>}
      </div>

      <WeddingCar />
    </section>
  )
}

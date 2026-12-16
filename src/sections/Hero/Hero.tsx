import { formatDate } from '../../lib/dates'
import { Curtains } from '../../opening/Curtains'
import { Garden } from '../../opening/garden/Garden'
import type { SectionProps } from '../types'
import './Hero.css'

export function Hero({ wedding }: SectionProps<'hero'>) {
  const { groom, bride, muhurtham, city } = wedding

  return (
    <section className="hero">
      <Garden />
      <Curtains />
      <div className="hero-text">
        <p lang="te" className="font-telugu text-kumkum hero-blessing">
          శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు
        </p>
        <p className="text-ink-soft hero-lead italic">With the blessings of our elders</p>
        <h1 className="text-kumkum hero-names font-bold">
          {groom.name} <span className="text-gold-dark hero-and italic">&amp;</span> {bride.name}
        </h1>
        <p className="text-ink-soft hero-parents">{groom.parents}</p>
        <p className="text-ink-soft hero-parents">{bride.parents}</p>
        <p className="border-gold-line text-leaf hero-date border-y font-bold">
          {formatDate(muhurtham)} · {city}
        </p>
      </div>
      <div aria-hidden="true" className="hero-fade" />
      <p aria-hidden="true" className="bg-ivory-light text-ink-soft hero-cue font-bold">
        SCROLL ⌄
      </p>
    </section>
  )
}

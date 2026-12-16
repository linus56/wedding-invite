import { use, type CSSProperties, type ReactNode } from 'react'
import { formatDate } from '../../lib/dates'
import { Akshintalu } from '../../opening/Akshintalu'
import { Couple } from '../../opening/couple/Couple'
import { Curtains } from '../../opening/Curtains'
import { Garden } from '../../opening/garden/Garden'
import { OpeningContext } from '../../opening/OpeningContext'
import type { SectionProps } from '../types'
import './Hero.css'

/** One line of text. Lines rise into view one after another, in order. */
function Line({
  order,
  className,
  children,
}: {
  order: number
  className: string
  children: ReactNode
}) {
  return (
    <div className="hero-line" style={{ '--order': order } as CSSProperties}>
      <div className={className}>{children}</div>
    </div>
  )
}

export function Hero({ wedding }: SectionProps<'hero'>) {
  const opened = use(OpeningContext)
  const { groom, bride, muhurtham, city } = wedding

  return (
    <section className="hero" data-opened={opened}>
      <Garden />
      <Curtains />
      <div className="hero-text">
        {/* Screen readers get the two names as one heading. */}
        <h1 className="sr-only">
          {groom.name} &amp; {bride.name}
        </h1>
        <Line order={1} className="font-telugu text-kumkum hero-blessing">
          <span lang="te">శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు</span>
        </Line>
        <Line order={2} className="text-ink-soft hero-lead italic">
          With the blessings of our elders
        </Line>
        <Line order={3} className="text-kumkum hero-name font-bold">
          <span aria-hidden="true">{groom.name}</span>
        </Line>
        <Line order={4} className="text-ink-soft hero-parents">
          {groom.parents}
        </Line>
        <Line order={5} className="text-gold-dark hero-and italic">
          <span aria-hidden="true">&amp;</span>
        </Line>
        <Line order={6} className="text-kumkum hero-name font-bold">
          <span aria-hidden="true">{bride.name}</span>
        </Line>
        <Line order={7} className="text-ink-soft hero-parents">
          {bride.parents}
        </Line>
        <Line order={8} className="border-gold-line text-leaf hero-date border-y font-bold">
          {formatDate(muhurtham)} · {city}
        </Line>
      </div>
      <div aria-hidden="true" className="hero-fade" />
      <p aria-hidden="true" className="bg-ivory-light text-ink-soft hero-cue font-bold">
        SCROLL ⌄
      </p>
      <Couple />
      <Akshintalu />
    </section>
  )
}

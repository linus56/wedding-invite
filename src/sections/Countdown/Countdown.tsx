import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import { useCountdown } from '../../hooks/useCountdown'
import type { SectionProps } from '../types'
import './Countdown.css'

export function Countdown({ wedding }: SectionProps<'countdown'>) {
  const { days, hours, minutes, seconds } = useCountdown(wedding.muhurtham)
  const units = [
    ['Days', days],
    ['Hours', hours],
    ['Mins', minutes],
    ['Secs', seconds],
  ] as const

  return (
    <section className="countdown text-ivory flex min-h-dvh flex-col justify-center px-5 py-16 text-center">
      <Reveal>
        <SectionHeading tone="dark" title="శుభ ముహూర్తం" subtitle="Counting down to the muhurtham" />
        <div role="timer" className="grid grid-cols-4 gap-2.5">
          {units.map(([label, value]) => (
            <div
              key={label}
              className="border-turmeric rounded-t-[40px] rounded-b-lg border pt-4 pb-2.5"
            >
              <div className="text-[34px] font-bold">{String(value).padStart(2, '0')}</div>
              <div className="text-sm">{label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

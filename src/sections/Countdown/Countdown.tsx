import { formatDateTime } from '../../lib/dates'
import type { SectionProps } from '../types'

export function Countdown({ wedding }: SectionProps<'countdown'>) {
  return (
    <section className="bg-kumkum text-ivory px-6 py-16 text-center">
      <h2 lang="te" className="font-telugu text-gold-light text-2xl font-bold">
        శుభ ముహూర్తం
      </h2>
      <p className="mt-2 text-xl">{formatDateTime(wedding.muhurtham)}</p>
    </section>
  )
}

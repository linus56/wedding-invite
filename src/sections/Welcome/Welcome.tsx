import { Divider } from '../../components/Divider'
import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import type { SectionProps } from '../types'

export function Welcome({ section }: SectionProps<'welcome'>) {
  return (
    <section className="flex min-h-dvh flex-col justify-center bg-[linear-gradient(var(--color-sand),var(--color-ivory-light)_28%,var(--color-ivory-light)_68%,var(--color-sand))] px-9 py-16 text-center">
      <Reveal>
        <Divider />
        <div className="mt-6">
          <SectionHeading title="సాదర ఆహ్వానం" />
        </div>
        {section.message.map((paragraph) => (
          <p key={paragraph} className="text-ink-soft mb-6 text-2xl leading-relaxed italic">
            {paragraph}
          </p>
        ))}
        <Divider />
      </Reveal>
    </section>
  )
}

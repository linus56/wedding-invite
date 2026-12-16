import { ArchFrame } from '../../components/ArchFrame'
import { Diamond } from '../../components/Diamond'
import { Reveal } from '../../components/Reveal'
import { SectionHeading } from '../../components/SectionHeading'
import type { SectionProps } from '../types'

export function Story({ section }: SectionProps<'story'>) {
  return (
    <section className="px-7 py-12 text-center">
      <SectionHeading title="మా కథ" subtitle="Our story" />
      {section.items.map((item) => (
        <Reveal key={item.title}>
          <article className="flex flex-col items-center gap-2.5">
            <Diamond />
            <ArchFrame label={item.title} src={item.photo} />
            <h3 className="text-leaf text-2xl font-bold">{item.title}</h3>
            <p className="max-w-[280px] text-lg">{item.text}</p>
            <span aria-hidden="true" className="bg-gold-line h-7 w-px" />
          </article>
        </Reveal>
      ))}
    </section>
  )
}

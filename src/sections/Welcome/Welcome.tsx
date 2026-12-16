import type { SectionProps } from '../types'

export function Welcome({ section }: SectionProps<'welcome'>) {
  return (
    <section className="px-8 py-16 text-center">
      <h2 lang="te" className="font-telugu text-kumkum text-2xl font-bold">
        సాదర ఆహ్వానం
      </h2>
      {section.message.map((paragraph) => (
        <p key={paragraph} className="text-ink-soft mt-4 text-xl italic">
          {paragraph}
        </p>
      ))}
    </section>
  )
}

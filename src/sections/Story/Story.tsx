import type { SectionProps } from '../types'

export function Story({ section }: SectionProps<'story'>) {
  return (
    <section className="px-6 py-16 text-center">
      <h2 lang="te" className="font-telugu text-kumkum text-2xl font-bold">
        మా కథ
      </h2>
      {section.items.map((item) => (
        <article key={item.title} className="mt-6">
          <h3 className="text-leaf text-2xl font-bold">{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  )
}

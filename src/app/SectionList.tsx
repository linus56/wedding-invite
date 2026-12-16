import type { ComponentType } from 'react'
import type { SectionType, Wedding } from '../config/types'
import { sectionRegistry } from '../sections/registry'
import type { SectionProps } from '../sections/types'

export function SectionList({ wedding }: { wedding: Wedding }) {
  return wedding.sections.map((section, index) => {
    // The registry's type guarantees that each component matches its own section type.
    const Section = sectionRegistry[section.type] as ComponentType<SectionProps<SectionType>>
    return (
      // The marker lets the page find a section to scroll to.
      <div key={`${section.type}-${index}`} data-section={section.type}>
        <Section section={section} wedding={wedding} />
      </div>
    )
  })
}

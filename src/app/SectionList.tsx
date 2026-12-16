import type { ComponentType } from 'react'
import type { SectionType, Wedding } from '../config/types'
import { sectionRegistry } from '../sections/registry'
import type { SectionProps } from '../sections/types'

export function SectionList({ wedding }: { wedding: Wedding }) {
  return wedding.sections.map((section, index) => {
    // The registry's type guarantees that each component matches its own section type.
    const Section = sectionRegistry[section.type] as ComponentType<SectionProps<SectionType>>
    return <Section key={`${section.type}-${index}`} section={section} wedding={wedding} />
  })
}

import type { SectionConfig, SectionType, Wedding } from '../config/types'

/** What every section receives: its own entry from the list, plus the shared wedding details. */
export interface SectionProps<T extends SectionType> {
  section: Extract<SectionConfig, { type: T }>
  wedding: Wedding
}

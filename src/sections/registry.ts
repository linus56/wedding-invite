import type { ComponentType } from 'react'
import type { SectionType } from '../config/types'
import { Countdown } from './Countdown/Countdown'
import { Events } from './Events/Events'
import { Hero } from './Hero/Hero'
import { SaveTheDate } from './SaveTheDate/SaveTheDate'
import { Story } from './Story/Story'
import type { SectionProps } from './types'
import { Venue } from './Venue/Venue'
import { Welcome } from './Welcome/Welcome'

// To add a section: add its type to config/types.ts, create its folder, and list it here.
export const sectionRegistry: { [T in SectionType]: ComponentType<SectionProps<T>> } = {
  hero: Hero,
  welcome: Welcome,
  countdown: Countdown,
  story: Story,
  events: Events,
  saveTheDate: SaveTheDate,
  venue: Venue,
}

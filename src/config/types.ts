export interface Person {
  name: string
  /** For example "Son of Smt. & Sri ..." */
  parents: string
}

export interface WeddingEvent {
  name: string
  /** ISO date and time with offset, e.g. 2027-02-14T09:22:00+05:30 */
  startsAt: string
  place: string
  /** What to search for in Google Maps. Defaults to the place and the city. */
  mapQuery?: string
}

export interface Venue {
  name: string
  address: string
  /** What to search for in Google Maps. Defaults to the name and address. */
  mapQuery?: string
}

export interface StoryItem {
  title: string
  text: string
  /** Path under public/. A placeholder frame is shown when missing. */
  photo?: string
}

export type SectionConfig =
  | { type: 'hero' }
  | { type: 'welcome'; message: string[] }
  | { type: 'countdown' }
  | { type: 'story'; items: StoryItem[] }
  | { type: 'events' }
  | { type: 'saveTheDate'; tagline: string; hashtag?: string }
  | { type: 'venue' }

export type SectionType = SectionConfig['type']

export interface Wedding {
  groom: Person
  bride: Person
  city: string
  /** The muhurtham, used for the hero date and the countdown. */
  muhurtham: string
  events: WeddingEvent[]
  venue: Venue
  /** Show the "tap to open" doors before the invitation. */
  opening: boolean
  /** Path under public/, for example '/music.mp3'. Without it there is no sound button. */
  music?: string
  /** Which sections appear, and in what order. */
  sections: SectionConfig[]
}

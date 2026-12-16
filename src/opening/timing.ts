import type { ScrollStop } from '../hooks/useAutoScroll'

/** When the akshintalu and the couple appear, in milliseconds after the tap. */
export const burstDelay = 2600

/** Where the page scrolls by itself after the tap, and when. */
export const autoScrollStops: readonly ScrollStop[] = [
  { section: 'welcome', at: 9000 },
  { section: 'countdown', at: 16800 },
  // A slow, steady scroll through the story and events, ending on the save-the-date drive.
  { section: 'saveTheDate', at: 24500, speed: 110 },
]

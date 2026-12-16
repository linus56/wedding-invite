import type { ScrollStop } from '../hooks/useAutoScroll'

/** When the akshintalu and the couple appear, in milliseconds after the tap. */
export const burstDelay = 2600

/** Where the page scrolls by itself after the tap, and when. */
export const autoScrollStops: readonly ScrollStop[] = [
  { section: 'welcome', at: 9000 },
  { section: 'countdown', at: 16800 },
]

import { useEffect } from 'react'
import type { SectionType } from '../config/types'

export interface ScrollStop {
  section: SectionType
  /** Milliseconds after scrolling is switched on. */
  at: number
}

const glideTime = 2800

// Any of these means the guest wants to move around on their own.
const takeOverEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

/** Scrolls gently to each section in turn, until the guest touches the page. */
export function useAutoScroll(active: boolean, stops: readonly ScrollStop[]) {
  useEffect(() => {
    // A page that moves by itself is what "reduce motion" asks us not to do.
    if (!active || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0

    const glideTo = (section: SectionType) => {
      const target = document.querySelector(`[data-section="${section}"]`)
      if (!target) return

      const from = window.scrollY
      const distance = target.getBoundingClientRect().top
      const start = performance.now()

      const step = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / glideTime))
        const eased = (1 - Math.cos(Math.PI * progress)) / 2
        window.scrollTo(0, from + distance * eased)
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    const timers = stops.map(({ section, at }) => setTimeout(() => glideTo(section), at))

    const stop = () => {
      timers.forEach(clearTimeout)
      cancelAnimationFrame(frame)
    }
    takeOverEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }))

    return () => {
      stop()
      takeOverEvents.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [active, stops])
}

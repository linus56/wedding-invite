import { use, useEffect, useRef } from 'react'
import { OpeningContext } from '../opening/OpeningContext'

/**
 * Plays a one-off animation when the invitation opens. `play` gets the container and returns
 * the animations it started. Nothing plays for guests who ask for less motion.
 */
export function useOpeningAnimation<T extends HTMLElement>(play: (root: T) => Animation[]) {
  const opened = use(OpeningContext)
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    // Old browsers and test environments have no element.animate.
    if (!opened || !root || reduced || typeof root.animate !== 'function') return

    const animations = play(root)
    return () => animations.forEach((animation) => animation.cancel())
  }, [opened, play])

  return ref
}

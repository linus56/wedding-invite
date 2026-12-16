import { useEffect, useRef, useState } from 'react'

/** True once the element has scrolled into view. It stays true afterwards. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  // Where the browser cannot watch scrolling, show everything straight away.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    const element = ref.current
    if (!element || inView) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setInView(true)
      },
      { threshold: 0.15 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [inView])

  return { ref, inView }
}

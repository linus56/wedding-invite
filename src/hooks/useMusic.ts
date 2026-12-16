import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Looping background music. Browsers only allow sound after a tap, so call `start`
 * directly from a click handler.
 */
export function useMusic(src: string | undefined) {
  const audio = useRef<HTMLAudioElement | null>(null)
  const started = useRef(false)
  const [muted, setMuted] = useState(false)

  const play = useCallback(() => {
    if (!src) return
    if (!audio.current) {
      audio.current = new Audio(src)
      audio.current.loop = true
    }
    // The browser may still refuse; the invitation works without sound.
    audio.current.play()?.catch(() => {})
  }, [src])

  const start = useCallback(() => {
    started.current = true
    if (!muted) play()
  }, [muted, play])

  const toggle = useCallback(() => {
    const next = !muted
    setMuted(next)
    if (next) audio.current?.pause()
    else if (started.current) play()
  }, [muted, play])

  // Stay quiet while the guest is in another app or tab.
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) audio.current?.pause()
      else if (started.current && !muted) play()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [muted, play])

  useEffect(() => () => audio.current?.pause(), [])

  return { muted, start, toggle }
}

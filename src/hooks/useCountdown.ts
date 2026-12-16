import { useEffect, useState } from 'react'
import { timeLeft } from '../lib/countdown'

/** The time left until the target, updated every second. */
export function useCountdown(targetIso: string) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  return timeLeft(targetIso, now)
}

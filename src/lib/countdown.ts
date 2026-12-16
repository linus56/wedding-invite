export interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** The time from `now` until the target. All zeros once the target has passed. */
export function timeLeft(targetIso: string, now: number): TimeLeft {
  const total = Math.max(0, Math.floor((new Date(targetIso).getTime() - now) / 1000))

  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  }
}

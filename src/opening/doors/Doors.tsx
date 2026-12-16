import { useEffect, useState } from 'react'
import { LeafRelief, type Placement } from './LeafRelief'
import { Medallion } from './Medallion'
import './Doors.css'

const leftSprigs: Placement[] = [
  [-8, 190, 42, 1],
  [190, 335, -48, 0.9],
  [-14, 520, 62, 1.05],
  [188, 665, -40, 1],
  [10, 858, 28, 1.1],
  [110, -4, 150, 0.85],
]

const rightSprigs: Placement[] = [
  [-12, 150, 55, 0.95],
  [186, 300, -38, 1],
  [-6, 470, 38, 0.9],
  [190, 625, -58, 0.95],
  [-4, 790, 48, 1.1],
  [96, -2, 205, 0.9],
]

// Long enough for the swing to finish before the doors are removed.
const swingTime = 2300

function Door({ side, sprigs }: { side: 'left' | 'right'; sprigs: Placement[] }) {
  return (
    <div className={`door door-${side}`}>
      {/* The right door is drawn like the left one and mirrored. */}
      <svg
        viewBox="0 0 195 844"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
        className="door-art"
      >
        <LeafRelief sprigs={sprigs} />
      </svg>
    </div>
  )
}

interface DoorsProps {
  opened: boolean
  onOpen: () => void
}

export function Doors({ opened, onOpen }: DoorsProps) {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (!opened) return
    const timer = setTimeout(() => setGone(true), swingTime)
    return () => clearTimeout(timer)
  }, [opened])

  if (gone) return null

  return (
    <div className="doors" data-opened={opened}>
      <Door side="left" sprigs={leftSprigs} />
      <Door side="right" sprigs={rightSprigs} />
      <button
        type="button"
        className="medallion"
        aria-label="TAP TO OPEN తెరవడానికి తాకండి"

        onClick={onOpen}
      >
        <Medallion />
      </button>
    </div>
  )
}

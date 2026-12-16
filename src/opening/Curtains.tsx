import type { CSSProperties } from 'react'
import './Curtains.css'

// The inner edge of a tied-back curtain as [height, distance from the side], on a 390 x 844 screen.
const tiedEdge = [
  [0, 140],
  [127, 72],
  [253, 44],
  [371, 24],
  [520, 34],
  [690, 26],
  [844, 22],
] as const

const percent = (value: number, of: number) => `${((value / of) * 100).toFixed(2)}%`

// Each curtain is half the screen wide, so its own edge is measured against 195.
// Both shapes have the same points, so the browser can animate from one to the other.
const polygon = (x: (distance: number) => string) =>
  `polygon(0 0, ${tiedEdge.map(([y, distance]) => `${x(distance)} ${percent(y, 844)}`).join(', ')}, 0 100%)`

const shapes = {
  '--tied': polygon((distance) => percent(distance, 195)),
  '--closed': polygon(() => '100%'),
} as CSSProperties

/** Points between the listed ones, so the pearls run evenly down the edge. */
function edgeAt(y: number) {
  const next = tiedEdge.findIndex(([height]) => height >= y)
  const [y1, x1] = tiedEdge[Math.max(next, 1)]!
  const [y0, x0] = tiedEdge[Math.max(next, 1) - 1]!
  return x0 + ((x1 - x0) * (y - y0)) / (y1 - y0)
}

const pearls = Array.from({ length: 21 }, (_, i) => {
  const y = (i * 844) / 20
  return { top: percent(y, 844), side: percent(edgeAt(y), 390) }
})

function Curtain({ side }: { side: 'left' | 'right' }) {
  return (
    <div aria-hidden="true" className={`curtain curtain-${side}`}>
      <div className="curtain-cloth" style={shapes} />
      {pearls.map((pearl) => (
        <span
          key={pearl.top}
          className="curtain-pearl"
          style={{ top: pearl.top, '--tied': `calc(${pearl.side} * 2)` } as CSSProperties}
        />
      ))}
      <span className="curtain-tie" />
    </div>
  )
}

export function Curtains() {
  return (
    <>
      <Curtain side="left" />
      <Curtain side="right" />
    </>
  )
}

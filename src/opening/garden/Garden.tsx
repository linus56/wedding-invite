import type { ReactNode } from 'react'
import './Garden.css'
import { BananaPlant } from './BananaPlant'
import { FlowerBed } from './FlowerBed'
import { Gopuram } from './Gopuram'
import { Kalash } from './Kalash'
import { LotusPond } from './LotusPond'

// Drawn on a 390 x 844 canvas that sits on the bottom edge of its parent.
function Layer({ depth, children }: { depth: 'far' | 'mid' | 'near'; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMax meet"
      className={`garden-layer garden-${depth}`}
    >
      {children}
    </svg>
  )
}

/** Three layers, far to near, so the opening can move them separately. */
export function Garden() {
  return (
    <>
      <Layer depth="far">
        <Gopuram />
      </Layer>
      <Layer depth="mid">
        <BananaPlant />
        <g transform="translate(390 0) scale(-1 1)">
          <BananaPlant />
        </g>
      </Layer>
      <Layer depth="near">
        <Kalash x={72} />
        <Kalash x={318} />
        <LotusPond />
        <FlowerBed />
      </Layer>
    </>
  )
}

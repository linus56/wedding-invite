import { art } from '../../theme/art'

const leaf = 'M0 0C15 -12 16 -38 0 -60C-16 -38 -15 -12 0 0Z'
const veins = 'M0 -3L0 -50M0 -18L7 -27M0 -18L-7 -27M0 -32L6 -40M0 -32L-6 -40'

// Each leaf on a sprig as [x, y, angle].
const leaves = [
  [0, -30, -52],
  [0, -48, 50],
  [-3, -74, -48],
  [1, -92, 46],
  [-2, -116, -42],
  [2, -132, 38],
  [0, -152, 0],
] as const

function Sprig({ fill, rib }: { fill: string; rib: string }) {
  return (
    <>
      <path d="M0 10C8 -40 -8 -100 0 -152" fill="none" stroke={fill} strokeWidth={3} />
      {leaves.map(([x, y, angle]) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d={leaf} fill={fill} />
          <path d={veins} fill="none" stroke={rib} />
        </g>
      ))}
    </>
  )
}

// A shadow, a highlight and the leaf itself give the pressed-paper look.
const passes = [
  { dx: 2, dy: 3, fill: art.reliefShadow, rib: art.reliefShadow },
  { dx: -1, dy: -1.5, fill: art.reliefLight, rib: art.reliefLight },
  { dx: 0, dy: 0, fill: art.relief, rib: art.reliefRib },
]

/** One sprig placement as [x, y, angle, size]. */
export type Placement = readonly [number, number, number, number]

export function LeafRelief({ sprigs }: { sprigs: readonly Placement[] }) {
  return sprigs.map(([x, y, angle, size]) => (
    <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
      {passes.map((pass) => (
        <g
          key={pass.fill + pass.dx}
          transform={`translate(${pass.dx} ${pass.dy}) rotate(${angle}) scale(${size})`}
        >
          <Sprig fill={pass.fill} rib={pass.rib} />
        </g>
      ))}
    </g>
  ))
}

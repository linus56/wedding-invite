import { art } from '../../theme/art'

function Lotus({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[-60, -30, 0, 30, 60].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0C9 -8 9 -22 0 -30C-9 -22 -9 -8 0 0Z"
          fill={art.lotus}
          stroke={art.lotusEdge}
        />
      ))}
    </g>
  )
}

export function LotusPond() {
  return (
    <>
      <ellipse
        cx={195}
        cy={772}
        rx={96}
        ry={30}
        fill={art.stoneLight}
        stroke={art.gold}
        strokeWidth={3}
      />
      <ellipse cx={195} cy={772} rx={80} ry={21} fill={art.water} />
      <Lotus x={195} y={772} scale={1} />
      <Lotus x={148} y={778} scale={0.6} />
      <Lotus x={243} y={776} scale={0.65} />
    </>
  )
}

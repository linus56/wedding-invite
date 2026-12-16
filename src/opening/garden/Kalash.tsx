import { art } from '../../theme/art'

/** A brass pot with mango leaves and a coconut, on a stand. */
export function Kalash({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 700)`}>
      <path d="M-28 40H28L22 88H-22Z" fill={art.pot} stroke={art.gold} strokeWidth={2} />
      <path d="M-30 40H30V32H-30Z" fill={art.gold} />
      <path d="M-16 -2C-34 8 -32 32 0 32S34 8 16 -2Z" fill={art.brass} />
      <rect x={-18} y={-10} width={36} height={9} rx={3} fill={art.goldDeep} />
      {[-55, -28, 28, 55].map((angle) => (
        <path
          key={angle}
          transform={`translate(0 -10) rotate(${angle})`}
          d="M0 0C9 -8 9 -24 0 -34C-9 -24 -9 -8 0 0Z"
          fill={art.leaf}
        />
      ))}
      <ellipse cx={0} cy={-22} rx={11} ry={13} fill={art.coconut} />
      <path d="M-18 14H18" stroke={art.kumkum} strokeWidth={4} />
    </g>
  )
}

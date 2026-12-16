import { art } from '../../theme/art'

interface LeafProps {
  x: number
  y: number
  rotate: number
  scale: number
  color: string
}

function Leaf({ x, y, rotate, scale, color }: LeafProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0C34 -30 40 -130 6 -190C-34 -140 -34 -40 0 0Z" fill={color} />
      <path d="M0 0Q6 -90 6 -186" fill="none" stroke={art.leafVein} strokeWidth={2.5} />
      {[30, 60, 90, 120, 150].map((d) => (
        <path
          key={d}
          d={`M3 -${d}l22 -16M3 -${d}l-22 -16`}
          fill="none"
          stroke={art.leafVein}
          opacity={0.7}
        />
      ))}
    </g>
  )
}

/** A banana plant standing at the left edge. Mirror it for the right. */
export function BananaPlant() {
  return (
    <>
      <rect x={20} y={560} width={15} height={220} rx={6} fill={art.stem} />
      <Leaf x={28} y={600} rotate={-38} scale={0.9} color={art.leaf} />
      <Leaf x={30} y={590} rotate={36} scale={0.8} color={art.leafBright} />
      <Leaf x={28} y={575} rotate={-4} scale={0.95} color={art.leafDeep} />
    </>
  )
}

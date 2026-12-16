import { art } from '../../theme/art'

// One palm leaflet pointing right from the origin.
const leaflet = 'M0 0Q22 -9 52 3Q22 7 0 0Z'

const greens = [art.leafDeep, art.leafBright, art.leaf, art.stem]

/** A palm frond seen from above: leaflets along both sides of a stem. Drawn once, used many times. */
function FrondShape({ id }: { id: string }) {
  return (
    <g id={id}>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${i * 9} 0) scale(${1 - i * 0.07})`}>
          <path d={leaflet} transform="rotate(-42)" />
          <path d={leaflet} transform="rotate(42)" />
        </g>
      ))}
      <path d="M0 0H78" fill="none" stroke={art.leafVein} strokeWidth={1.5} />
    </g>
  )
}

const fronds = Array.from({ length: 18 }, (_, i) => ({
  x: (i % 3) * 14 - 8,
  y: i * 48,
  angle: ((i * 47) % 70) - 35,
  fill: greens[i % greens.length]!,
}))

/** The planted edge of the road. The right side is the left one mirrored. */
export function Foliage({ side }: { side: 'left' | 'right' }) {
  const id = `frond-${side}`
  const place = (frond: (typeof fronds)[number]) =>
    `translate(${frond.x} ${frond.y}) rotate(${frond.angle})`

  return (
    <svg
      viewBox="0 0 100 844"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
      className={`save-date-edge save-date-edge-${side}`}
    >
      <defs>
        <FrondShape id={id} />
      </defs>
      <rect width={46} height={844} fill="var(--color-leaf)" />
      {/* The shadow the leaves throw on the road. */}
      <g opacity={0.22} transform="translate(12 14)" fill="var(--color-ink)">
        {fronds.map((frond) => (
          <use key={frond.y} href={`#${id}`} transform={place(frond)} />
        ))}
      </g>
      {fronds.map((frond) => (
        <use key={frond.y} href={`#${id}`} transform={place(frond)} fill={frond.fill} />
      ))}
    </svg>
  )
}

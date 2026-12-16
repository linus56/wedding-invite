import { art } from '../../theme/art'

/** The temple tower far behind. */
export function Gopuram() {
  return (
    <>
      <g fill={art.stone} opacity={0.75}>
        {[0, 1, 2, 3, 4].map((tier) => (
          <rect
            key={tier}
            x={135 + tier * 11}
            y={640 - tier * 30}
            width={120 - tier * 22}
            height={26}
            rx={3}
          />
        ))}
        <path d="M180 494Q195 468 210 494Z" />
        <circle cx={195} cy={470} r={5} fill={art.gold} />
        <rect x={120} y={668} width={150} height={70} />
      </g>
      <path d="M178 738V705Q195 680 212 705V738Z" fill={art.doorway} />
    </>
  )
}

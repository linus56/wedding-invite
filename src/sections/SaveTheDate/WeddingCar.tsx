import { art } from '../../theme/art'

/** Marigolds strung along a straight line. */
function Garland({ from, to }: { from: [number, number]; to: [number, number] }) {
  return Array.from({ length: 9 }, (_, i) => (
    <circle
      key={i}
      cx={from[0] + ((to[0] - from[0]) * i) / 8}
      cy={from[1] + ((to[1] - from[1]) * i) / 8}
      r={4}
      fill={i % 2 ? art.turmeric : art.marigold}
    />
  ))
}

/** A garlanded vintage car seen from above, driving down the screen. */
export function WeddingCar() {
  return (
    <svg viewBox="0 0 100 190" aria-hidden="true" className="save-date-car">
      {/* Wheels */}
      {[
        [4, 30],
        [82, 30],
        [4, 132],
        [82, 132],
      ].map(([x, y]) => (
        <rect key={`${x} ${y}`} x={x} y={y} width={14} height={32} rx={6} fill="var(--color-ink)" />
      ))}

      {/* Body and bonnet */}
      <path
        d="M20 8Q50 0 80 8Q90 40 84 92L76 126Q76 170 62 182Q50 190 38 182Q24 170 24 126L16 92Q10 40 20 8Z"
        fill={art.kumkum}
        stroke={art.gold}
        strokeWidth={3}
      />
      <path d="M50 134V180" stroke={art.gold} strokeWidth={2} />
      <circle cx={28} cy={160} r={7} fill={art.jasmine} stroke={art.gold} strokeWidth={2} />
      <circle cx={72} cy={160} r={7} fill={art.jasmine} stroke={art.gold} strokeWidth={2} />

      {/* Open seats */}
      <rect x={21} y={38} width={58} height={70} rx={16} fill="var(--color-ink)" />
      <path d="M25 112Q50 122 75 112" stroke={art.water} strokeWidth={7} fill="none" />

      {/* Bride, with jasmine in her hair */}
      <ellipse cx={36} cy={68} rx={14} ry={17} fill={art.lotus} />
      <circle cx={36} cy={74} r={10} fill="var(--color-ink)" />
      <path
        d="M27 72Q36 60 45 72"
        stroke={art.white}
        strokeWidth={4}
        strokeDasharray="1 5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Groom, in a turban */}
      <ellipse cx={64} cy={68} rx={14} ry={17} fill={art.kurta} />
      <circle cx={64} cy={74} r={10} fill={art.turmeric} stroke={art.gold} strokeWidth={2} />

      <Garland from={[22, 14]} to={[50, 40]} />
      <Garland from={[78, 14]} to={[50, 40]} />
      <Garland from={[30, 124]} to={[70, 124]} />
      <circle cx={50} cy={140} r={9} fill={art.marigold} />
      <circle cx={50} cy={140} r={4} fill={art.jasmine} />
    </svg>
  )
}

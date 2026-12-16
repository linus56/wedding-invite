import { art } from '../../theme/art'

const outline =
  'M120 6C134 8 138 24 150 30C170 22 196 32 196 56C214 62 220 84 212 100C222 118 218 136 232 160C218 184 222 202 212 220C220 236 214 258 196 264C196 288 170 298 150 290C138 296 134 312 120 314C106 312 102 296 90 290C70 298 44 288 44 264C26 258 20 236 28 220C18 202 22 184 8 160C22 136 18 118 28 100C20 84 26 62 44 56C44 32 70 22 90 30C102 24 106 8 120 6Z'

// One corner of scrollwork, repeated to the other three by mirroring.
const scroll =
  'M126 36C140 44 156 34 172 44C186 52 180 68 170 66C161 64 164 52 172 56M180 62C190 76 206 84 200 104C196 116 182 110 187 101C190 96 197 99 195 104M202 112C204 132 214 144 218 156M150 40C152 52 142 58 134 52M192 92C182 92 178 84 180 78'
const mirrors = [
  undefined,
  'translate(240 0) scale(-1 1)',
  'translate(0 320) scale(1 -1)',
  'translate(240 320) scale(-1 -1)',
]

function Bud() {
  return (
    <>
      <path
        d="M120 62C128 74 128 84 120 94C112 84 112 74 120 62ZM118 96C104 96 98 86 98 80C110 80 117 87 118 96ZM122 96C136 96 142 86 142 80C130 80 123 87 122 96Z"
        fill={art.goldRich}
      />
      <path d="M120 94L120 110" stroke={art.goldRich} strokeWidth={2} />
    </>
  )
}

function Pearls({ y }: { y: number }) {
  const inward = y < 160 ? 7 : -7
  const pearls = [
    [120, y, 9],
    [105, y + inward, 6],
    [135, y + inward, 6],
  ] as const

  return pearls.map(([x, cy, r]) => (
    <g key={x}>
      <circle cx={x} cy={cy} r={r} fill={art.pearl} stroke={art.gold} strokeWidth={1.2} />
      <circle cx={x - r / 3} cy={cy - r / 3} r={r / 3} fill={art.white} />
    </g>
  ))
}

/** The scalloped plaque in the middle of the doors. */
export function Medallion() {
  return (
    <svg viewBox="0 0 240 320" aria-hidden="true" className="medallion-art">
      <path d={outline} fill={art.dhoti} stroke={art.gold} strokeWidth={3} />
      <path
        d={outline}
        transform="translate(120 160) scale(.9) translate(-120 -160)"
        fill="none"
        stroke={art.gold}
        strokeWidth={1.4}
      />
      <g fill="none" stroke={art.goldRich} strokeWidth={2.4} strokeLinecap="round">
        {mirrors.map((transform) => (
          <path key={transform ?? 'corner'} d={scroll} transform={transform} />
        ))}
      </g>
      <Bud />
      <g transform="translate(0 320) scale(1 -1)">
        <Bud />
      </g>
      <path d="M72 128H168M72 196H168" stroke={art.gold} />
      <path d="M120 123l5 5-5 5-5-5zM120 191l5 5-5 5-5-5z" fill={art.kumkum} />
      <text
        x={120}
        y={163}
        textAnchor="middle"
        fontSize={23}
        fontWeight={700}
        letterSpacing={1.5}
        fill={art.goldInk}
        className="font-serif"
      >
        TAP TO OPEN
      </text>{' '}
      <text
        x={120}
        y={183}
        textAnchor="middle"
        fontSize={12}
        fill="var(--color-ink-soft)"
        lang="te"
        className="font-telugu"
      >
        తెరవడానికి తాకండి
      </text>
      <Pearls y={20} />
      <Pearls y={300} />
    </svg>
  )
}

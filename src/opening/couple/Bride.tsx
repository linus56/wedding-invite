import { art } from '../../theme/art'

export function Bride() {
  return (
    <svg viewBox="0 0 64 128" aria-hidden="true">
      <path d="M24 30Q14 60 20 76L30 40Z" fill="var(--color-ink)" />
      <circle cx={32} cy={22} r={13} fill="var(--color-ink)" />
      <circle cx={33} cy={25} r={10} fill={art.skin} />
      <circle cx={33} cy={19} r={1.8} fill={art.kumkum} />
      <path d="M28 14L33 10L38 14" stroke={art.turmeric} strokeWidth={2.5} fill="none" />
      <path d="M22 38H44L42 62H24Z" fill={art.leaf} />
      <path d="M24 58H42L56 122H10Z" fill={art.kumkum} />
      <path d="M10 114H55L56 122H10Z" fill={art.turmeric} />
      <path d="M23 40L44 70L40 74L22 50Z" fill={art.turmeric} />
      <path
        d="M42 42Q54 54 44 62"
        stroke={art.skin}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M25 38Q33 50 41 38" stroke="var(--color-gold-light)" strokeWidth={2.5} fill="none" />
    </svg>
  )
}

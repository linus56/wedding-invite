import { art } from '../../theme/art'

export function Groom() {
  return (
    <svg viewBox="0 0 64 128" aria-hidden="true">
      <circle cx={32} cy={22} r={12} fill={art.skin} />
      <path d="M20 20Q22 6 34 8Q46 8 44 22Q36 14 20 20Z" fill="var(--color-ink)" />
      <path d="M27 29Q32 26 37 29" stroke="var(--color-ink)" strokeWidth={2} fill="none" />
      <circle cx={32} cy={17} r={1.5} fill={art.kumkum} />
      <path d="M20 37H44L46 76H18Z" fill={art.kurta} stroke={art.gold} />
      <path d="M22 37L44 72L38 76L20 46Z" fill={art.kumkum} />
      <path d="M20 76H44L48 122H36L32 92L28 122H16Z" fill={art.dhoti} stroke={art.gold} />
      <path d="M16 116H28V122H16ZM36 116H48V122H36Z" fill={art.turmeric} />
      <path
        d="M22 40Q10 54 22 62"
        stroke={art.skin}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

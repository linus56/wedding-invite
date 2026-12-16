import { art } from '../../theme/art'

export function Rings() {
  return (
    <svg viewBox="0 0 80 52" width={80} height={52} aria-hidden="true" fill="none">
      <circle cx={30} cy={30} r={19} stroke={art.goldRich} strokeWidth={4} />
      <circle cx={50} cy={30} r={19} stroke={art.gold} strokeWidth={4} />
      <path d="M50 3l5 6-5 6-5-6z" fill={art.kumkum} />
    </svg>
  )
}

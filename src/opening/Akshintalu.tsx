import { useOpeningAnimation } from '../hooks/useOpeningAnimation'
import { burstDelay } from './timing'
import './Akshintalu.css'

const colors = [
  'var(--color-turmeric)',
  'var(--color-gold-light)',
  'var(--color-kumkum)',
  'var(--color-turmeric)',
  'var(--color-marigold)',
  'var(--color-leaf-mid)',
]

// Grains start along the lower sides, alternating left and right.
const grains = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  side: i % 2 ? 'right' : 'left',
  top: `${((600 + ((i * 37) % 160)) / 844) * 100}%`,
  width: 6 + (i % 3),
  height: 12 + (i % 4) * 2,
  color: colors[i % colors.length],
}))

/** Each grain flies up and inwards, then falls and fades. */
function throwGrains(root: HTMLDivElement) {
  return Array.from(root.children, (grain, i) => {
    const direction = i % 2 ? -1 : 1
    const x = direction * (50 + Math.random() * 220)
    const up = 160 + Math.random() * 380
    const turn = direction * (180 + Math.random() * 540)

    return grain.animate(
      [
        {
          opacity: 1,
          transform: 'translate(0, 0) rotate(0deg)',
          easing: 'cubic-bezier(.1,.7,.4,1)',
        },
        {
          opacity: 1,
          transform: `translate(${x * 0.75}px, ${-up}px) rotate(${turn * 0.6}deg)`,
          offset: 0.4,
          easing: 'cubic-bezier(.5,0,.8,.6)',
        },
        { opacity: 0, transform: `translate(${x}px, ${340 - up}px) rotate(${turn}deg)` },
      ],
      { duration: 2000 + Math.random() * 900, delay: burstDelay + Math.random() * 250 },
    )
  })
}

/** Turmeric rice thrown in from both sides as the invitation opens. */
export function Akshintalu() {
  const ref = useOpeningAnimation<HTMLDivElement>(throwGrains)

  return (
    <div ref={ref} aria-hidden="true" className="akshintalu">
      {grains.map((grain) => (
        <span
          key={grain.id}
          className="grain"
          style={{
            top: grain.top,
            [grain.side]: -8,
            width: grain.width,
            height: grain.height,
            background: grain.color,
          }}
        />
      ))}
    </div>
  )
}

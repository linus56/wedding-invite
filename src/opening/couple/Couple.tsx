import { useOpeningAnimation } from '../../hooks/useOpeningAnimation'
import { burstDelay } from '../timing'
import { Bride } from './Bride'
import { Groom } from './Groom'
import './Couple.css'

/** Slide in from the side, stay a moment, slide out again. */
function peepIn(root: HTMLDivElement) {
  return Array.from(root.children, (person, i) => {
    const away = { opacity: 0, transform: `translateX(${i === 0 ? -80 : 80}px)` }
    const here = { opacity: 1, transform: 'translateX(0)' }

    return person.animate([away, { ...here, offset: 0.18 }, { ...here, offset: 0.82 }, away], {
      duration: 3200,
      delay: burstDelay,
      easing: 'ease-in-out',
    })
  })
}

export function Couple() {
  const ref = useOpeningAnimation<HTMLDivElement>(peepIn)

  return (
    <div ref={ref} aria-hidden="true" className="couple">
      <div className="couple-person couple-bride">
        <Bride />
      </div>
      <div className="couple-person couple-groom">
        <Groom />
      </div>
    </div>
  )
}

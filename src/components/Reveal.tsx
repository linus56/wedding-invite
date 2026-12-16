import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Fades and lifts its content in the first time it is seen. */
export function Reveal({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`transition-[opacity,translate] duration-[1800ms] ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-9 opacity-0'
      }`}
    >
      {children}
    </div>
  )
}

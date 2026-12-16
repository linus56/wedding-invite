import type { ReactNode } from 'react'

/** A card with an arched top, used for events. */
export function ArchCard({ children }: { children: ReactNode }) {
  return (
    <article className="border-gold-line bg-card rounded-t-[120px] rounded-b-2xl border px-5 pt-9 pb-5">
      {children}
    </article>
  )
}

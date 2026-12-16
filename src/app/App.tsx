import { Thoranam } from '../components/Thoranam'
import { wedding } from '../config/wedding'
import { SectionList } from './SectionList'

export function App() {
  return (
    <main className="mx-auto min-h-dvh max-w-[430px]" aria-label="Wedding invitation">
      {/* Stays at the top of the column while the guest scrolls. */}
      <div className="pointer-events-none sticky top-0 z-10 h-0">
        <Thoranam />
      </div>
      <SectionList wedding={wedding} />
    </main>
  )
}

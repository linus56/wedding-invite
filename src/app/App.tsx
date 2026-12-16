import { wedding } from '../config/wedding'
import { SectionList } from './SectionList'

export function App() {
  return (
    <main className="mx-auto min-h-dvh max-w-[430px]" aria-label="Wedding invitation">
      <SectionList wedding={wedding} />
    </main>
  )
}

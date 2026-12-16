import { useState } from 'react'
import { SoundButton } from '../components/SoundButton'
import { Thoranam } from '../components/Thoranam'
import { wedding } from '../config/wedding'
import { useAutoScroll } from '../hooks/useAutoScroll'
import { useMusic } from '../hooks/useMusic'
import { useScrollLock } from '../hooks/useScrollLock'
import { Doors } from '../opening/doors/Doors'
import { OpeningContext } from '../opening/OpeningContext'
import { autoScrollStops } from '../opening/timing'
import { SectionList } from './SectionList'

export function App() {
  const [opened, setOpened] = useState(!wedding.opening)
  const music = useMusic(wedding.music)
  useScrollLock(!opened)
  useAutoScroll(wedding.opening && opened, autoScrollStops)

  const open = () => {
    setOpened(true)
    // Called straight from the tap, which is what lets the browser play sound.
    music.start()
  }

  return (
    <OpeningContext value={opened}>
      {wedding.opening && <Doors opened={opened} onOpen={open} />}
      {wedding.music && <SoundButton muted={music.muted} onToggle={music.toggle} />}
      {/* Nothing behind the doors can be reached until they open. */}
      <main
        className="mx-auto min-h-dvh max-w-[430px]"
        aria-label="Wedding invitation"
        inert={!opened}
      >
        {/* Stays at the top of the column while the guest scrolls. */}
        <div className="pointer-events-none sticky top-0 z-10 h-0">
          <div className="thoranam-drop" data-opened={opened}>
            <Thoranam />
          </div>
        </div>
        <SectionList wedding={wedding} />
      </main>
    </OpeningContext>
  )
}

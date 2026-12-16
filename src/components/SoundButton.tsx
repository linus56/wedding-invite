import './SoundButton.css'

interface SoundButtonProps {
  muted: boolean
  onToggle: () => void
}

/** The music switch in the top corner. */
export function SoundButton({ muted, onToggle }: SoundButtonProps) {
  return (
    <button
      type="button"
      className="sound-button bg-gold-dark text-ivory-light"
      aria-label={muted ? 'Turn music on' : 'Turn music off'}
      onClick={onToggle}
    >
      <svg
        viewBox="0 0 24 24"
        width={22}
        height={22}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 5L6 9H3v6h3l5 4z" />
        <path d={muted ? 'M16 9l6 6M22 9l-6 6' : 'M16 9a4 4 0 010 6M19 6a8 8 0 010 12'} />
      </svg>
    </button>
  )
}

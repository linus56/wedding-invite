interface ArchFrameProps {
  /** Describes the picture; also shown in the placeholder. */
  label: string
  src?: string
}

/** An arched photo frame. Shows a labelled placeholder until there is a photo. */
export function ArchFrame({ label, src }: ArchFrameProps) {
  return (
    <div className="border-gold-line bg-sand text-ink-soft mx-auto flex h-[300px] w-[260px] items-center justify-center overflow-hidden rounded-t-[130px] rounded-b-xl border-4 border-double text-lg">
      {src ? (
        <img src={src} alt={label} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <span>{label} photo</span>
      )}
    </div>
  )
}

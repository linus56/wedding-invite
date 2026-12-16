interface SectionHeadingProps {
  /** The Telugu heading. */
  title: string
  /** The English line under it. */
  subtitle?: string
  /** Use "dark" on a red background. */
  tone?: 'light' | 'dark'
}

export function SectionHeading({ title, subtitle, tone = 'light' }: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <header className="mb-6">
      <h2
        lang="te"
        className={`font-telugu text-[26px] font-bold ${dark ? 'text-gold-light' : 'text-kumkum'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-xl italic ${dark ? 'text-ivory' : 'text-ink-soft'}`}>{subtitle}</p>
      )}
    </header>
  )
}

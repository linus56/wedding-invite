import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'solid' | 'outline'

type ButtonProps = { variant?: Variant; children: ReactNode } & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
)

const variants: Record<Variant, string> = {
  solid: 'bg-kumkum text-ivory',
  outline: 'bg-transparent text-kumkum',
}

/** A pill button. It renders a link when given an href. */
export function Button({ variant = 'solid', children, ...rest }: ButtonProps) {
  const className = `inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-kumkum px-4 text-base font-semibold ${variants[variant]}`

  if (rest.href !== undefined) {
    return (
      <a {...rest} className={className}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" {...rest} className={className}>
      {children}
    </button>
  )
}

import { Diamond } from './Diamond'

/** A gold line with a diamond in the middle. */
export function Divider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3">
      <span className="bg-gold-line h-px w-[70px]" />
      <Diamond className="bg-kumkum" />
      <span className="bg-gold-line h-px w-[70px]" />
    </div>
  )
}

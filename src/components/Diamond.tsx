/** The small turned square used as a marker. */
export function Diamond({ className = 'bg-turmeric' }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-3 rotate-45 ${className}`} />
}

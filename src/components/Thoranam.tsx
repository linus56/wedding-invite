import './Thoranam.css'

const leaves = Array.from({ length: 15 }, (_, i) => ({
  left: `${(i * 26 + 4) / 3.9}%`,
  height: i % 2 ? 46 : 60,
}))

const flowers = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 27 + 16) / 3.9}%`,
  color: i % 2 ? 'var(--color-marigold)' : 'var(--color-turmeric)',
}))

/** The mango leaf and marigold garland. It stretches to the width of its parent. */
export function Thoranam() {
  return (
    <div aria-hidden="true" className="thoranam">
      <div className="thoranam-bar" />
      {leaves.map(({ left, height }) => (
        <span key={left} className="thoranam-leaf" style={{ left, height }} />
      ))}
      {flowers.map(({ left, color }) => (
        <span key={left} className="thoranam-flower" style={{ left, background: color }} />
      ))}
    </div>
  )
}

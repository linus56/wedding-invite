import { art } from '../../theme/art'

const colors = [art.turmeric, art.marigold, art.jasmine, art.lotus]

const flowers = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: ((i * 47) % 400) - 5,
  y: 806 + ((i * 19) % 40),
  color: colors[i % colors.length],
  hasLeaf: i % 3 === 0,
}))

export function FlowerBed() {
  return (
    <>
      {flowers.map(({ id, x, y, color, hasLeaf }) => (
        <g key={id}>
          {hasLeaf && (
            <ellipse
              cx={x + 14}
              cy={y - 8}
              rx={16}
              ry={7}
              fill={art.leafDeep}
              transform={`rotate(${id * 23} ${x + 14} ${y - 8})`}
            />
          )}
          <circle cx={x} cy={y} r={13} fill={color} />
          <circle
            cx={x}
            cy={y}
            r={8}
            fill="none"
            stroke={art.white}
            strokeWidth={1.5}
            strokeDasharray="3 3"
            opacity={0.8}
          />
          <circle cx={x} cy={y} r={3.5} fill={art.kumkum} />
        </g>
      ))}
    </>
  )
}

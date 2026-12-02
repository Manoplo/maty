import { edgesOf, type Footprint } from '../../../data/generate-shapes'
import { at } from '../../../lib/at'
import './grid-shape.css'

const UNIT = 40
const PAD = 8

/**
 * Una figura hecha de cuadrados. `outline` traza la vuelta lado a lado y `count`
 * numera los cuadrados; sin ninguno de los dos es una figura quieta.
 */
export function GridShape({
  footprint,
  mode = 'plain',
  delay = 0,
  label,
}: {
  footprint: Footprint
  mode?: 'plain' | 'outline' | 'count'
  /** Segundo en el que empieza a animarse. */
  delay?: number
  label: string
}) {
  const { columns, rows, cells } = footprint
  const width = columns * UNIT + PAD * 2
  const height = rows * UNIT + PAD * 2
  const px = (n: number) => PAD + n * UNIT
  const edges = mode === 'outline' ? edgesOf(footprint) : []

  return (
    <svg
      className="grid-shape"
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: `min(100%, ${width * 1.1}px)` }}
      role="img"
      aria-label={label}
    >
      {cells.map((cell, i) => {
        const x = cell % columns
        const y = Math.floor(cell / columns)
        const counting = mode === 'count'
        return (
          <g key={cell} className={counting ? 'pop' : undefined} style={counting ? at(delay + i * 0.18) : undefined}>
            <rect className={counting ? 'tile counted' : 'tile'} x={px(x)} y={px(y)} width={UNIT} height={UNIT} />
            {counting && (
              <text className="number" x={px(x) + UNIT / 2} y={px(y) + UNIT / 2}>
                {i + 1}
              </text>
            )}
          </g>
        )
      })}
      {edges.map(([x1, y1, x2, y2], i) => (
        <path
          key={`${x1} ${y1} ${x2} ${y2}`}
          className="edge trace"
          d={`M${px(x1)} ${px(y1)}L${px(x2)} ${px(y2)}`}
          pathLength={1}
          style={at(delay + i * 0.15)}
        />
      ))}
    </svg>
  )
}

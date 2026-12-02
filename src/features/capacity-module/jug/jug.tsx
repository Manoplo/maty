import { at } from '../../../lib/at'
import './jug.css'

const BOTTOM = 200
const HEIGHT = 170
const y = (ml: number) => BOTTOM - (ml / 1000) * HEIGHT

const MARKS = Array.from({ length: 11 }, (_, i) => i * 100)
const LABELS: Record<number, string> = { 0: '0', 500: '500', 1000: '1.000' }

/** Jarra graduada de 1 litro, con una rayita cada 100 ml. Con `delay`, se llena a partir de ese segundo. */
export function Jug({ ml, delay, label }: { ml: number; delay?: number; label: string }) {
  return (
    <svg className="jug" viewBox="-40 0 200 220" role="img" aria-label={label}>
      <path className="handle" d="M110 50H136V120H110" />
      <rect
        className={delay === undefined ? 'liquid' : 'liquid fill'}
        x="33"
        y={y(ml)}
        width="74"
        height={BOTTOM - y(ml) - 3}
        style={delay === undefined ? undefined : at(delay)}
      />
      <path className="glass" d={`M30 ${y(1000) - 8}H110V${BOTTOM}H30Z`} />
      {MARKS.map((mark) => (
        <g key={mark}>
          <path className="tick" d={`M30 ${y(mark)}H${mark % 500 === 0 ? 62 : 46}`} />
          {LABELS[mark] && (
            <text x="22" y={y(mark) + 6}>
              {LABELS[mark]}
            </text>
          )}
        </g>
      ))}
      <text className="unit" x="70" y="216">
        ml
      </text>
    </svg>
  )
}

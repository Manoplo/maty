import { at } from '../../../lib/at'
import './balance.css'

const PIVOT = { x: 200, y: 60 }
const ARM = 140

function Pan({ x, text, tilt }: { x: number; text: string; tilt: number }) {
  return (
    // Cuelga del extremo del brazo y gira al revés para quedarse derecha.
    <g className="pan" style={{ rotate: `${-tilt}deg`, transformOrigin: `${x}px ${PIVOT.y}px` }}>
      <path className="string" d={`M${x} ${PIVOT.y}L${x - 50} 120M${x} ${PIVOT.y}L${x + 50} 120`} />
      <rect className="load" x={x - 44} y="78" width="88" height="42" />
      <text x={x} y="100">
        {text}
      </text>
      <path className="dish" d={`M${x - 56} 120H${x + 56}L${x + 40} 134H${x - 40}Z`} />
    </g>
  )
}

/** Balanza. `tilt` en grados: negativo, pesa más la izquierda; positivo, la derecha; 0, equilibrio. */
export function Balance({
  left,
  right,
  tilt,
  delay,
  label,
}: {
  left: string
  right: string
  tilt: number
  /** Si se indica, la balanza se inclina a partir de ese segundo. */
  delay?: number
  label: string
}) {
  const leftX = PIVOT.x - ARM
  const rightX = PIVOT.x + ARM
  return (
    <svg
      className={delay === undefined ? 'balance' : 'balance animated'}
      style={delay === undefined ? undefined : at(delay)}
      viewBox="0 0 400 250"
      role="img"
      aria-label={label}
    >
      <path className="stand" d="M200 60V225M130 225H270" />
      <g className="arm" style={{ rotate: `${tilt}deg`, transformOrigin: `${PIVOT.x}px ${PIVOT.y}px` }}>
        <path className="beam" d={`M${leftX} ${PIVOT.y}H${rightX}`} />
        <Pan x={leftX} text={left} tilt={tilt} />
        <Pan x={rightX} text={right} tilt={tilt} />
      </g>
      <rect className="pivot" x="190" y="50" width="20" height="20" />
    </svg>
  )
}
